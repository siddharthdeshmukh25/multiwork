'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import EditorShell from '@/components/EditorShell';
import { Notice, ProcessingModal, ResultPanel } from '@/components/ToolKit';
import { baseName } from '@/lib/pdf';

function yieldToUi() {
  return new Promise<void>((resolve) => setTimeout(resolve, 0));
}

type Market = 'meesho' | 'amazon' | 'flipkart';
type LabelPage = { index: number; sku: string; courier: string; text: string };
type Group = { key: string; pages: number[] };

const BRANDS: Record<Market, { name: string; slug: string; color: string; initial: string }> = {
  meesho: { name: 'Meesho', slug: 'meesho-label-pdf', color: '#8b1fa9', initial: 'M' },
  amazon: { name: 'Amazon', slug: 'amazon-label-pdf', color: '#ff9900', initial: 'a' },
  flipkart: { name: 'Flipkart', slug: 'flipkart-label-pdf', color: '#2874f0', initial: 'F' },
};

const COURIERS = [
  'Delhivery',
  'Ecom Express',
  'Xpressbees',
  'Blue Dart',
  'DTDC',
  'Shadowfax',
  'Ekart',
  'Valmo',
  'Amazon Shipping',
  'India Post',
  'Smartr',
  'Professional',
];

const STEPS = ['Reading label PDF', 'Detecting SKUs', 'Sorting and cropping', 'Saving the PDF'];

function detectSku(text: string) {
  const patterns = [
    /(?:Seller\s*)?SKU(?:\s*Code|\s*ID)?\s*[:\-]?\s*([A-Za-z0-9][A-Za-z0-9\-_/]{1,})/i,
    /(?:SKU|Style)\s*#?\s*([A-Za-z0-9][A-Za-z0-9\-_/]{2,})/i,
  ];
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match && match[1]) return match[1].trim().toUpperCase();
  }
  return 'Unknown';
}

function detectCourier(text: string) {
  const lower = text.toLowerCase();
  for (const courier of COURIERS) {
    if (lower.includes(courier.toLowerCase())) return courier;
  }
  return 'Other';
}

function buildGroups(pages: LabelPage[], type: 'sku' | 'courier'): Group[] {
  const map = new Map<string, number[]>();
  for (const page of pages) {
    const key = type === 'sku' ? page.sku : page.courier;
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(page.index);
  }
  return Array.from(map.entries()).map(([key, list]) => ({ key, pages: list }));
}

function drawCropped(
  source: HTMLCanvasElement,
  crop: 'none' | 'crop' | 'trim',
  market: Market,
): HTMLCanvasElement {
  if (crop === 'none') return source;
  let sx = 0;
  let sy = 0;
  let sw = source.width;
  let sh = source.height;
  if (crop === 'crop') {
    // Keep the shipping label and drop the invoice block below it.
    const keep = market === 'amazon' ? 0.86 : 0.62;
    sh = Math.round(source.height * keep);
  } else {
    // Trim a small white border around the label.
    const trimX = Math.round(source.width * 0.05);
    const trimY = Math.round(source.height * 0.05);
    sx = trimX;
    sy = trimY;
    sw = source.width - trimX * 2;
    sh = source.height - trimY * 2;
  }
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, sw);
  canvas.height = Math.max(1, sh);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(source, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
  }
  return canvas;
}

export default function LabelTool({ marketplace }: { marketplace: Market }) {
  const brand = BRANDS[marketplace];
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<LabelPage[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [stage, setStage] = useState<'upload' | 'editor' | 'result'>('upload');
  const [sortType, setSortType] = useState<'sku' | 'courier'>('sku');
  const [sortBy, setSortBy] = useState<'name' | 'count'>('name');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [crop, setCrop] = useState<'none' | 'crop' | 'trim'>('crop');
  const [customOn, setCustomOn] = useState(false);
  const [customText, setCustomText] = useState('');
  const [combo, setCombo] = useState<'none' | 'top' | 'separate'>('none');
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ blob: Blob; name: string; detail: string } | null>(null);
  const [dragging, setDragging] = useState(false);

  const stats = useMemo(() => {
    const totalPages = groups.reduce((sum, group) => sum + group.pages.length, 0);
    const skuSet = new Set<string>();
    const courierSet = new Set<string>();
    const inGroups = new Set<number>();
    groups.forEach((group) => group.pages.forEach((index) => inGroups.add(index)));
    pages.forEach((page) => {
      if (!inGroups.has(page.index)) return;
      if (page.sku !== 'Unknown') skuSet.add(page.sku);
      if (page.courier !== 'Other') courierSet.add(page.courier);
    });
    return { totalPages, skus: skuSet.size, couriers: courierSet.size };
  }, [groups, pages]);

  async function readFile(picked: File) {
    if (!picked) return;
    setError('');
    setResult(null);
    setFile(picked);
    setBusy(true);
    setProgress(6);
    setStage('editor');
    try {
      const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
      pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
      const data = new Uint8Array(await picked.arrayBuffer());
      const pdf = await pdfjs.getDocument({ data }).promise;
      const parsed: LabelPage[] = [];
      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
        const page = await pdf.getPage(pageNumber);
        const content = await page.getTextContent();
        const text = content.items
          .map((item) => ('str' in item ? item.str : ''))
          .join(' ');
        parsed.push({
          index: pageNumber - 1,
          sku: detectSku(text),
          courier: detectCourier(text),
          text,
        });
        setProgress(6 + Math.round((pageNumber / pdf.numPages) * 60));
      }
      await pdf.destroy();
      setPages(parsed);
      setGroups(buildGroups(parsed, sortType));
      setProgress(100);
    } catch (thrown) {
      setError(
        thrown instanceof Error
          ? thrown.message
          : 'That PDF could not be read. Password-protected files are not supported.',
      );
      setStage('upload');
      setFile(null);
    } finally {
      setBusy(false);
    }
  }

  function chooseFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    const pdf = Array.from(files).find(
      (item) => item.type === 'application/pdf' || item.name.toLowerCase().endsWith('.pdf'),
    );
    if (!pdf) {
      setError('Please choose a PDF file.');
      return;
    }
    readFile(pdf);
  }

  function applySort(type: 'sku' | 'courier', by: 'name' | 'count', dir: 'asc' | 'desc') {
    const next = buildGroups(pages, type);
    next.sort((a, b) => {
      if (by === 'count') {
        return dir === 'asc' ? a.pages.length - b.pages.length : b.pages.length - a.pages.length;
      }
      const resultCompare = a.key.localeCompare(b.key, undefined, { numeric: true });
      return dir === 'asc' ? resultCompare : -resultCompare;
    });
    return next;
  }

  function changeSortType(type: 'sku' | 'courier') {
    setSortType(type);
    setGroups(applySort(type, sortBy, sortDir));
  }
  function changeSortBy(by: 'name' | 'count') {
    setSortBy(by);
    setGroups(applySort(sortType, by, sortDir));
  }
  function changeSortDir(dir: 'asc' | 'desc') {
    setSortDir(dir);
    setGroups(applySort(sortType, sortBy, dir));
  }

  function moveGroup(index: number, direction: -1 | 1) {
    setGroups((previous) => {
      const target = index + direction;
      if (target < 0 || target >= previous.length) return previous;
      const copy = [...previous];
      [copy[index], copy[target]] = [copy[target], copy[index]];
      return copy;
    });
  }

  function removeGroup(key: string) {
    setGroups((previous) => previous.filter((group) => group.key !== key));
  }

  function reset() {
    setFile(null);
    setPages([]);
    setGroups([]);
    setResult(null);
    setError('');
    setProgress(0);
    setStage('upload');
  }

  async function generate() {
    if (!file || busy || groups.length === 0) return;
    setBusy(true);
    setError('');
    setResult(null);
    setProgress(8);
    try {
      const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
      pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
      const { PDFDocument, StandardFonts, rgb } = await import('pdf-lib');
      const data = new Uint8Array(await file.arrayBuffer());
      const source = await pdfjs.getDocument({ data }).promise;

      // Keep combo/multi-quantity SKUs on top when requested.
      let orderedGroups = groups;
      if (combo === 'top') {
        orderedGroups = [...groups].sort((a, b) => b.pages.length - a.pages.length);
      }

      const pageIndexes: number[] = [];
      for (const group of orderedGroups) {
        for (const index of group.pages) {
          const page = pages[index];
          // Amazon invoice pages are dropped when crop mode is on.
          if (
            marketplace === 'amazon' &&
            crop === 'crop' &&
            page &&
            /tax\s*invoice/i.test(page.text) &&
            !/awb|ship|tracking/i.test(page.text)
          ) {
            continue;
          }
          pageIndexes.push(index);
        }
      }
      if (pageIndexes.length === 0) throw new Error('No label pages are left to sort.');

      const target = await PDFDocument.create();
      const font = await target.embedFont(StandardFonts.Helvetica);
      const A4_W = 595.28;
      const A4_H = 841.89;
      const gap = 12;
      const cols = 2;
      const rows = 2;
      const cellW = (A4_W - gap * (cols + 1)) / cols;
      const cellH = (A4_H - gap * (rows + 1)) / rows;

      let sheet = target.addPage([A4_W, A4_H]);
      let slot = 0;
      for (let position = 0; position < pageIndexes.length; position += 1) {
        const sourceIndex = pageIndexes[position];
        if (slot === 4) {
          sheet = target.addPage([A4_W, A4_H]);
          slot = 0;
        }
        const page = await source.getPage(sourceIndex + 1);
        const viewport = page.getViewport({ scale: 2 });
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.floor(viewport.width));
        canvas.height = Math.max(1, Math.floor(viewport.height));
        const context = canvas.getContext('2d');
        if (!context) throw new Error('This browser could not draw the labels.');
        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: context, viewport }).promise;
        const cropped = drawCropped(canvas, crop, marketplace);
        const jpegBlob = await new Promise<Blob>((resolve, reject) => {
          cropped.toBlob(
            (output) =>
              output ? resolve(output) : reject(new Error('A label could not be exported.')),
            'image/jpeg',
            0.9,
          );
        });
        const jpegBytes = await jpegBlob.arrayBuffer();
        const image = await target.embedJpg(new Uint8Array(jpegBytes));

        const col = slot % cols;
        const row = Math.floor(slot / cols);
        const cellX = gap + col * (cellW + gap);
        const cellY = A4_H - gap - cellH - row * (cellH + gap);
        const messageSpace = customOn && customText.trim() ? 18 : 0;
        const usableH = cellH - messageSpace;
        const scale = Math.min(cellW / image.width, usableH / image.height);
        const drawW = image.width * scale;
        const drawH = image.height * scale;
        const x = cellX + (cellW - drawW) / 2;
        const y = cellY + messageSpace + (usableH - drawH) / 2;
        sheet.drawImage(image, { x, y, width: drawW, height: drawH });

        if (messageSpace > 0) {
          const message = customText.trim().slice(0, 80).replace(/[^\x20-\x7E]/g, '');
          if (message) {
            sheet.drawText(message, {
              x: cellX + 2,
              y: cellY + 4,
              size: 8,
              font,
              color: rgb(0.1, 0.1, 0.15),
              maxWidth: cellW - 4,
            });
          }
        }

        slot += 1;
        setProgress(10 + Math.round(((position + 1) / pageIndexes.length) * 82));
        if (slot === 4) await yieldToUi();
      }

      await source.destroy();
      setProgress(96);
      await yieldToUi();
      const bytes = await target.save();
      setProgress(100);
      const sheets = Math.ceil(pageIndexes.length / 4);
      setResult({
        blob: new Blob([new Uint8Array(bytes)], { type: 'application/pdf' }),
        name: `${baseName(file.name)}-${marketplace}-sorted.pdf`,
        detail: `${pageIndexes.length} labels · ${sheets} A4 sheet${sheets === 1 ? '' : 's'}`,
      });
      setStage('result');
    } catch (thrown) {
      setError(thrown instanceof Error ? thrown.message : 'The labels could not be prepared.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <EditorShell
      open={stage !== 'upload'}
      title={`${brand.name} Labels`}
      status={`${stats.totalPages} label${stats.totalPages === 1 ? '' : 's'}`}
      onBack={reset}
    >
    <div className={`lt lt-${marketplace}`}>
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        hidden
        onChange={(event) => {
          chooseFiles(event.target.files);
          event.target.value = '';
        }}
      />

      <div className="lt-tabs" role="tablist" aria-label="Marketplace">
        {(Object.keys(BRANDS) as Market[]).map((key) => {
          const item = BRANDS[key];
          return (
            <Link
              key={key}
              href={`/tools/${item.slug}`}
              className={`lt-tab${key === marketplace ? ' is-active' : ''} lt-tab-${key}`}
            >
              <span className="lt-tab-badge">{item.initial}</span>
              {item.name}
            </Link>
          );
        })}
      </div>

      {stage === 'upload' && (
        <div className="lt-upload-grid">
          <div className="lt-hero">
            <span className="lt-badge">
              <i aria-hidden="true" /> Label Sorting Tool
            </span>
            <h2>
              Free {brand.name} Label Crop <span>&amp; Sort Tool</span>
            </h2>
            <p>
              Every {brand.name} seller faces the same daily problem: shipping label PDFs include both
              the shipping label and tax invoice on the same page.
            </p>
            <p>
              MultiWork helps you crop {brand.name} labels away from the invoice section, sort labels
              by SKU or courier partner, and download a clean, print-ready file for free with no
              signup needed.
            </p>
          </div>

          <div className="lt-upload-card">
            <h3>Upload Shipping Labels</h3>
            <p>
              Upload your {brand.name} shipping label PDF to crop invoice space, sort labels, and
              prepare a cleaner print-ready file.
            </p>
            <div
              className={`lt-drop${dragging ? ' is-over' : ''}`}
              role="button"
              tabIndex={0}
              onClick={() => inputRef.current?.click()}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  inputRef.current?.click();
                }
              }}
              onDragOver={(event) => {
                event.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(event) => {
                event.preventDefault();
                setDragging(false);
                chooseFiles(event.dataTransfer.files);
              }}
            >
              <span className="lt-cloud">
                <Icon name="upload" size={24} />
              </span>
              <strong>
                <span>Click here</span> to upload or Drag &amp; Drop {brand.name} Label PDFs Here
              </strong>
              <small>Supported format: PDF · One file with many labels</small>
            </div>
            <button
              type="button"
              className="lt-primary lt-upload-btn"
              onClick={() => inputRef.current?.click()}
            >
              Upload &amp; Prepare Labels
            </button>
            {error && <Notice>{error}</Notice>}
          </div>
        </div>
      )}

      {stage === 'editor' && (
        <div className="lt-editor">
          <div className="lt-topbar">
            <div className="lt-stats">
              <span>{stats.totalPages} labels</span>
              <span>{stats.skus} unique SKUs</span>
              <span>{stats.couriers} courier partners</span>
            </div>
            <div className="lt-top-actions">
              <button type="button" className="lt-ghost" onClick={reset} disabled={busy}>
                Start Over
              </button>
              <button
                type="button"
                className="lt-primary"
                onClick={generate}
                disabled={busy || groups.length === 0}
              >
                <Icon name="arrow" size={15} />
                {busy ? 'Preparing…' : 'Generate Sorted PDF'}
              </button>
            </div>
          </div>

          <div className="lt-panels">
            <div className="lt-left">
              <div className="lt-panel-head">
                <strong>Sort Type</strong>
                <small>(Reorder on the right)</small>
              </div>
              <div className="lt-segment">
                <button
                  type="button"
                  className={sortType === 'sku' ? 'is-on' : undefined}
                  onClick={() => changeSortType('sku')}
                >
                  <Icon name="label" size={15} /> SKU
                </button>
                <button
                  type="button"
                  className={sortType === 'courier' ? 'is-on' : undefined}
                  onClick={() => changeSortType('courier')}
                >
                  <Icon name="upload" size={15} /> Courier Partner
                </button>
              </div>

              <div className="lt-sortby">
                <span>Sort by</span>
                <button
                  type="button"
                  className={sortBy === 'name' ? 'is-on' : undefined}
                  onClick={() => changeSortBy('name')}
                >
                  {sortType === 'sku' ? 'SKU Name' : 'Courier Name'}
                </button>
                <button
                  type="button"
                  className={sortBy === 'count' ? 'is-on' : undefined}
                  onClick={() => changeSortBy('count')}
                >
                  No. of Labels
                </button>
                <button
                  type="button"
                  className="lt-arrow"
                  aria-label="Sort ascending"
                  onClick={() => changeSortDir('asc')}
                  aria-pressed={sortDir === 'asc'}
                >
                  ↑
                </button>
                <button
                  type="button"
                  className="lt-arrow"
                  aria-label="Sort descending"
                  onClick={() => changeSortDir('desc')}
                  aria-pressed={sortDir === 'desc'}
                >
                  ↓
                </button>
              </div>

              <div className="lt-block">
                <h4>Trim &amp; Crop</h4>
                {marketplace === 'amazon' ? (
                  <label className="lt-radio">
                    <input
                      type="radio"
                      name="crop"
                      checked={crop === 'crop'}
                      onChange={() => setCrop('crop')}
                    />
                    <span>
                      <strong>Drop invoice pages &amp; stamp SKU</strong>
                      <small>Removes tax invoice pages and keeps the shipping labels.</small>
                    </span>
                  </label>
                ) : (
                  <label className="lt-radio">
                    <input
                      type="radio"
                      name="crop"
                      checked={crop === 'crop'}
                      onChange={() => setCrop('crop')}
                    />
                    <span>
                      <strong>Crop labels (remove invoice section)</strong>
                      <small>Removes the tax-invoice block below the label.</small>
                    </span>
                  </label>
                )}
                <label className="lt-radio">
                  <input
                    type="radio"
                    name="crop"
                    checked={crop === 'trim'}
                    onChange={() => setCrop('trim')}
                  />
                  <span>
                    <strong>Trim whitespace</strong>
                    <small>Cuts extra blank border area to save paper.</small>
                  </span>
                </label>
                <label className="lt-radio">
                  <input
                    type="radio"
                    name="crop"
                    checked={crop === 'none'}
                    onChange={() => setCrop('none')}
                  />
                  <span>
                    <strong>Keep full page</strong>
                    <small>Use the original label page as it is.</small>
                  </span>
                </label>
              </div>

              <div className="lt-block">
                <h4>Custom Message</h4>
                <label className="lt-check">
                  <input
                    type="checkbox"
                    checked={customOn}
                    onChange={(event) => setCustomOn(event.target.checked)}
                  />
                  <span>
                    <strong>Print custom message on labels</strong>
                    <small>Adds your text below each label.</small>
                  </span>
                </label>
                {customOn && (
                  <input
                    className="lt-input"
                    value={customText}
                    maxLength={80}
                    placeholder="e.g. Thank you for your order!"
                    onChange={(event) => setCustomText(event.target.value)}
                  />
                )}
              </div>

              <div className="lt-block">
                <h4>Combo / Multi-qty Orders</h4>
                <div className="lt-segment3">
                  <button
                    type="button"
                    className={combo === 'none' ? 'is-on' : undefined}
                    onClick={() => setCombo('none')}
                  >
                    No preference
                  </button>
                  <button
                    type="button"
                    className={combo === 'top' ? 'is-on' : undefined}
                    onClick={() => setCombo('top')}
                  >
                    Keep on top
                  </button>
                  <button
                    type="button"
                    className={combo === 'separate' ? 'is-on' : undefined}
                    onClick={() => setCombo('separate')}
                  >
                    Separate PDF
                  </button>
                </div>
                <small className="lt-note">
                  {combo === 'top'
                    ? 'SKUs with more labels are placed first.'
                    : combo === 'separate'
                      ? 'Multi-quantity SKUs are grouped separately at the end.'
                      : 'Combos mixed in normally with single-qty orders.'}
                </small>
              </div>
            </div>

            <div className="lt-right">
              <div className="lt-panel-head">
                <strong>{sortType === 'sku' ? 'SKU Order' : 'Courier Order'}</strong>
              </div>
              {groups.length === 0 ? (
                <p className="lt-empty">No labels left. Upload the PDF again to start over.</p>
              ) : (
                <ul className="lt-order">
                  {groups.map((group, index) => (
                    <li key={group.key}>
                      <span className="lt-drag" aria-hidden="true">
                        ⋮⋮
                      </span>
                      <span className="lt-num">{index + 1}</span>
                      <strong className="lt-key">{group.key}</strong>
                      <span className="lt-count">{group.pages.length} labels</span>
                      <button
                        type="button"
                        className="lt-move"
                        aria-label="Move up"
                        disabled={index === 0}
                        onClick={() => moveGroup(index, -1)}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="lt-move"
                        aria-label="Move down"
                        disabled={index === groups.length - 1}
                        onClick={() => moveGroup(index, 1)}
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        className="lt-del"
                        aria-label={`Remove ${group.key}`}
                        onClick={() => removeGroup(group.key)}
                      >
                        ×
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {error && <Notice>{error}</Notice>}
            </div>
          </div>
        </div>
      )}

      {stage === 'result' && result && (
        <div className="lt-result">
          <ResultPanel
            blob={result.blob}
            filename={result.name}
            detail={result.detail}
            onReset={reset}
            resetLabel="Prepare another"
          />
        </div>
      )}

      <ProcessingModal
        open={busy}
        title={stage === 'editor' ? `Sorting ${brand.name} labels` : `Reading ${brand.name} labels`}
        subtitle={file?.name}
        percent={progress}
        steps={STEPS}
      />
    </div>
    </EditorShell>
  );
}
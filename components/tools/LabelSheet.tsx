'use client';

import { useState } from 'react';
import { Dropzone, Notice, ProcessingModal, ResultPanel } from '@/components/ToolKit';
import { baseName, loadPdf, nextFrame } from '@/lib/pdf';

const STEPS = ['Opening label PDF', 'Sizing the labels', 'Placing 4 per page', 'Saving the sheet'];

const BRAND: Record<string, { name: string; fileTag: string }> = {
  meesho: { name: 'Meesho', fileTag: 'meesho-labels-4-per-page' },
  amazon: { name: 'Amazon', fileTag: 'amazon-labels-4-per-page' },
  flipkart: { name: 'Flipkart', fileTag: 'flipkart-labels-4-per-page' },
};

export default function LabelSheet({ marketplace }: { marketplace: 'meesho' | 'amazon' | 'flipkart' }) {
  const brand = BRAND[marketplace];
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ blob: Blob; name: string; detail: string } | null>(null);

  function choose(files: File[]) {
    const pdf = files.find(
      (item) => item.type === 'application/pdf' || item.name.toLowerCase().endsWith('.pdf'),
    );
    if (!pdf) {
      setError('Please choose a PDF file.');
      return;
    }
    setFile(pdf);
    setError('');
    setResult(null);
  }

  async function build() {
    if (!file || busy) return;
    setBusy(true);
    setError('');
    setResult(null);
    setProgress(5);

    try {
      const { PDFDocument } = await import('pdf-lib');
      const source = await loadPdf(file);
      const sourceCount = source.getPageCount();
      if (sourceCount === 0) throw new Error('That PDF has no pages.');

      const target = await PDFDocument.create();
      const A4_W = 595.28;
      const A4_H = 841.89;
      const cols = 2;
      const rows = 2;
      const gap = 10;
      const cellW = (A4_W - gap * (cols + 1)) / cols;
      const cellH = (A4_H - gap * (rows + 1)) / rows;

      let sheet = target.addPage([A4_W, A4_H]);
      for (let index = 0; index < sourceCount; index += 1) {
        if (index > 0 && index % 4 === 0) {
          sheet = target.addPage([A4_W, A4_H]);
        }
        const sourcePage = source.getPage(index);
        const embedded = await target.embedPage(sourcePage);
        const srcW = sourcePage.getWidth();
        const srcH = sourcePage.getHeight();
        const scale = Math.min(cellW / srcW, cellH / srcH);
        const drawW = srcW * scale;
        const drawH = srcH * scale;
        const slot = index % 4;
        const col = slot % cols;
        const row = Math.floor(slot / cols);
        const cellX = gap + col * (cellW + gap);
        const cellY = A4_H - gap - cellH - row * (cellH + gap);
        const x = cellX + (cellW - drawW) / 2;
        const y = cellY + (cellH - drawH) / 2;
        sheet.drawPage(embedded, { x, y, width: drawW, height: drawH });
        setProgress(10 + Math.round(((index + 1) / sourceCount) * 78));
        if (index % 4 === 3) await nextFrame();
      }

      setProgress(94);
      await nextFrame();
      const bytes = await target.save();
      setProgress(100);
      const sheets = Math.ceil(sourceCount / 4);
      setResult({
        blob: new Blob([new Uint8Array(bytes)], { type: 'application/pdf' }),
        name: `${baseName(file.name)}-${brand.fileTag}.pdf`,
        detail: `${sourceCount} label${sourceCount === 1 ? '' : 's'} · ${sheets} A4 sheet${sheets === 1 ? '' : 's'}`,
      });
    } catch (thrown) {
      setError(thrown instanceof Error ? thrown.message : 'The labels could not be arranged.');
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    setFile(null);
    setResult(null);
    setError('');
    setProgress(0);
  }

  return (
    <>
      <div className="workspace-body">
        {result ? (
          <ResultPanel
            blob={result.blob}
            filename={result.name}
            detail={result.detail}
            onReset={reset}
            resetLabel="Another sheet"
          />
        ) : (
          <>
            <Dropzone
              accept="application/pdf"
              onFiles={choose}
              title={`Choose your ${brand.name} label PDF`}
              hint="One label per page · arranged 4 per A4 page"
            />
            {file && (
              <div className="file-list">
                <div className="file-row">
                  <span className="thumb" style={{ display: 'grid', placeItems: 'center' }}>
                    PDF
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div className="file-name">{file.name}</div>
                    <div className="file-meta">Ready to arrange 4 labels per page</div>
                  </div>
                </div>
              </div>
            )}
            {error && <Notice>{error}</Notice>}
          </>
        )}
      </div>

      <div className="workspace-foot">
        <span className="hint">
          {file ? 'Each A4 sheet holds four labels with cut-friendly gaps.' : 'Your labels never leave this device.'}
        </span>
        <div className="actions">
          {file && !result && (
            <button type="button" className="btn btn-ghost" onClick={reset} disabled={busy}>
              Clear
            </button>
          )}
          {!result && (
            <button type="button" className="btn btn-primary" onClick={build} disabled={!file || busy}>
              {busy ? 'Arranging…' : 'Make 4-per-page PDF'}
            </button>
          )}
        </div>
      </div>

      <ProcessingModal
        open={busy}
        title={`Arranging ${brand.name} labels`}
        subtitle={file?.name}
        percent={progress}
        steps={STEPS}
      />
    </>
  );
}
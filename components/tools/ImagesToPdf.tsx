'use client';

import { useEffect, useMemo, useRef, useState, type DragEvent } from 'react';
import Icon from '@/components/Icon';
import { Dropzone, Notice, ProcessingModal, ResultPanel } from '@/components/ToolKit';
import {
  PAGE_SIZES,
  baseName,
  nextFrame,
  renderImage,
  type PageSizeKey,
} from '@/lib/pdf';

type Item = { id: string; file: File; url: string; rotation: number };
type SizeOption = PageSizeKey | 'fit';
type SortKey = 'manual' | 'name-asc' | 'name-desc';

const STEPS = ['Reading your images', 'Sizing the pages', 'Building the PDF', 'Finishing up'];

export default function ImagesToPdf({
  accept = 'image/jpeg,image/png,image/webp',
  defaultSize = 'a4',
}: {
  accept?: string;
  defaultSize?: SizeOption;
}) {
  const [items, setItems] = useState<Item[]>([]);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [sort, setSort] = useState<SortKey>('manual');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [size, setSize] = useState<SizeOption>(defaultSize);
  const [orientation, setOrientation] = useState<'auto' | 'portrait' | 'landscape'>('auto');
  const [margin, setMargin] = useState('0');
  const [quality, setQuality] = useState('high');
  const [separate, setSeparate] = useState(false);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ blob: Blob; name: string; detail: string } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [dropIndex, setDropIndex] = useState<number | null>(null);
  const counter = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dragRef = useRef<string | null>(null);
  const selectAllRef = useRef<HTMLInputElement>(null);

  const ordered = useMemo(() => {
    if (sort === 'manual') return items;
    const copy = [...items];
    copy.sort((a, b) =>
      sort === 'name-asc'
        ? a.file.name.localeCompare(b.file.name, undefined, { numeric: true })
        : b.file.name.localeCompare(a.file.name, undefined, { numeric: true }),
    );
    return copy;
  }, [items, sort]);

  const selectedItems = ordered.filter((item) => selected.has(item.id));
  const targetItems = selectedItems.length > 0 ? selectedItems : ordered;
  const allSelected = ordered.length > 0 && selectedItems.length === ordered.length;

  useEffect(() => {
    if (selectAllRef.current) {
      selectAllRef.current.indeterminate = selectedItems.length > 0 && !allSelected;
    }
  }, [selectedItems.length, allSelected]);

  function addFiles(files: File[]) {
    const images = files.filter((file) => file.type.startsWith('image/'));
    if (images.length === 0) {
      if (files.length > 0) setError('Please choose image files — JPG, PNG or WebP.');
      return;
    }
    setError('');
    setResult(null);
    setItems((previous) => [
      ...previous,
      ...images.map((file) => ({
        id: `image-${counter.current++}`,
        file,
        url: URL.createObjectURL(file),
        rotation: 0,
      })),
    ]);
  }

  function toggle(id: string) {
    setSelected((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAll() {
    setSelected(allSelected ? new Set() : new Set(ordered.map((item) => item.id)));
  }

  function rotateItems(ids: string[], delta: 90 | -90) {
    if (ids.length === 0) return;
    const set = new Set(ids);
    setItems((previous) =>
      previous.map((entry) =>
        set.has(entry.id) ? { ...entry, rotation: (entry.rotation + delta + 360) % 360 } : entry,
      ),
    );
  }

  function rotateTargets(delta: 90 | -90) {
    if (ordered.length === 0) return;
    rotateItems(
      selectedItems.length > 0 ? selectedItems.map((item) => item.id) : ordered.map((item) => item.id),
      delta,
    );
  }

  function removeItems(ids: string[]) {
    if (ids.length === 0) return;
    const set = new Set(ids);
    setItems((previous) => {
      previous.forEach((entry) => {
        if (set.has(entry.id)) URL.revokeObjectURL(entry.url);
      });
      return previous.filter((entry) => !set.has(entry.id));
    });
    setSelected((previous) => {
      const next = new Set(previous);
      ids.forEach((id) => next.delete(id));
      return next;
    });
    setResult(null);
  }

  function removeTargets() {
    if (selectedItems.length === 0) return;
    removeItems(selectedItems.map((item) => item.id));
  }

  function reorder(sourceId: string, targetIndex: number) {
    setItems((previous) => {
      const fromIndex = previous.findIndex((entry) => entry.id === sourceId);
      if (fromIndex < 0) return previous;
      let insertAt = targetIndex;
      if (fromIndex < insertAt) insertAt -= 1;
      insertAt = Math.max(0, Math.min(previous.length - 1, insertAt));
      if (insertAt === fromIndex) return previous;
      const copy = [...previous];
      const [moved] = copy.splice(fromIndex, 1);
      copy.splice(insertAt, 0, moved);
      return copy;
    });
  }

  function onCardDragStart(event: DragEvent<HTMLElement>, id: string) {
    if (sort !== 'manual') {
      event.preventDefault();
      return;
    }
    dragRef.current = id;
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', id);
  }

  function onCardDragOver(event: DragEvent<HTMLElement>, index: number) {
    if (!dragRef.current) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    setDropIndex(index);
  }

  function onCardDrop(event: DragEvent<HTMLElement>, index: number) {
    if (!dragRef.current) return;
    event.preventDefault();
    const id = dragRef.current;
    dragRef.current = null;
    setDropIndex(null);
    reorder(id, index);
  }

  function onZoneDragOver(event: DragEvent<HTMLDivElement>) {
    if (dragRef.current) return;
    event.preventDefault();
    setDragging(true);
  }

  function onZoneDrop(event: DragEvent<HTMLDivElement>) {
    if (dragRef.current) return;
    event.preventDefault();
    setDragging(false);
    if (event.dataTransfer.files?.length) addFiles(Array.from(event.dataTransfer.files));
  }

  async function buildPdf(doc: Awaited<ReturnType<typeof import('pdf-lib').PDFDocument.create>>, list: Item[], maxSide: number) {
    const marginPoints = Number(margin) * 2.83465;
    for (const item of list) {
      const rendered = await renderImage(item.file, { rotation: item.rotation, maxSide });
      const embedded = await doc.embedJpg(new Uint8Array(await rendered.blob.arrayBuffer()));

      let pageWidth: number;
      let pageHeight: number;

      if (size === 'fit') {
        pageWidth = rendered.width * 0.75;
        pageHeight = rendered.height * 0.75;
      } else {
        const preset = PAGE_SIZES[size];
        const long = Math.max(preset.width, preset.height);
        const short = Math.min(preset.width, preset.height);
        const landscape =
          orientation === 'landscape' ||
          (orientation === 'auto' && rendered.width > rendered.height);
        pageWidth = landscape ? long : short;
        pageHeight = landscape ? short : long;
      }

      const page = doc.addPage([pageWidth, pageHeight]);
      const boxWidth = Math.max(1, pageWidth - marginPoints * 2);
      const boxHeight = Math.max(1, pageHeight - marginPoints * 2);
      const scale = Math.min(boxWidth / rendered.width, boxHeight / rendered.height);
      const drawWidth = rendered.width * scale;
      const drawHeight = rendered.height * scale;

      page.drawImage(embedded, {
        x: (pageWidth - drawWidth) / 2,
        y: (pageHeight - drawHeight) / 2,
        width: drawWidth,
        height: drawHeight,
      });
    }
  }

  async function convert() {
    if (ordered.length === 0 || busy) return;
    setBusy(true);
    setError('');
    setResult(null);
    setProgress(3);

    const list = targetItems;
    const maxSide = quality === 'small' ? 1500 : quality === 'high' ? 2400 : 3200;

    try {
      const { PDFDocument } = await import('pdf-lib');

      if (separate && list.length > 1) {
        const entries: Record<string, Uint8Array> = {};
        const used = new Set<string>();
        for (let index = 0; index < list.length; index += 1) {
          const item = list[index];
          const doc = await PDFDocument.create();
          await buildPdf(doc, [item], maxSide);
          let fileName = `${baseName(item.file.name)}.pdf`;
          let suffix = 2;
          while (used.has(fileName)) {
            fileName = `${baseName(item.file.name)}-${suffix++}.pdf`;
          }
          used.add(fileName);
          entries[fileName] = await doc.save();
          setProgress(6 + Math.round(((index + 1) / list.length) * 82));
          await nextFrame();
        }
        setProgress(94);
        const { zipSync } = await import('fflate');
        const zipped = zipSync(entries, { level: 6 });
        setProgress(100);
        setResult({
          blob: new Blob([new Uint8Array(zipped)], { type: 'application/zip' }),
          name: `${baseName(list[0].file.name)}-pdfs.zip`,
          detail: `${list.length} separate PDFs`,
        });
        return;
      }

      const doc = await PDFDocument.create();
      await buildPdf(doc, list, maxSide);
      setProgress(94);
      const bytes = await doc.save();
      const total = list.length;
      const name =
        total === 1
          ? `${baseName(list[0].file.name)}.pdf`
          : `${baseName(list[0].file.name)}-and-${total - 1}-more.pdf`;
      setProgress(100);
      setResult({
        blob: new Blob([new Uint8Array(bytes)], { type: 'application/pdf' }),
        name,
        detail: `${total} page${total === 1 ? '' : 's'}`,
      });
    } catch (thrown) {
      setError(thrown instanceof Error ? thrown.message : 'Something went wrong while creating the PDF.');
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    items.forEach((item) => URL.revokeObjectURL(item.url));
    setItems([]);
    setSelected(new Set());
    setResult(null);
    setError('');
    setProgress(0);
  }

  function moveItem(id: string, direction: -1 | 1) {
    const index = items.findIndex((entry) => entry.id === id);
    if (index < 0) return;
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    setItems((previous) => {
      const copy = [...previous];
      const [moved] = copy.splice(index, 1);
      copy.splice(target, 0, moved);
      return copy;
    });
  }

  const summary =
    items.length === 0
      ? 'Your images never leave this device.'
      : `${targetItems.length} of ${ordered.length} image${ordered.length === 1 ? '' : 's'} will become ${
          separate && targetItems.length > 1 ? 'separate PDFs (ZIP)' : 'one PDF'
        }${selectedItems.length > 0 ? ' — selected only' : ''}.`;

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple
        hidden
        onChange={(event) => {
          if (event.target.files?.length) addFiles(Array.from(event.target.files));
          event.target.value = '';
        }}
      />

      <div className="studio">
        {result ? (
          <div className="studio-done">
            <ResultPanel
              blob={result.blob}
              filename={result.name}
              detail={result.detail}
              onReset={reset}
              resetLabel="Start over"
            />
          </div>
        ) : (
          <div className="studio-body">
            <section className="studio-canvas" aria-label="Image pages">
              <div className="studio-canvas-head">
                <div>
                  <span className="studio-kicker">
                    {items.length === 0 ? 'Step 1' : `Pages · ${ordered.length}`}
                  </span>
                  <h2>{items.length === 0 ? 'Add your images' : 'Arrange your pages'}</h2>
                </div>
                <button
                  type="button"
                  className={items.length === 0 ? 'studio-round' : 'studio-add-btn'}
                  onClick={() => inputRef.current?.click()}
                  disabled={busy}
                  aria-label="Add images"
                  title="Add images"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  {items.length > 0 && <span>Add images</span>}
                </button>
              </div>

              {items.length === 0 ? (
                <>
                  <Dropzone
                    accept={accept}
                    onFiles={addFiles}
                    title="Select images or drop them here"
                    hint="JPG, PNG and WebP — add as many as you like"
                  />
                  <div className="studio-tips">
                    <span>JPG · PNG · WebP</span>
                    <span>Drag to reorder</span>
                    <span>100% on your device</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="imgpdf-controls">
                    <label className="imgpdf-check">
                      <input
                        ref={selectAllRef}
                        type="checkbox"
                        checked={allSelected}
                        onChange={toggleAll}
                      />
                      <span>Select all</span>
                    </label>

                    <div className="imgpdf-controls-right">
                      <label className="imgpdf-select">
                        <span className="sr-only">Sort pages</span>
                        <select
                          value={sort}
                          onChange={(e) => setSort(e.target.value as SortKey)}
                          aria-label="Sort pages"
                        >
                          <option value="manual">Page order</option>
                          <option value="name-asc">Name A–Z</option>
                          <option value="name-desc">Name Z–A</option>
                        </select>
                      </label>
                      <div className="imgpdf-viewtoggle" role="group" aria-label="View">
                        <button
                          type="button"
                          className={view === 'list' ? 'is-active' : undefined}
                          aria-pressed={view === 'list'}
                          aria-label="List view"
                          title="List view"
                          onClick={() => setView('list')}
                        >
                          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                            <path d="M8 6h12M8 12h12M8 18h12" />
                            <circle cx="4" cy="6" r="1" fill="currentColor" />
                            <circle cx="4" cy="12" r="1" fill="currentColor" />
                            <circle cx="4" cy="18" r="1" fill="currentColor" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          className={view === 'grid' ? 'is-active' : undefined}
                          aria-pressed={view === 'grid'}
                          aria-label="Grid view"
                          title="Grid view"
                          onClick={() => setView('grid')}
                        >
                          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                            <rect x="4" y="4" width="6.5" height="6.5" rx="1" />
                            <rect x="13.5" y="4" width="6.5" height="6.5" rx="1" />
                            <rect x="4" y="13.5" width="6.5" height="6.5" rx="1" />
                            <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="studio-toolbar">
                    <button
                      type="button"
                      className="studio-tool-btn"
                      onClick={() => rotateTargets(-90)}
                      disabled={busy}
                    >
                      <Icon name="rotate" size={16} className="flip-x" />
                      <span>Rotate left</span>
                    </button>
                    <button
                      type="button"
                      className="studio-tool-btn"
                      onClick={() => rotateTargets(90)}
                      disabled={busy}
                    >
                      <Icon name="rotate" size={16} />
                      <span>Rotate right</span>
                    </button>
                    <button
                      type="button"
                      className="studio-tool-btn danger"
                      onClick={removeTargets}
                      disabled={selectedItems.length === 0 || busy}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" />
                      </svg>
                      <span>Delete selected</span>
                    </button>
                    <p className="studio-summary">{summary}</p>
                  </div>

                  <div
                    className={`imgpdf-stage${dragging ? ' is-over' : ''}`}
                    onDragOver={onZoneDragOver}
                    onDragLeave={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget as Node)) setDragging(false);
                    }}
                    onDrop={onZoneDrop}
                  >
                    <ul className={`imgpdf-grid${view === 'list' ? ' is-list' : ''}`}>
                      {ordered.map((item, index) => {
                        const isSelected = selected.has(item.id);
                        return (
                          <li
                            key={item.id}
                            className={`imgpdf-card${isSelected ? ' is-selected' : ''}${
                              dropIndex === index ? ' is-drop' : ''
                            }`}
                            draggable={sort === 'manual'}
                            onDragStart={(event) => onCardDragStart(event, item.id)}
                            onDragEnd={() => {
                              dragRef.current = null;
                              setDropIndex(null);
                            }}
                            onDragOver={(event) => onCardDragOver(event, index)}
                            onDrop={(event) => onCardDrop(event, index)}
                          >
                            <input
                              className="imgpdf-card-check"
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggle(item.id)}
                              aria-label={`Select ${item.file.name}`}
                            />
                            <div className="imgpdf-thumb-wrap">
                              <span className="imgpdf-index" aria-hidden="true">
                                {index + 1}
                              </span>
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                className="imgpdf-thumb"
                                src={item.url}
                                alt={item.file.name}
                                style={{ transform: `rotate(${item.rotation}deg)` }}
                              />
                              <div className="imgpdf-card-actions">
                                <button
                                  type="button"
                                  className="imgpdf-move"
                                  title="Move earlier"
                                  aria-label={`Move ${item.file.name} earlier`}
                                  disabled={index === 0}
                                  onClick={() => moveItem(item.id, -1)}
                                >
                                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="m14 7-5 5 5 5" />
                                  </svg>
                                </button>
                                <button
                                  type="button"
                                  className="imgpdf-move"
                                  title="Move later"
                                  aria-label={`Move ${item.file.name} later`}
                                  disabled={index === ordered.length - 1}
                                  onClick={() => moveItem(item.id, 1)}
                                >
                                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="m10 7 5 5-5 5" />
                                  </svg>
                                </button>
                                <button
                                  type="button"
                                  title="Rotate left"
                                  aria-label={`Rotate ${item.file.name} left`}
                                  onClick={() => rotateItems([item.id], -90)}
                                >
                                  <Icon name="rotate" size={15} className="flip-x" />
                                </button>
                                <button
                                  type="button"
                                  title="Rotate right"
                                  aria-label={`Rotate ${item.file.name} right`}
                                  onClick={() => rotateItems([item.id], 90)}
                                >
                                  <Icon name="rotate" size={15} />
                                </button>
                                <button
                                  type="button"
                                  title="Remove"
                                  className="danger"
                                  aria-label={`Remove ${item.file.name}`}
                                  onClick={() => removeItems([item.id])}
                                >
                                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                                    <path d="M6 6l12 12M18 6 6 18" />
                                  </svg>
                                </button>
                              </div>
                            </div>
                            <div className="imgpdf-card-name" title={item.file.name}>
                              {item.file.name}
                            </div>
                          </li>
                        );
                      })}

                      <li className="imgpdf-card imgpdf-addcard">
                        <button
                          type="button"
                          onClick={() => inputRef.current?.click()}
                          disabled={busy}
                          aria-label="Add more images"
                        >
                          <span className="imgpdf-addcard-plus" aria-hidden="true">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                              <circle cx="12" cy="12" r="9" />
                              <path d="M12 8v8M8 12h8" />
                            </svg>
                          </span>
                          <strong>Add images</strong>
                          <span>or drop files here</span>
                        </button>
                      </li>
                    </ul>
                  </div>
                </>
              )}
              {error && <Notice>{error}</Notice>}
            </section>

            <aside className="studio-panel" aria-label="PDF settings">
              <div className="studio-panel-head">
                <h2>Images to PDF</h2>
                <p>Choose the page layout before you convert.</p>
              </div>

              <div className="studio-field">
                <span className="studio-label">Page orientation</span>
                <div className="opt-grid opt-3" role="group" aria-label="Page orientation">
                  <button
                    type="button"
                    className={`opt-card${orientation === 'auto' ? ' is-active' : ''}`}
                    aria-pressed={orientation === 'auto'}
                    onClick={() => setOrientation('auto')}
                    disabled={size === 'fit'}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <rect x="7" y="4" width="10" height="16" rx="1.6" />
                      <path d="M4 9v6M20 9v6" strokeLinecap="round" />
                    </svg>
                    <span>Auto</span>
                  </button>
                  <button
                    type="button"
                    className={`opt-card${orientation === 'portrait' ? ' is-active' : ''}`}
                    aria-pressed={orientation === 'portrait'}
                    onClick={() => setOrientation('portrait')}
                    disabled={size === 'fit'}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <rect x="7" y="3" width="10" height="18" rx="1.6" />
                    </svg>
                    <span>Portrait</span>
                  </button>
                  <button
                    type="button"
                    className={`opt-card${orientation === 'landscape' ? ' is-active' : ''}`}
                    aria-pressed={orientation === 'landscape'}
                    onClick={() => setOrientation('landscape')}
                    disabled={size === 'fit'}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <rect x="3" y="7" width="18" height="10" rx="1.6" />
                    </svg>
                    <span>Landscape</span>
                  </button>
                </div>
              </div>

              <div className="studio-field">
                <label className="studio-label" htmlFor="studio-size">
                  Page size
                </label>
                <div className="studio-select">
                  <select
                    id="studio-size"
                    value={size}
                    onChange={(e) => setSize(e.target.value as SizeOption)}
                  >
                    <option value="a4">A4 Standard</option>
                    <option value="letter">US Letter</option>
                    <option value="legal">US Legal</option>
                    <option value="fit">Match each image</option>
                  </select>
                </div>
              </div>

              <div className="studio-field">
                <span className="studio-label">Page margins</span>
                <div className="opt-grid opt-3" role="group" aria-label="Page margins">
                  {(
                    [
                      { value: '0', label: 'No margins' },
                      { value: '10', label: 'Small margins' },
                      { value: '20', label: 'Big margins' },
                    ] as const
                  ).map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      className={`opt-card${margin === option.value ? ' is-active' : ''}`}
                      aria-pressed={margin === option.value}
                      onClick={() => setMargin(option.value)}
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                        <rect x="4" y="4" width="16" height="16" rx="2" />
                        <rect
                          x={option.value === '0' ? 6 : option.value === '10' ? 8 : 10}
                          y={option.value === '0' ? 6 : option.value === '10' ? 8 : 10}
                          width={option.value === '0' ? 12 : option.value === '10' ? 8 : 4}
                          height={option.value === '0' ? 12 : option.value === '10' ? 8 : 4}
                          rx="1"
                          fill="currentColor"
                          opacity="0.35"
                        />
                      </svg>
                      <span>{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="studio-field">
                <label className="studio-label" htmlFor="studio-quality">
                  Image quality
                </label>
                <div className="studio-select">
                  <select
                    id="studio-quality"
                    value={quality}
                    onChange={(e) => setQuality(e.target.value)}
                  >
                    <option value="small">Smaller file</option>
                    <option value="high">Balanced</option>
                    <option value="max">Max detail</option>
                  </select>
                </div>
              </div>

              <label className="studio-merge">
                <input
                  type="checkbox"
                  checked={!separate}
                  onChange={(e) => setSeparate(!e.target.checked)}
                />
                <span>
                  <strong>Merge into one PDF</strong>
                  <small>Uncheck to get a separate PDF for each image.</small>
                </span>
              </label>

              <button
                type="button"
                className="imgpdf-finish studio-convert"
                onClick={convert}
                disabled={ordered.length === 0 || busy}
              >
                {busy
                  ? 'Creating…'
                  : ordered.length === 0
                    ? 'Convert to PDF'
                    : `Convert ${targetItems.length} image${targetItems.length === 1 ? '' : 's'}`}
                {!busy && <Icon name="arrow" size={17} />}
              </button>
              <button
                type="button"
                className="studio-reset"
                onClick={reset}
                disabled={items.length === 0 || busy}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 11a8 8 0 1 0-2.5 6.3" />
                  <path d="M20 4v7h-7" />
                </svg>
                Reset
              </button>

              <p className="studio-safe">
                <Icon name="lock" size={13} /> Files stay on your device. Nothing is uploaded.
              </p>
            </aside>
          </div>
        )}
      </div>

      <ProcessingModal
        open={busy}
        title={separate && targetItems.length > 1 ? 'Creating your PDFs' : 'Creating your PDF'}
        subtitle={targetItems.length === 1 ? targetItems[0].file.name : `${targetItems.length} images`}
        percent={progress}
        steps={STEPS}
      />
    </>
  );
}

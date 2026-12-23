'use client';

import { useEffect, useMemo, useRef, useState, type DragEvent } from 'react';
import Icon from '@/components/Icon';
import { Notice, ProcessingModal, ResultPanel } from '@/components/ToolKit';
import { baseName, formatBytes, loadPdf, withInstantFrames } from '@/lib/pdf';

type PdfItem = { id: string; file: File };
type PreviewMeta = { pages: number; previews: string[]; error?: boolean; loading?: boolean };
type SortKey = 'manual' | 'name-asc' | 'name-desc';
type LayoutKey = 'grid' | 'list';
type ModeKey = 'files' | 'pages';
type PageCard = {
  key: string;
  file: File;
  page: number;
  src?: string;
  loading: boolean;
  error: boolean;
  extra?: number;
};

const STEPS = ['Opening the PDFs', 'Copying pages', 'Joining the documents', 'Saving the file'];

function pause(ms = 20) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function renderPdfPages(
  file: File,
  onProgress: (update: { pages: number; previews: string[] }) => void,
): Promise<PreviewMeta> {
  try {
    const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
    pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
    const data = new Uint8Array(await file.arrayBuffer());
    return await withInstantFrames(async () => {
      const doc = await pdfjs.getDocument({ data }).promise;
      const total = doc.numPages;
      const previews: string[] = [];
      onProgress({ pages: total, previews: [] });
      // Render every page so the preview shows the full merged document.
      for (let pageNumber = 1; pageNumber <= total; pageNumber += 1) {
        const page = await doc.getPage(pageNumber);
        const base = page.getViewport({ scale: 1 });
        const scale = Math.max(0.3, Math.min(1.4, 340 / base.width));
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.floor(viewport.width));
        canvas.height = Math.max(1, Math.floor(viewport.height));
        const context = canvas.getContext('2d');
        if (!context) continue;
        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: context, viewport }).promise;
        previews.push(canvas.toDataURL('image/jpeg', 0.78));
        if (pageNumber === 1 || pageNumber % 2 === 0 || pageNumber === total) {
          onProgress({ pages: total, previews: previews.slice() });
        }
      }
      await doc.destroy();
      return { pages: total, previews };
    });
  } catch {
    return { pages: 0, previews: [], error: true };
  }
}

export default function MergePdf() {
  const [files, setFiles] = useState<PdfItem[]>([]);
  const [meta, setMeta] = useState<Record<string, PreviewMeta>>({});
  const [sort, setSort] = useState<SortKey>('manual');
  const [layout, setLayout] = useState<LayoutKey>('grid');
  const [mode, setMode] = useState<ModeKey>('files');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const [dropIndex, setDropIndex] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ blob: Blob; name: string; detail: string } | null>(null);

  const counter = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dragRef = useRef<string | null>(null);
  const inFlight = useRef<Set<string>>(new Set());
  const filesRef = useRef(files);
  filesRef.current = files;

  const editorOpen = files.length > 0 || result !== null;

  useEffect(() => {
    if (!editorOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [editorOpen]);

  // Build live previews (page images) for every added file, once per file.
  useEffect(() => {
    const pending = files.filter((item) => !meta[item.id] && !inFlight.current.has(item.id));
    if (pending.length === 0) return;
    pending.forEach((item) => inFlight.current.add(item.id));
    (async () => {
      for (const item of pending) {
        const stillThere = () => filesRef.current.some((entry) => entry.id === item.id);
        const info = await renderPdfPages(item.file, (update) => {
          if (!stillThere()) return;
          setMeta((previous) => {
            const existing = previous[item.id];
            if (existing && !existing.loading) return previous;
            return { ...previous, [item.id]: { ...update, loading: true } };
          });
        });
        inFlight.current.delete(item.id);
        if (stillThere()) {
          setMeta((previous) => ({ ...previous, [item.id]: info }));
        }
      }
    })();
  }, [files, meta]);

  const ordered = useMemo(() => {
    if (sort === 'manual') return files;
    const copy = [...files];
    copy.sort((a, b) =>
      sort === 'name-asc'
        ? a.file.name.localeCompare(b.file.name, undefined, { numeric: true })
        : b.file.name.localeCompare(a.file.name, undefined, { numeric: true }),
    );
    return copy;
  }, [files, sort]);

  const selected = selectedId ? ordered.find((item) => item.id === selectedId) ?? null : null;
  const selectedIndex = selected ? ordered.findIndex((item) => item.id === selected.id) : -1;
  const totalPages = ordered.reduce((sum, item) => sum + (meta[item.id]?.pages ?? 0), 0);

  const pageCards = useMemo<PageCard[]>(() => {
    const cards: PageCard[] = [];
    ordered.forEach((item) => {
      const info = meta[item.id];
      if (!info || (info.loading && info.previews.length === 0)) {
        cards.push({ key: `${item.id}-loading`, file: item.file, page: 0, loading: true, error: false });
        return;
      }
      if (info.error || info.previews.length === 0) {
        cards.push({ key: `${item.id}-error`, file: item.file, page: 0, loading: false, error: true });
        return;
      }
      info.previews.forEach((src, index) => {
        cards.push({
          key: `${item.id}-p${index + 1}`,
          file: item.file,
          page: index + 1,
          src,
          loading: false,
          error: false,
        });
      });
      if (!info.loading && info.pages > info.previews.length) {
        cards.push({
          key: `${item.id}-more`,
          file: item.file,
          page: info.previews.length,
          loading: false,
          error: false,
          extra: info.pages - info.previews.length,
        });
      }
    });
    return cards;
  }, [ordered, meta]);

  const previewPages = useMemo(() => pageCards.filter((card) => card.src), [pageCards]);
  const preparing = files.some((item) => !meta[item.id] || meta[item.id].loading);

  useEffect(() => {
    if (previewIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPreviewIndex(null);
      if (event.key === 'ArrowLeft') {
        setPreviewIndex((prev) => (prev === null ? prev : Math.max(0, prev - 1)));
      }
      if (event.key === 'ArrowRight') {
        setPreviewIndex((prev) =>
          prev === null ? prev : Math.min(previewPages.length - 1, prev + 1),
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewIndex, previewPages.length]);

  function openPreview(key: string) {
    const index = previewPages.findIndex((card) => card.key === key);
    if (index >= 0) setPreviewIndex(index);
  }

  function addFiles(incoming: File[]) {
    const pdfs = incoming.filter(
      (file) => file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf'),
    );
    if (pdfs.length === 0) {
      if (incoming.length > 0) setError('Please choose PDF files.');
      return;
    }
    setError('');
    setResult(null);
    setFiles((previous) => [
      ...previous,
      ...pdfs.map((file) => ({ id: `pdf-${counter.current++}`, file })),
    ]);
  }

  function removeItem(id: string) {
    setFiles((previous) => previous.filter((item) => item.id !== id));
    setMeta((previous) => {
      if (!(id in previous)) return previous;
      const next = { ...previous };
      delete next[id];
      return next;
    });
    setSelectedId((previous) => (previous === id ? null : previous));
    setResult(null);
  }

  function moveItem(id: string, direction: -1 | 1) {
    setFiles((previous) => {
      const index = previous.findIndex((item) => item.id === id);
      const target = index + direction;
      if (index < 0 || target < 0 || target >= previous.length) return previous;
      const copy = [...previous];
      [copy[index], copy[target]] = [copy[target], copy[index]];
      return copy;
    });
    setResult(null);
  }

  function reorder(sourceId: string, targetIndex: number) {
    setFiles((previous) => {
      const fromIndex = previous.findIndex((item) => item.id === sourceId);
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
    setResult(null);
  }

  function onCardDragStart(event: DragEvent<HTMLElement>, id: string) {
    if (sort !== 'manual') {
      event.preventDefault();
      return;
    }
    dragRef.current = id;
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', `mergepdf:${id}`);
  }

  function onCardDragOver(event: DragEvent<HTMLElement>, index: number) {
    if (!dragRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    event.dataTransfer.dropEffect = 'move';
    setDropIndex(index);
  }

  function onCardDrop(event: DragEvent<HTMLElement>, index: number) {
    if (!dragRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    const id = dragRef.current;
    dragRef.current = null;
    setDropIndex(null);
    reorder(id, index);
  }

  function hasFiles(event: DragEvent<HTMLElement>) {
    return Array.from(event.dataTransfer.types).includes('Files');
  }

  async function merge() {
    if (ordered.length < 2 || busy) return;
    setBusy(true);
    setError('');
    setResult(null);
    setProgress(4);

    const list = ordered;
    try {
      const { PDFDocument } = await import('pdf-lib');
      const merged = await PDFDocument.create();
      let pageCount = 0;

      for (let index = 0; index < list.length; index += 1) {
        const source = await loadPdf(list[index].file);
        const copied = await merged.copyPages(source, source.getPageIndices());
        copied.forEach((page) => merged.addPage(page));
        pageCount += copied.length;
        setProgress(6 + Math.round(((index + 1) / list.length) * 80));
        await pause();
      }

      setProgress(92);
      const bytes = await merged.save();
      setProgress(100);
      setResult({
        blob: new Blob([new Uint8Array(bytes)], { type: 'application/pdf' }),
        name: `${baseName(list[0].file.name)}-merged.pdf`,
        detail: `${pageCount} pages · ${list.length} files merged`,
      });
    } catch (thrown) {
      setError(thrown instanceof Error ? thrown.message : 'The PDFs could not be merged.');
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    setFiles([]);
    setMeta({});
    setSelectedId(null);
    setPreviewIndex(null);
    setResult(null);
    setError('');
    setProgress(0);
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        multiple
        hidden
        onChange={(event) => {
          if (event.target.files?.length) addFiles(Array.from(event.target.files));
          event.target.value = '';
        }}
      />

      {!editorOpen && (
        <div className="studio">
          <div className="select-screen">
            <div
              className={`select-box${dragging ? ' is-over' : ''}`}
              role="button"
              tabIndex={0}
              aria-label="Choose PDF files to merge"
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
              onDragLeave={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) setDragging(false);
              }}
              onDrop={(event) => {
                event.preventDefault();
                setDragging(false);
                if (event.dataTransfer.files?.length) addFiles(Array.from(event.dataTransfer.files));
              }}
            >
              <span className="select-art" aria-hidden="true">
                <svg width="176" height="128" viewBox="0 0 176 128" fill="none">
                  <path
                    d="M52 40c8-22 36-29 56-19"
                    stroke="#cbd5e1"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="5 7"
                  />
                  <g transform="rotate(-7 66 74)">
                    <rect x="34" y="34" width="64" height="82" rx="10" fill="#fff" stroke="#e5e7eb" strokeWidth="1.5" />
                    <rect x="43" y="43" width="27" height="12" rx="4" fill="#fee2e2" />
                    <text x="56.5" y="52" textAnchor="middle" fontSize="7" fontWeight="700" fill="#b91c1c">PDF</text>
                    <rect x="43" y="63" width="46" height="30" rx="5" fill="#f3f4f6" />
                    <path d="M50 86l11-12 8 8 5-6 9 10" stroke="#9ca3af" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <rect x="43" y="100" width="34" height="5" rx="2.5" fill="#eef0f3" />
                  </g>
                  <g transform="rotate(6 112 70)">
                    <rect x="82" y="30" width="64" height="82" rx="10" fill="#fff" stroke="#e5e7eb" strokeWidth="1.5" />
                    <rect x="91" y="39" width="27" height="12" rx="4" fill="#fee2e2" />
                    <text x="104.5" y="48" textAnchor="middle" fontSize="7" fontWeight="700" fill="#b91c1c">PDF</text>
                    <rect x="91" y="59" width="46" height="30" rx="5" fill="#f3f4f6" />
                    <path d="M98 82l11-12 8 8 5-6 9 10" stroke="#9ca3af" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <rect x="91" y="96" width="34" height="5" rx="2.5" fill="#eef0f3" />
                    <circle cx="136" cy="102" r="9" fill="#16a34a" />
                    <path d="M132 102l3 3 5-6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </span>
              <button
                type="button"
                className="select-btn"
                onClick={(event) => {
                  event.stopPropagation();
                  inputRef.current?.click();
                }}
              >
                <Icon name="upload" size={18} />
                Choose Files
              </button>
              <p className="select-drop">Or drag and drop PDF files here</p>
            </div>
            {error && <Notice>{error}</Notice>}
            <div className="studio-tips">
              <span>PDF files</span>
              <span>Unlimited files</span>
              <span>Drag to reorder</span>
            </div>
          </div>
        </div>
      )}

      {editorOpen && (
        <div className="editor-overlay" role="dialog" aria-modal="true" aria-label="Merge PDF editor">
          <div className="editor-topbar">
            <button type="button" className="editor-back" onClick={reset} aria-label="Back to file selection">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 6l-6 6 6 6" />
              </svg>
              Back
            </button>
            <span className="editor-title">Merge PDF</span>
            <span className="editor-count">
              {result
                ? result.detail
                : `${ordered.length} file${ordered.length === 1 ? '' : 's'}${totalPages > 0 ? ` · ${totalPages} pages` : ''}${preparing ? ' · preparing preview…' : ''}`}
            </span>
          </div>
          <div className="editor-scroll">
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
                  <section className="studio-canvas merge-stage" aria-label="Merge PDF canvas">
                    <div className="studio-canvas-head">
                      <div>
                        <span className="studio-kicker">Step 2 · Edit</span>
                        <h2>{mode === 'pages' ? 'Live PDF pages' : 'Arrange your PDFs'}</h2>
                      </div>
                      <div className="studio-head-actions">
                        <button
                          type="button"
                          className="studio-add-btn"
                          onClick={() => inputRef.current?.click()}
                          disabled={busy}
                          aria-label="Add PDFs"
                          title="Add PDFs"
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                            <path d="M12 5v14M5 12h14" />
                          </svg>
                          <span>Add PDFs</span>
                        </button>
                      </div>
                    </div>

                    <div className="imgpdf-controls">
                      <div className="merge-modes" role="group" aria-label="View mode">
                        <button
                          type="button"
                          className={`studio-tool-btn${mode === 'files' ? ' is-active' : ''}`}
                          aria-pressed={mode === 'files'}
                          onClick={() => setMode('files')}
                        >
                          <Icon name="pdf" size={15} />
                          <span>Files</span>
                        </button>
                        <button
                          type="button"
                          className={`studio-tool-btn${mode === 'pages' ? ' is-active' : ''}`}
                          aria-pressed={mode === 'pages'}
                          onClick={() => setMode('pages')}
                        >
                          <Icon name="image" size={15} />
                          <span>Live PDF pages</span>
                        </button>
                      </div>

                      <div className="imgpdf-controls-right">
                        {mode === 'files' && (
                          <label className="imgpdf-select">
                            <span className="sr-only">Sort files</span>
                            <select
                              value={sort}
                              onChange={(event) => setSort(event.target.value as SortKey)}
                              aria-label="Sort files"
                            >
                              <option value="manual">Merge order</option>
                              <option value="name-asc">Name A–Z</option>
                              <option value="name-desc">Name Z–A</option>
                            </select>
                          </label>
                        )}
                        <div className="imgpdf-viewtoggle" role="group" aria-label="Layout">
                          <button
                            type="button"
                            className={layout === 'list' ? 'is-active' : undefined}
                            aria-pressed={layout === 'list'}
                            aria-label="List view"
                            title="List view"
                            onClick={() => setLayout('list')}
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
                            className={layout === 'grid' ? 'is-active' : undefined}
                            aria-pressed={layout === 'grid'}
                            aria-label="Grid view"
                            title="Grid view"
                            onClick={() => setLayout('grid')}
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

                    {mode === 'files' && (
                      <div className="studio-toolbar">
                        <button
                          type="button"
                          className="studio-tool-btn"
                          onClick={() => selected && moveItem(selected.id, -1)}
                          disabled={!selected || sort !== 'manual' || selectedIndex <= 0 || busy}
                          aria-label="Move selected file earlier"
                          title="Move earlier"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="m14 7-5 5 5 5" />
                          </svg>
                          <span>Move earlier</span>
                        </button>
                        <button
                          type="button"
                          className="studio-tool-btn"
                          onClick={() => selected && moveItem(selected.id, 1)}
                          disabled={!selected || sort !== 'manual' || selectedIndex >= ordered.length - 1 || busy}
                          aria-label="Move selected file later"
                          title="Move later"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="m10 7 5 5-5 5" />
                          </svg>
                          <span>Move later</span>
                        </button>
                        <button
                          type="button"
                          className="studio-tool-btn danger"
                          onClick={() => selected && removeItem(selected.id)}
                          disabled={!selected || busy}
                          aria-label="Delete selected file"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" />
                          </svg>
                          <span>Delete selected</span>
                        </button>
                        <p className="studio-summary">
                          {selected
                            ? `Selected: ${selected.file.name}`
                            : 'Drag cards to change the merge order.'}
                        </p>
                      </div>
                    )}

                    {mode === 'files' ? (
                      <ul className={`imgpdf-grid${layout === 'list' ? ' is-list' : ''}`}>
                        {ordered.map((item, index) => {
                          const info = meta[item.id];
                          const preview = info && !info.error ? info.previews[0] : undefined;
                          const isSelected = selectedId === item.id;
                          return (
                            <li
                              key={item.id}
                              className={`imgpdf-card${isSelected ? ' is-selected' : ''}${dropIndex === index ? ' is-drop' : ''}`}
                              draggable={sort === 'manual' && !busy}
                              onClick={() => setSelectedId(isSelected ? null : item.id)}
                              onDragStart={(event) => onCardDragStart(event, item.id)}
                              onDragEnd={() => {
                                dragRef.current = null;
                                setDropIndex(null);
                              }}
                              onDragOver={(event) => onCardDragOver(event, index)}
                              onDrop={(event) => onCardDrop(event, index)}
                            >
                              <span className="imgpdf-index" aria-hidden="true">
                                {index + 1}
                              </span>
                              <div
                                className={`imgpdf-thumb-wrap${preview ? ' merge-thumb-btn' : ''}`}
                                role={preview ? 'button' : undefined}
                                tabIndex={preview ? 0 : undefined}
                                title={preview ? 'Open page preview' : undefined}
                                onClick={(event) => {
                                  if (!preview) return;
                                  event.stopPropagation();
                                  openPreview(`${item.id}-p1`);
                                }}
                                onKeyDown={(event) => {
                                  if (!preview) return;
                                  if (event.key === 'Enter' || event.key === ' ') {
                                    event.preventDefault();
                                    event.stopPropagation();
                                    openPreview(`${item.id}-p1`);
                                  }
                                }}
                              >
                                {preview ? (
                                  <>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                      className="imgpdf-thumb"
                                      src={preview}
                                      alt={`${item.file.name} first page`}
                                      draggable={false}
                                    />
                                    <span className="merge-zoom">Preview</span>
                                  </>
                                ) : (
                                  <span className="merge-thumb-fallback">
                                    <Icon name="pdf" size={28} />
                                    <span>{info?.error ? 'No preview' : 'Loading…'}</span>
                                  </span>
                                )}
                              </div>
                              <div className="imgpdf-card-name" title={item.file.name}>
                                {item.file.name}
                              </div>
                              <div className="merge-card-meta">
                                {info && !info.error
                                  ? `${info.pages} page${info.pages === 1 ? '' : 's'} · `
                                  : ''}
                                {formatBytes(item.file.size)}
                              </div>
                              <div className="imgpdf-card-actions merge-card-actions">
                                <button
                                  type="button"
                                  aria-label="Move earlier"
                                  title="Move earlier"
                                  disabled={sort !== 'manual' || index === 0 || busy}
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    moveItem(item.id, -1);
                                  }}
                                >
                                  <Icon name="chevron" size={15} className="flip-up" />
                                </button>
                                <button
                                  type="button"
                                  aria-label="Move later"
                                  title="Move later"
                                  disabled={sort !== 'manual' || index === ordered.length - 1 || busy}
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    moveItem(item.id, 1);
                                  }}
                                >
                                  <Icon name="chevron" size={15} className="flip-down" />
                                </button>
                                <button
                                  type="button"
                                  className="danger"
                                  aria-label="Remove file"
                                  title="Remove file"
                                  disabled={busy}
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    removeItem(item.id);
                                  }}
                                >
                                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                                  </svg>
                                </button>
                              </div>
                            </li>
                          );
                        })}
                        <li className="imgpdf-card imgpdf-addcard">
                          <button
                            type="button"
                            onClick={() => inputRef.current?.click()}
                            disabled={busy}
                            aria-label="Add more PDFs"
                          >
                            <span className="imgpdf-addcard-plus" aria-hidden="true">
                              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                                <circle cx="12" cy="12" r="9" />
                                <path d="M12 8v8M8 12h8" />
                              </svg>
                            </span>
                            <strong>Add PDFs</strong>
                            <span>or drop files here</span>
                          </button>
                        </li>
                      </ul>
                    ) : (
                      <ul className={`imgpdf-grid merge-pages${layout === 'list' ? ' is-list' : ''}`}>
                        {pageCards.map((card, index) => (
                          <li
                            key={card.key}
                            className={`imgpdf-card merge-page-card${card.src ? ' is-clickable' : ''}`}
                            title={card.src ? 'Open page preview' : undefined}
                            onClick={() => {
                              if (card.src) openPreview(card.key);
                            }}
                          >
                            <span className="imgpdf-index" aria-hidden="true">
                              {card.extra ? '…' : index + 1}
                            </span>
                            <div className="imgpdf-thumb-wrap">
                              {card.src ? (
                                <>
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    className="imgpdf-thumb"
                                    src={card.src}
                                    alt={`${card.file.name} page ${card.page}`}
                                    draggable={false}
                                  />
                                  <span className="merge-zoom">Preview</span>
                                </>
                              ) : card.extra ? (
                                <span className="merge-thumb-fallback">
                                  <strong>+{card.extra}</strong>
                                  <span>more pages</span>
                                </span>
                              ) : (
                                <span className="merge-thumb-fallback">
                                  <Icon name="pdf" size={28} />
                                  <span>{card.error ? 'No preview' : 'Loading…'}</span>
                                </span>
                              )}
                            </div>
                            <div className="imgpdf-card-name" title={card.file.name}>
                              {card.extra
                                ? `${card.file.name} — +${card.extra} more pages`
                                : `${card.file.name} · Page ${card.page}`}
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}

                    {files.length < 2 && (
                      <div style={{ marginTop: 14 }}>
                        <Notice tone="info">Add at least one more PDF — merging needs two files.</Notice>
                      </div>
                    )}
                    {error && (
                      <div style={{ marginTop: 14 }}>
                        <Notice>{error}</Notice>
                      </div>
                    )}
                  </section>

                  <aside className="studio-panel" aria-label="Merge settings">
                    <div className="studio-panel-head">
                      <h2>Merge PDF</h2>
                      <p>Check the order, then merge into one file.</p>
                    </div>

                    <div className="studio-field">
                      <span className="studio-label">Merge order</span>
                      <ol className="merge-order">
                        {ordered.map((item, index) => (
                          <li key={item.id} className={selectedId === item.id ? 'is-active' : undefined}>
                            <span className="merge-order-num">{index + 1}</span>
                            <span className="merge-order-name" title={item.file.name}>
                              {item.file.name}
                            </span>
                            <span className="merge-order-pages">
                              {meta[item.id] && !meta[item.id].error
                                ? `${meta[item.id].pages} p`
                                : '—'}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="merge-stats">
                      <div>
                        <strong>{ordered.length}</strong>
                        <span>Files</span>
                      </div>
                      <div>
                        <strong>{totalPages || '—'}</strong>
                        <span>Pages</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="studio-convert"
                      onClick={merge}
                      disabled={ordered.length < 2 || busy}
                    >
                      {busy
                        ? 'Merging…'
                        : ordered.length < 2
                          ? 'Merge PDF'
                          : `Merge ${ordered.length} PDFs`}
                      {!busy && <Icon name="arrow" size={17} />}
                    </button>
                    <button type="button" className="studio-reset" onClick={reset} disabled={busy}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M20 11a8 8 0 1 0-2.5 6.3" />
                        <path d="M20 4v7h-7" />
                      </svg>
                      Reset
                    </button>
                    <p className="studio-safe">
                      <Icon name="lock" size={13} /> Files stay on this device.
                    </p>
                  </aside>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {previewIndex !== null && previewPages[previewIndex] && (
        <div
          className="merge-preview"
          role="dialog"
          aria-modal="true"
          aria-label="PDF page preview"
          onClick={() => setPreviewIndex(null)}
        >
          <div className="merge-preview-card" onClick={(event) => event.stopPropagation()}>
            <div className="merge-preview-bar">
              <span className="merge-preview-name">
                {previewPages[previewIndex].file.name} · Page {previewPages[previewIndex].page}
              </span>
              <span className="merge-preview-count">
                {previewIndex + 1} / {previewPages.length}
              </span>
              <button
                type="button"
                className="merge-preview-close"
                aria-label="Close preview"
                onClick={() => setPreviewIndex(null)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
            <div className="merge-preview-stage">
              <button
                type="button"
                className="merge-preview-nav prev"
                aria-label="Previous page"
                disabled={previewIndex === 0}
                onClick={() => setPreviewIndex(Math.max(0, previewIndex - 1))}
              >
                <Icon name="chevron" size={18} className="flip-x" />
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="merge-preview-img"
                src={previewPages[previewIndex].src}
                alt={`${previewPages[previewIndex].file.name} page ${previewPages[previewIndex].page}`}
              />
              <button
                type="button"
                className="merge-preview-nav next"
                aria-label="Next page"
                disabled={previewIndex >= previewPages.length - 1}
                onClick={() => setPreviewIndex(Math.min(previewPages.length - 1, previewIndex + 1))}
              >
                <Icon name="chevron" size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      <ProcessingModal
        open={busy}
        title="Merging your PDFs"
        subtitle={`${ordered.length} documents`}
        percent={progress}
        steps={STEPS}
      />
    </>
  );
}

'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from '@/components/Icon';
import { Notice, ProcessingModal, ResultPanel } from '@/components/ToolKit';
import { baseName, formatBytes, withInstantFrames } from '@/lib/pdf';
import { escapeHtml, extractPdfLines } from '@/lib/office';

type PreviewMeta = { total: number; previews: string[]; loading?: boolean; error?: boolean };
type ViewKey = 'grid' | 'list';

const STEPS_SERVER = ['Uploading the PDF', 'Reading the layout', 'Building the Word file', 'Sending the document'];
const STEPS_LOCAL = ['Opening the PDF', 'Reading text · OCR for scans', 'Building the Word file', 'Saving the document'];

const API_URL = (process.env.NEXT_PUBLIC_PDF_API_URL || '').replace(/\/$/, '');
// Keep the loading screen visible for at least this long before the editor opens.
const MIN_LOADING_MS = 2000;
const MAINTENANCE_MESSAGE =
  'PDF to Word is under maintenance right now. The conversion server is not responding. Please try again in a few minutes.';

class MaintenanceError extends Error {
  constructor() {
    super(MAINTENANCE_MESSAGE);
  }
}

function uploadToServer(
  pdf: File,
  onProgress: (percent: number) => void,
): Promise<{ token: string; pages: number }> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/api/pdf-upload`);
    xhr.timeout = 120000;
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && event.total > 0) {
        onProgress(Math.min(95, Math.round((event.loaded / event.total) * 95)));
      }
    };
    xhr.onload = () => {
      let data: { token?: string; pages?: number; detail?: string } = {};
      try {
        data = JSON.parse(xhr.responseText) as typeof data;
      } catch {
        // not JSON
      }
      if (xhr.status >= 200 && xhr.status < 300 && data.token) {
        onProgress(100);
        resolve({ token: data.token, pages: Number(data.pages) || 0 });
        return;
      }
      if (xhr.status >= 500 || xhr.status === 404 || xhr.status === 405) {
        reject(new MaintenanceError());
        return;
      }
      reject(new Error(data.detail || 'The PDF could not be uploaded.'));
    };
    xhr.onerror = () => reject(new MaintenanceError());
    xhr.ontimeout = () => reject(new MaintenanceError());
    const form = new FormData();
    form.append('file', pdf);
    xhr.send(form);
  });
}

async function renderPdfPages(
  file: File,
  onProgress: (update: { total: number; previews: string[] }) => void,
): Promise<PreviewMeta> {
  try {
    const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
    pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
    const data = new Uint8Array(await file.arrayBuffer());
    return await withInstantFrames(async () => {
      const doc = await pdfjs.getDocument({ data }).promise;
      const total = doc.numPages;
      const previews: string[] = [];
      onProgress({ total, previews: [] });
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
          onProgress({ total, previews: previews.slice() });
        }
      }
      await doc.destroy();
      return { total, previews };
    });
  } catch {
    return { total: 0, previews: [], error: true };
  }
}

// OCR pages with no text layer (scans) using tesseract.js and the local
// language data in /public/tesseract, so nothing leaves the device.
async function ocrScannedPages(
  file: File,
  pages: number[],
  rotations: Record<number, number>,
  onProgress: (done: number, total: number) => void,
): Promise<Record<number, string>> {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
  const { createWorker } = await import('tesseract.js');
  const data = new Uint8Array(await file.arrayBuffer());
  const doc = await pdfjs.getDocument({ data }).promise;
  let worker: Awaited<ReturnType<typeof createWorker>> | null = null;
  const result: Record<number, string> = {};
  try {
    worker = await createWorker('eng', 1, {
      workerPath: '/tesseract/worker.min.js',
      corePath: '/tesseract',
      langPath: '/tesseract',
      workerBlobURL: false,
      logger: () => {},
    });
    for (let index = 0; index < pages.length; index += 1) {
      const pageNumber = pages[index];
      const page = await doc.getPage(pageNumber);
      const rotation = (((page.rotate || 0) + (rotations[pageNumber] || 0)) % 360 + 360) % 360;
      const upright = page.getViewport({ scale: 1, rotation });
      const scale = Math.max(1.5, Math.min(2.5, 2000 / Math.max(upright.width, upright.height, 1)));
      const viewport = page.getViewport({ scale, rotation });
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.floor(viewport.width));
      canvas.height = Math.max(1, Math.floor(viewport.height));
      const context = canvas.getContext('2d');
      if (context) {
        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: context, viewport }).promise;
        const { data: ocr } = await worker.recognize(canvas);
        // Join lines into paragraphs: blank lines split paragraphs.
        result[pageNumber] = (ocr.text || '')
          .split(/\r?\n\s*\r?\n/)
          .map((block) => block.replace(/\s*\r?\n\s*/g, ' ').replace(/[ \t]+/g, ' ').trim())
          .filter(Boolean)
          .join('\n');
      }
      onProgress(index + 1, pages.length);
    }
  } finally {
    if (worker) await worker.terminate();
    await doc.destroy();
  }
  return result;
}

const ROTATE_LEFT = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 5v5h5" />
    <path d="M4.5 10a8 8 0 1 1 2 8" />
  </svg>
);
const ROTATE_RIGHT = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 5v5h-5" />
    <path d="M19.5 10a8 8 0 1 0-2 8" />
  </svg>
);

export default function PdfToWord() {
  const [file, setFile] = useState<File | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [serverPages, setServerPages] = useState(0);
  const [upload, setUpload] = useState<{ active: boolean; percent: number; phase: 'uploading' | 'opening' }>({
    active: false,
    percent: 0,
    phase: 'uploading',
  });
  const [maint, setMaint] = useState<{ file: File } | null>(null);
  const [meta, setMeta] = useState<PreviewMeta | null>(null);
  const [excluded, setExcluded] = useState<Set<number>>(new Set());
  const [rotations, setRotations] = useState<Record<number, number>>({});
  const [reverse, setReverse] = useState(false);
  const [view, setView] = useState<ViewKey>('grid');
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ blob: Blob; name: string; detail: string } | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const uploadSeq = useRef(0);
  const previewSeq = useRef(0);

  const editorOpen = (file !== null && (!API_URL || token !== null)) || result !== null;

  useEffect(() => {
    if (!editorOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [editorOpen]);

  // Build page previews while the PDF uploads, so the editor opens with images ready.
  useEffect(() => {
    if (!file) return;
    const seq = ++previewSeq.current;
    (async () => {
      const info = await renderPdfPages(file, (update) => {
        if (previewSeq.current !== seq) return;
        setMeta((previous) => (previous && !previous.loading ? previous : { ...update, loading: true }));
      });
      if (previewSeq.current !== seq) return;
      setMeta((previous) => (previous && !previous.loading ? previous : info));
    })();
    return () => {
      previewSeq.current += 1;
    };
  }, [file]);

  const total = serverPages || meta?.total || 0;
  const pageNumbers = useMemo(() => {
    const list: number[] = [];
    for (let n = 1; n <= total; n += 1) list.push(n);
    return list;
  }, [total]);

  const chosen = useMemo(() => {
    const list = pageNumbers.filter((n) => !excluded.has(n));
    return reverse ? [...list].reverse() : list;
  }, [pageNumbers, excluded, reverse]);

  const preparing = Boolean(meta?.loading) || (!meta && Boolean(file));

  async function startUpload(pdf: File) {
    const seq = ++uploadSeq.current;
    setError('');
    setMaint(null);
    setResult(null);
    setMeta(null);
    setExcluded(new Set());
    setRotations({});
    setReverse(false);
    setToken(null);
    setServerPages(0);
    setFile(pdf);
    const startedAt = Date.now();
    setUpload({ active: true, percent: 0, phase: 'uploading' });
    try {
      const info = await uploadToServer(pdf, (percent) => {
        if (uploadSeq.current === seq) setUpload({ active: true, percent, phase: 'uploading' });
      });
      if (uploadSeq.current !== seq) return;
      // Upload is done: keep the loading page for at least MIN_LOADING_MS.
      setUpload({ active: true, percent: 100, phase: 'opening' });
      const remaining = MIN_LOADING_MS - (Date.now() - startedAt);
      if (remaining > 0) await new Promise<void>((resolve) => setTimeout(resolve, remaining));
      if (uploadSeq.current !== seq) return;
      setUpload({ active: false, percent: 100, phase: 'uploading' });
      setServerPages(info.pages);
      setToken(info.token);
    } catch (thrown) {
      if (uploadSeq.current !== seq) return;
      setUpload({ active: false, percent: 0, phase: 'uploading' });
      setFile(null);
      setToken(null);
      if (thrown instanceof MaintenanceError) {
        setMaint({ file: pdf });
        return;
      }
      setError(thrown instanceof Error ? thrown.message : 'The PDF could not be uploaded.');
    }
  }

  function pickFile(files: File[]) {
    const pdf = files.find(
      (item) => item.type === 'application/pdf' || item.name.toLowerCase().endsWith('.pdf'),
    );
    if (!pdf) {
      setError('Please choose a PDF file.');
      return;
    }
    if (API_URL) {
      void startUpload(pdf);
      return;
    }
    setError('');
    setMaint(null);
    setResult(null);
    setMeta(null);
    setExcluded(new Set());
    setRotations({});
    setReverse(false);
    setToken(null);
    setServerPages(0);
    setFile(pdf);
  }

  function togglePage(page: number) {
    if (busy) return;
    setExcluded((previous) => {
      const next = new Set(previous);
      if (next.has(page)) next.delete(page);
      else next.add(page);
      return next;
    });
    setResult(null);
  }

  function rotatePage(page: number, delta: number) {
    if (busy) return;
    setRotations((previous) => {
      const next = { ...previous };
      const value = ((next[page] || 0) + delta + 360) % 360;
      if (value === 0) delete next[page];
      else next[page] = value;
      return next;
    });
    setResult(null);
  }

  function selectAll() {
    setExcluded(new Set());
    setResult(null);
  }

  function clearSelection() {
    setExcluded(new Set(pageNumbers));
    setResult(null);
  }

  function reset() {
    uploadSeq.current += 1;
    setFile(null);
    setToken(null);
    setServerPages(0);
    setUpload({ active: false, percent: 0, phase: 'uploading' });
    setMaint(null);
    setMeta(null);
    setExcluded(new Set());
    setRotations({});
    setReverse(false);
    setResult(null);
    setError('');
    setProgress(0);
  }

  // Browser path: read the text layer, OCR pages that have none, build a .doc.
  async function convertInBrowser(
    pdf: File,
    list: number[],
    onProgress: (value: number) => void,
  ): Promise<{ blob: Blob; name: string; detail: string }> {
    const pages = await extractPdfLines(pdf);
    const selected = list.map((n) => ({
      number: n,
      lines: (pages[n - 1]?.lines ?? []).map((line) => line.text),
    }));
    const needOcr = selected.filter((item) => item.lines.length === 0);
    let ocrUsed = false;
    if (needOcr.length > 0) {
      ocrUsed = true;
      onProgress(32);
      const ocr = await ocrScannedPages(
        pdf,
        needOcr.map((item) => item.number),
        rotations,
        (done, count) => onProgress(32 + Math.round((done / count) * 46)),
      );
      for (const item of needOcr) {
        item.lines = (ocr[item.number] || '')
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean);
      }
    }
    if (!selected.some((item) => item.lines.length > 0)) {
      throw new Error('No readable text was found on the selected pages, even after OCR.');
    }
    onProgress(82);
    const title = escapeHtml(baseName(pdf.name));
    const body = selected
      .map((item, index) => {
        const paragraphs = item.lines.map((line) => `<p>${escapeHtml(line)}</p>`).join('');
        const pageBreak = index < selected.length - 1 ? ' style="page-break-after: always"' : '';
        return `<div${pageBreak}>${paragraphs || '<p>&nbsp;</p>'}</div>`;
      })
      .join('');
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title}</title><style>body{font-family:Calibri,Arial,sans-serif;font-size:11pt;line-height:1.5;color:#111827;margin:24px}p{margin:0 0 8pt 0}</style></head><body>${body}</body></html>`;
    const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
    return {
      blob,
      name: `${baseName(pdf.name)}.doc`,
      detail: `${selected.length} page${selected.length === 1 ? '' : 's'}${ocrUsed ? ' · OCR used for scans' : ''} · editable DOC`,
    };
  }

  async function convert() {
    if (!file || busy) return;
    if (chosen.length === 0) {
      setError('Select at least one page to convert.');
      return;
    }
    setBusy(true);
    setError('');
    setResult(null);
    setProgress(6);
    const startedAt = Date.now();

    try {
      if (API_URL) {
        if (!token) throw new MaintenanceError();
        const form = new FormData();
        form.append('token', token);
        form.append('pages', chosen.join(','));
        const cleanRotations: Record<string, number> = {};
        for (const [key, value] of Object.entries(rotations)) {
          if (value % 360 !== 0) cleanRotations[key] = value % 360;
        }
        if (Object.keys(cleanRotations).length > 0) {
          form.append('rotations', JSON.stringify(cleanRotations));
        }
        setProgress(22);
        let response: Response;
        try {
          response = await fetch(`${API_URL}/api/pdf-to-word`, { method: 'POST', body: form });
        } catch {
          throw new MaintenanceError();
        }
        if (!response.ok) {
          let detail = 'The conversion server could not convert this PDF.';
          try {
            const data = (await response.json()) as { detail?: string };
            if (data?.detail) detail = String(data.detail);
          } catch {
            // keep the default message
          }
          if (response.status === 422) {
            // Scanned PDF: the server found no text. Use OCR in this browser.
            const local = await convertInBrowser(file, chosen, (value) => setProgress(value));
            setProgress(100);
            setResult(local);
            return;
          }
          if (response.status >= 500 || response.status === 404 || response.status === 405) {
            throw new MaintenanceError();
          }
          if (response.status === 410) {
            // The stored upload expired (or was already used): upload again.
            setToken(null);
            setResult(null);
            void startUpload(file);
            return;
          }
          throw new Error(detail);
        }
        const blob = await response.blob();
        setProgress(100);
        const edited = Object.keys(rotations).length > 0 ? ' · rotated pages as pictures' : '';
        setResult({
          blob,
          name: `${baseName(file.name)}.docx`,
          detail: `${chosen.length} page${chosen.length === 1 ? '' : 's'}${edited} · editable DOCX`,
        });
        return;
      }

      const local = await convertInBrowser(file, chosen, (value) => setProgress(value));
      // Keep the progress sheet on screen briefly so the steps stay readable.
      const wait = Math.max(0, 1200 - (Date.now() - startedAt));
      if (wait > 0) await new Promise<void>((resolve) => setTimeout(resolve, wait));
      setProgress(100);
      setResult(local);
    } catch (thrown) {
      if (thrown instanceof MaintenanceError) setError(MAINTENANCE_MESSAGE);
      else setError(thrown instanceof Error ? thrown.message : 'The PDF could not be converted.');
    } finally {
      setBusy(false);
    }
  }

  const uploading = upload.active;

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        hidden
        onChange={(event) => {
          if (event.target.files?.length) pickFile(Array.from(event.target.files));
          event.target.value = '';
        }}
      />

      {!editorOpen && (
        <div className="studio">
          <div className="select-screen">
            {uploading && file ? (
              <div className="pw-upload-card" role="status" aria-live="polite">
                <span className="pw-upload-label">
                  {upload.phase === 'opening' ? (
                    <>
                      <span className="pw-upload-spin" aria-hidden="true" />
                      Opening editor…
                    </>
                  ) : (
                    'Uploading your PDF…'
                  )}
                </span>
                <div
                  className="pw-upload-bar"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={upload.percent}
                  aria-label="PDF upload progress"
                >
                  <span className="pw-upload-fill" style={{ width: `${Math.max(4, upload.percent)}%` }} />
                </div>
                <span className="pw-upload-meta">
                  {file.name} · {formatBytes(file.size)} · {upload.percent}%
                </span>
                <span className="pw-upload-hint">
                  {upload.phase === 'opening'
                    ? 'Upload complete. Preparing your editable pages…'
                    : 'Please wait. The editor opens after the upload finishes.'}
                </span>
              </div>
            ) : maint ? (
              <div className="pw-maint" role="alert">
                <span className="pw-maint-icon" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3l9 16H3L12 3z" />
                    <path d="M12 10v4M12 17.2v.1" />
                  </svg>
                </span>
                <h2>This tool is under maintenance</h2>
                <p>
                  The PDF to Word server is down right now, so the file could not be uploaded. Please try
                  again in a few minutes. No file was converted and nothing was stored.
                </p>
                <div className="pw-maint-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      if (maint.file) void startUpload(maint.file);
                    }}
                  >
                    Try again
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                      setMaint(null);
                      setError('');
                      inputRef.current?.click();
                    }}
                  >
                    Choose another PDF
                  </button>
                </div>
              </div>
            ) : (
              <div
                className={`select-box${dragging ? ' is-over' : ''}`}
                role="button"
                tabIndex={0}
                aria-label="Choose a PDF file to convert to Word"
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
                  if (event.dataTransfer.files?.length) pickFile(Array.from(event.dataTransfer.files));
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
                      <rect x="43" y="63" width="46" height="4" rx="2" fill="#e5e7eb" />
                      <rect x="43" y="72" width="38" height="4" rx="2" fill="#eef0f3" />
                      <rect x="43" y="81" width="42" height="4" rx="2" fill="#eef0f3" />
                      <rect x="43" y="95" width="30" height="5" rx="2.5" fill="#eef0f3" />
                    </g>
                    <g transform="rotate(6 112 70)">
                      <rect x="82" y="30" width="64" height="82" rx="10" fill="#fff" stroke="#e5e7eb" strokeWidth="1.5" />
                      <rect x="91" y="39" width="28" height="13" rx="4" fill="#dbeafe" />
                      <text x="105" y="48.5" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#1d4ed8">DOC</text>
                      <rect x="91" y="62" width="46" height="4" rx="2" fill="#e5e7eb" />
                      <rect x="91" y="71" width="38" height="4" rx="2" fill="#eef0f3" />
                      <rect x="91" y="80" width="42" height="4" rx="2" fill="#eef0f3" />
                      <circle cx="136" cy="102" r="9" fill="#2563eb" />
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
                <p className="select-drop">Or drag and drop a PDF file here</p>
              </div>
            )}
            {!uploading && !maint && error && <Notice>{error}</Notice>}
            <div className="studio-tips">
              <span>PDF files</span>
              <span>Pick pages</span>
              <span>Rotate page images</span>
              <span>Editable Word</span>
            </div>
          </div>
        </div>
      )}

      {editorOpen && (
        <div className="editor-overlay" role="dialog" aria-modal="true" aria-label="PDF to Word editor">
          <div className="editor-topbar">
            <button type="button" className="editor-back" onClick={reset} aria-label="Back to file selection">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 6l-6 6 6 6" />
              </svg>
              Back
            </button>
            <span className="editor-title">PDF to Word</span>
            <span className="editor-count">
              {result
                ? result.detail
                : `${total > 0 ? `${chosen.length} of ${total} page${total === 1 ? '' : 's'}` : 'Reading PDF'}${preparing ? ' · preparing preview…' : ''}`}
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
                    resetLabel="Convert another"
                    note={
                      API_URL
                        ? 'Converted on the MultiWork server. The file is deleted right after conversion.'
                        : undefined
                    }
                  />
                </div>
              ) : (
                <div className="studio-body">
                  <section className="studio-canvas merge-stage pw-stage" aria-label="PDF to Word canvas">
                    <div className="studio-canvas-head">
                      <div>
                        <span className="studio-kicker">Step 2 · Edit</span>
                        <h2>Choose pages for Word</h2>
                      </div>
                      <div className="studio-head-actions">
                        <button
                          type="button"
                          className="studio-add-btn"
                          onClick={() => inputRef.current?.click()}
                          disabled={busy}
                          aria-label="Change PDF"
                          title="Change PDF"
                        >
                          <Icon name="upload" size={16} />
                          <span>Change PDF</span>
                        </button>
                      </div>
                    </div>

                    <div className="imgpdf-controls">
                      <div className="imgpdf-controls-right" style={{ marginRight: 'auto' }}>
                        <div className="imgpdf-viewtoggle" role="group" aria-label="Layout">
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
                        onClick={selectAll}
                        disabled={total === 0 || excluded.size === 0 || busy}
                      >
                        <Icon name="check" size={15} />
                        <span>Select all</span>
                      </button>
                      <button
                        type="button"
                        className="studio-tool-btn danger"
                        onClick={clearSelection}
                        disabled={total === 0 || chosen.length === 0 || busy}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" />
                        </svg>
                        <span>Clear selection</span>
                      </button>
                      <p className="studio-summary">
                        {API_URL
                          ? 'Tap a page to include or skip it. Use the arrows to rotate a page image.'
                          : 'Tap a page to include or skip it.'}
                      </p>
                    </div>

                    <ul className={`imgpdf-grid${view === 'list' ? ' is-list' : ''}`}>
                      {pageNumbers.map((page) => {
                        const src = meta?.previews[page - 1];
                        const isSelected = !excluded.has(page);
                        const deg = rotations[page] || 0;
                        return (
                          <li
                            key={page}
                            className={`imgpdf-card merge-page-card is-clickable${isSelected ? ' is-selected' : ''}`}
                            role="checkbox"
                            aria-checked={isSelected}
                            aria-label={`Page ${page}`}
                            title={isSelected ? 'Included — tap to skip' : 'Skipped — tap to include'}
                            onClick={() => togglePage(page)}
                          >
                            <span className="imgpdf-index" aria-hidden="true">
                              {page}
                            </span>
                            <div className="imgpdf-thumb-wrap">
                              {src ? (
                                <>
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    className="imgpdf-thumb pw-rot"
                                    src={src}
                                    alt={`Page ${page}`}
                                    draggable={false}
                                    style={
                                      deg
                                        ? {
                                            transform: `rotate(${deg}deg) scale(${deg % 180 ? 0.72 : 1})`,
                                          }
                                        : undefined
                                    }
                                  />
                                  <span className="merge-zoom pw-zoom">
                                    {isSelected ? 'Included' : 'Skipped'}
                                  </span>
                                  {API_URL && (
                                    <span className="pw-edit-btns">
                                      <button
                                        type="button"
                                        className="pw-edit-btn"
                                        aria-label={`Rotate page ${page} left`}
                                        title="Rotate left"
                                        disabled={busy}
                                        onClick={(event) => {
                                          event.stopPropagation();
                                          rotatePage(page, -90);
                                        }}
                                      >
                                        {ROTATE_LEFT}
                                      </button>
                                      <button
                                        type="button"
                                        className="pw-edit-btn"
                                        aria-label={`Rotate page ${page} right`}
                                        title="Rotate right"
                                        disabled={busy}
                                        onClick={(event) => {
                                          event.stopPropagation();
                                          rotatePage(page, 90);
                                        }}
                                      >
                                        {ROTATE_RIGHT}
                                      </button>
                                    </span>
                                  )}
                                  {deg > 0 && (
                                    <span className="pw-rot-badge" aria-label={`Rotated ${deg} degrees`}>
                                      {deg}°
                                    </span>
                                  )}
                                </>
                              ) : (
                                <span className="merge-thumb-fallback">
                                  <Icon name="pdf" size={28} />
                                  <span>{meta?.error ? 'No preview' : 'Loading…'}</span>
                                </span>
                              )}
                            </div>
                            <div className="imgpdf-card-name">Page {page}</div>
                            <div className="merge-card-meta">
                              {isSelected
                                ? deg
                                  ? `Included · rotated ${deg}°`
                                  : 'Included in Word'
                                : 'Not included'}
                            </div>
                          </li>
                        );
                      })}
                    </ul>

                    {error && (
                      <div style={{ marginTop: 14 }}>
                        <Notice>{error}</Notice>
                      </div>
                    )}
                  </section>

                  <aside className="studio-panel" aria-label="PDF to Word settings">
                    <div className="studio-panel-head">
                      <h2>PDF to Word</h2>
                      <p>Pick the pages, rotate or skip page images, then convert.</p>
                    </div>

                    <div className="merge-stats">
                      <div>
                        <strong>{chosen.length}</strong>
                        <span>Pages in Word</span>
                      </div>
                      <div>
                        <strong>{total || '—'}</strong>
                        <span>Pages in PDF</span>
                      </div>
                    </div>

                    {API_URL && chosen.some((page) => (rotations[page] || 0) % 360 !== 0) && (
                      <p className="pw-rotate-note">
                        Rotated pages go into Word as a picture of the page. Other pages keep
                        editable text.
                      </p>
                    )}

                    <label className="studio-merge">
                      <input
                        type="checkbox"
                        checked={reverse}
                        onChange={(event) => {
                          setReverse(event.target.checked);
                          setResult(null);
                        }}
                      />
                      <span>
                        <strong>Reverse page order</strong>
                        <small>Put the last selected page first in the Word file.</small>
                      </span>
                    </label>

                    <div className="pw-mode">
                      <strong>{API_URL ? 'High fidelity · .docx' : 'In this browser · OCR ready'}</strong>
                      <span>
                        {API_URL
                          ? 'The PDF is already uploaded. Convert builds the Word file from the stored copy, then deletes it. Scanned pages use OCR.'
                          : 'Text is read on this device. Scanned pages are read with OCR, then the Word file is built here. Nothing is uploaded.'}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="studio-convert"
                      onClick={convert}
                      disabled={chosen.length === 0 || busy || preparing}
                    >
                      {busy
                        ? 'Converting…'
                        : chosen.length === 0
                          ? 'Convert to Word'
                          : `Convert ${chosen.length} page${chosen.length === 1 ? '' : 's'} to Word`}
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
                      <Icon name="lock" size={13} />
                      {API_URL ? 'Uploads are deleted right after conversion.' : 'Files stay on this device.'}
                    </p>
                  </aside>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <ProcessingModal
        open={busy}
        title="Converting PDF to Word"
        subtitle={file?.name}
        percent={progress}
        steps={API_URL ? STEPS_SERVER : STEPS_LOCAL}
        note={
          API_URL
            ? 'The uploaded copy is used for this job only and is deleted right after. Scanned pages use OCR.'
            : 'Files are processed on this device, including OCR. Nothing is uploaded or stored.'
        }
      />
    </>
  );
}

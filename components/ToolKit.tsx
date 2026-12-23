'use client';

import { useEffect, useId, useRef, useState, type DragEvent, type ReactNode } from 'react';
import Link from 'next/link';
import Icon, { type IconName } from './Icon';
import { download, formatBytes, withInstantFrames } from '@/lib/pdf';
import { toolLinks } from '@/lib/toolLinks';

const suggestIcons: Record<string, IconName> = {
  'images-to-pdf': 'image',
  'jpg-to-pdf': 'jpg',
  'merge-pdf': 'merge',
  'split-pdf': 'split',
  'pdf-to-images': 'pdf-images',
  'meesho-label-pdf': 'meesho',
  'amazon-label-pdf': 'amazon',
  'flipkart-label-pdf': 'flipkart',
};

export function Dropzone({
  accept,
  multiple = true,
  onFiles,
  title,
  hint,
  compact = false,
  disabled = false,
}: {
  accept: string;
  multiple?: boolean;
  onFiles: (files: File[]) => void;
  title: string;
  hint: string;
  compact?: boolean;
  disabled?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const id = useId();

  function pick(files: FileList | null) {
    if (!files || files.length === 0) return;
    onFiles(Array.from(files));
  }

  function onDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    if (disabled) return;
    pick(event.dataTransfer.files);
  }

  return (
    <div
      className={`dropzone${compact ? ' dropzone-compact' : ''}${dragging ? ' is-over' : ''}`}
      role="button"
      tabIndex={0}
      aria-disabled={disabled}
      aria-labelledby={id}
      onClick={() => !disabled && inputRef.current?.click()}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          if (!disabled) inputRef.current?.click();
        }
      }}
      onDragOver={(event) => {
        event.preventDefault();
        if (!disabled) setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
    >
      {compact ? (
        <>
          <Icon name="upload" size={16} />
          <span id={id} style={{ fontSize: 'inherit' }}>
            {title}
          </span>
        </>
      ) : (
        <>
          <div className="dz-icon">
            <Icon name="upload" size={21} />
          </div>
          <strong id={id}>{title}</strong>
          <span>{hint}</span>
        </>
      )}
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        hidden
        onChange={(event) => {
          pick(event.target.files);
          event.target.value = '';
        }}
      />
    </div>
  );
}

export function ProcessingModal({
  open,
  title,
  subtitle,
  percent,
  steps,
  note = 'Files are processed on this device. Nothing is uploaded or stored.',
}: {
  open: boolean;
  title: string;
  subtitle?: string;
  percent: number;
  steps: string[];
  note?: string;
}) {
  if (!open) return null;
  const value = Math.max(0, Math.min(100, Math.round(percent)));
  const activeIndex = Math.min(steps.length - 1, Math.floor((value / 100) * steps.length));

  return (
    <div className="progress-overlay" role="status" aria-live="polite">
      <div className="progress-card">
        <div className="proc-art" aria-hidden="true">
          <span className="proc-ring" />
          <span className="proc-spark proc-spark-1" />
          <span className="proc-spark proc-spark-2" />
          <span className="proc-spark proc-spark-3" />
          <span className="proc-card proc-from">
            <span className="proc-badge">IMG</span>
            <span className="proc-line" />
            <span className="proc-line short" />
          </span>
          <span className="proc-trail" />
          <span className="proc-card proc-to">
            <span className="proc-badge is-pdf">PDF</span>
            <span className="proc-line" />
            <span className="proc-line short" />
          </span>
        </div>
        <h2>{title}</h2>
        {subtitle && <p className="sub">{subtitle}</p>}

        <div className="bar" aria-hidden="true">
          <i style={{ width: `${value}%` }} />
        </div>
        <div className="bar-label">
          <span>{steps[activeIndex]}</span>
          <span>{value}%</span>
        </div>

        <ul className="progress-steps">
          {steps.map((step, index) => {
            const done = value >= ((index + 1) / steps.length) * 100;
            const active = index === activeIndex && !done;
            return (
              <li
                key={step}
                className={done ? 'is-done' : active ? 'is-active' : undefined}
              >
                <span className="dot">{done ? <Icon name="check" size={11} strokeWidth={3} /> : null}</span>
                {step}
              </li>
            );
          })}
        </ul>

        <p className="progress-note">{note}</p>
      </div>
    </div>
  );
}

export function ResultPanel({
  blob,
  filename,
  detail,
  onReset,
  resetLabel = 'Start over',
  note,
}: {
  blob: Blob;
  filename: string;
  detail?: string;
  onReset: () => void;
  resetLabel?: string;
  note?: string;
}) {
  const [url, setUrl] = useState('');
  const [pdfPages, setPdfPages] = useState<string[]>([]);
  const [previewError, setPreviewError] = useState(false);
  const isPdf = blob.type.includes('pdf');
  const isImage = blob.type.startsWith('image/');
  const isZip = blob.type.includes('zip');

  useEffect(() => {
    const next = URL.createObjectURL(blob);
    setUrl(next);
    return () => URL.revokeObjectURL(next);
  }, [blob]);

  // Render the first pages of a PDF to images so the preview works on mobile
  // and desktop without depending on the browser PDF viewer.
  useEffect(() => {
    let cancelled = false;
    if (!isPdf) {
      setPdfPages([]);
      return;
    }
    setPdfPages([]);
    setPreviewError(false);
    (async () => {
      try {
        const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
        pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
        const data = new Uint8Array(await blob.arrayBuffer());
        await withInstantFrames(async () => {
          const pdf = await pdfjs.getDocument({ data }).promise;
          const total = Math.min(pdf.numPages, 300);
          const rendered: string[] = [];
          for (let pageNumber = 1; pageNumber <= total; pageNumber += 1) {
            const page = await pdf.getPage(pageNumber);
            const base = page.getViewport({ scale: 1 });
            const scale = Math.max(0.5, Math.min(1.8, 460 / base.width));
            const viewport = page.getViewport({ scale });
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.floor(viewport.width));
            canvas.height = Math.max(1, Math.floor(viewport.height));
            const context = canvas.getContext('2d');
            if (!context) continue;
            context.fillStyle = '#ffffff';
            context.fillRect(0, 0, canvas.width, canvas.height);
            await page.render({ canvasContext: context, viewport }).promise;
            if (cancelled) break;
            rendered.push(canvas.toDataURL('image/jpeg', 0.8));
            // Show pages as they finish so long documents preview early.
            if (rendered.length <= 6 || rendered.length % 4 === 0 || rendered.length === total) {
              setPdfPages([...rendered]);
            }
          }
          await pdf.destroy();
        });
      } catch {
        if (!cancelled) {
          setPdfPages([]);
          setPreviewError(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [blob, isPdf]);

  return (
    <div className="result result-done">
      <div className="result-preview" aria-hidden={!url}>
        {url && isPdf ? (
          pdfPages.length > 0 ? (
            <div className={`result-pages${pdfPages.length > 4 ? ' is-grid' : ''}`}>
              {pdfPages.map((src, index) => (
                <figure key={index} className="result-page">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="result-page-img"
                    src={src}
                    alt={`${filename} page ${index + 1}`}
                  />
                  <figcaption className="result-page-num">Page {index + 1}</figcaption>
                </figure>
              ))}
            </div>
          ) : previewError ? (
            <iframe
              className="result-frame"
              src={`${url}#toolbar=0&navpanes=0&view=FitH`}
              title={filename}
            />
          ) : (
            <div className="result-fileart">
              <span className="result-filebadge">PDF</span>
              <strong>{filename}</strong>
              <span>Preparing preview…</span>
            </div>
          )
        ) : url && isImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="result-image" src={url} alt={filename} />
        ) : (
          <div className="result-fileart">
            <span className="result-filebadge">{isZip ? 'ZIP' : 'FILE'}</span>
            <strong>{filename}</strong>
            <span>Ready to download</span>
          </div>
        )}
      </div>

      <div className="result-panel">
        <div className="result-done-head">
          <span className="ok-icon">
            <Icon name="check" size={16} strokeWidth={3} />
          </span>
          <div>
            <div className="result-overline">Completed</div>
            <h2>Your file is ready</h2>
          </div>
        </div>

        <div className="result-filecard">
          <span className="result-fileicon" aria-hidden="true">
            <Icon name={isImage ? 'image' : 'check'} size={18} />
          </span>
          <div>
            <div className="r-name">{filename}</div>
            <div className="r-meta">
              {formatBytes(blob.size)}
              {detail ? ` · ${detail}` : ''}
            </div>
          </div>
        </div>

        <div className="r-actions">
          <button type="button" className="btn btn-primary" onClick={() => download(blob, filename)}>
            <Icon name="upload" size={16} className="result-dl-icon" />
            Download
          </button>
          <button type="button" className="btn btn-outline" onClick={onReset}>
            {resetLabel}
          </button>
        </div>

        <p className="result-safe">
          <Icon name="lock" size={13} /> {note ?? 'Created on your device. Nothing was uploaded.'}
        </p>
      </div>

      <div className="result-suggest">
        <h3>
          <span className="rs-title">More free tools</span>
          <span className="rs-sub">One tap, no upload, no sign-up</span>
        </h3>
        <ul>
          {toolLinks.map((tool, index) => (
            <li key={tool.slug} style={{ animationDelay: `${index * 80}ms` }}>
              <Link href={`/tools/${tool.slug}`}>
                <span className="rs-icon" aria-hidden="true">
                  <Icon name={suggestIcons[tool.slug] ?? 'arrow'} size={16} />
                </span>
                <span className="rs-text">
                  <strong>{tool.name}</strong>
                  <span>{tool.short}</span>
                </span>
                <span className="rs-try">
                  Try it
                  <Icon name="arrow" size={13} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Notice({ children, tone = 'error' }: { children: ReactNode; tone?: 'error' | 'info' }) {
  return <div className={`notice${tone === 'info' ? ' info' : ''}`}>{children}</div>;
}

export function Field({
  label,
  children,
  wide = false,
}: {
  label: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="field" style={wide ? { gridColumn: '1 / -1' } : undefined}>
      <label>{label}</label>
      {children}
    </div>
  );
}

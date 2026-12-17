'use client';

import { useEffect, useId, useRef, useState, type DragEvent, type ReactNode } from 'react';
import Link from 'next/link';
import Icon from './Icon';
import { download, formatBytes } from '@/lib/pdf';
import { toolLinks } from '@/lib/toolLinks';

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
}: {
  blob: Blob;
  filename: string;
  detail?: string;
  onReset: () => void;
  resetLabel?: string;
}) {
  const [url, setUrl] = useState('');
  const isPdf = blob.type.includes('pdf');
  const isImage = blob.type.startsWith('image/');
  const isZip = blob.type.includes('zip');

  useEffect(() => {
    const next = URL.createObjectURL(blob);
    setUrl(next);
    return () => URL.revokeObjectURL(next);
  }, [blob]);

  return (
    <div className="result result-done">
      <div className="result-preview" aria-hidden={!url}>
        {url && isPdf ? (
          <iframe className="result-frame" src={`${url}#toolbar=0&navpanes=0&view=FitH`} title={filename} />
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
          <Icon name="lock" size={13} /> Created on your device. Nothing was uploaded.
        </p>
      </div>

      <div className="result-suggest">
        <h3>More free tools</h3>
        <ul>
          {toolLinks.map((tool) => (
            <li key={tool.slug}>
              <Link href={`/tools/${tool.slug}`}>
                <strong>{tool.name}</strong>
                <span>{tool.short}</span>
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

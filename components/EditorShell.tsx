'use client';

import type { ReactNode } from 'react';

export default function EditorShell({
  open,
  title,
  status,
  onBack,
  children,
}: {
  open: boolean;
  title: string;
  status?: string;
  onBack: () => void;
  children: ReactNode;
}) {
  if (!open) return <>{children}</>;

  return (
    <div className="editor-overlay" role="dialog" aria-modal="true" aria-label={`${title} editor`}>
      <div className="editor-topbar">
        <button type="button" className="editor-back" onClick={onBack} aria-label="Back to file selection">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 6l-6 6 6 6" />
          </svg>
          Back
        </button>
        <span className="editor-title">{title}</span>
        {status ? <span className="editor-count">{status}</span> : null}
      </div>
      <div className="editor-scroll">
        <div className="editor-tool">{children}</div>
      </div>
    </div>
  );
}

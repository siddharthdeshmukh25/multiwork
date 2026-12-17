'use client';

import { useState } from 'react';
import PdfPicker from '@/components/PdfPicker';
import { Notice, ProcessingModal, ResultPanel } from '@/components/ToolKit';
import { baseName } from '@/lib/pdf';
import { escapeHtml, extractPdfLines } from '@/lib/office';
import EditorShell from '@/components/EditorShell';

const STEPS = ['Opening the PDF', 'Reading the text', 'Building the Word file', 'Saving the document'];

export default function PdfToWord() {
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ blob: Blob; name: string; detail: string } | null>(null);

  async function convert() {
    if (!file || busy) return;
    setBusy(true);
    setError('');
    setResult(null);
    setProgress(6);
    try {
      const pages = await extractPdfLines(file);
      if (!pages.some((page) => page.lines.length > 0)) {
        throw new Error('No selectable text was found. Scanned PDFs need OCR before converting.');
      }
      setProgress(55);
      const title = escapeHtml(baseName(file.name));
      const body = pages
        .map((page, index) => {
          const paragraphs = page.lines
            .map((line) => `<p>${escapeHtml(line.text)}</p>`)
            .join('');
          const pageBreak = index < pages.length - 1 ? ' style="page-break-after: always"' : '';
          return `<div${pageBreak}>${paragraphs || '<p>&nbsp;</p>'}</div>`;
        })
        .join('');
      const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title}</title><style>body{font-family:Calibri,Arial,sans-serif;font-size:11pt;line-height:1.5;color:#111827;margin:24px}p{margin:0 0 8pt 0}</style></head><body>${body}</body></html>`;
      const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
      setProgress(100);
      setResult({
        blob,
        name: `${baseName(file.name)}.doc`,
        detail: `${pages.length} pages · editable`,
      });
    } catch (thrown) {
      setError(thrown instanceof Error ? thrown.message : 'The PDF could not be converted.');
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
    <EditorShell
      open={Boolean(file)}
      title="PDF to Word"
      status={file?.name}
      onBack={reset}
    >
      <div className="workspace-body">
        {result ? (
          <ResultPanel
            blob={result.blob}
            filename={result.name}
            detail={result.detail}
            onReset={reset}
            resetLabel="Convert another"
          />
        ) : (
          <>
            <PdfPicker file={file} onFile={(picked) => { setFile(picked); setError(''); setResult(null); }} onClear={() => setFile(null)} />
            {error && <Notice>{error}</Notice>}
          </>
        )}
      </div>

      <div className="workspace-foot">
        <span className="hint">
          {file ? 'Text is extracted page by page and opens in Word or Google Docs.' : 'Scanned PDFs without text need OCR.'}
        </span>
        <div className="actions">
          {file && !result && (
            <button type="button" className="btn btn-ghost" onClick={reset} disabled={busy}>
              Clear
            </button>
          )}
          {!result && (
            <button type="button" className="btn btn-primary" onClick={convert} disabled={!file || busy}>
              {busy ? 'Converting…' : 'Convert to Word'}
            </button>
          )}
        </div>
      </div>

      <ProcessingModal
        open={busy}
        title="Converting PDF to Word"
        subtitle={file?.name}
        percent={progress}
        steps={STEPS}
      />
    </EditorShell>
  );
}

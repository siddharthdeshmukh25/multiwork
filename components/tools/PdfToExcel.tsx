'use client';

import { useState } from 'react';
import PdfPicker from '@/components/PdfPicker';
import { Notice, ProcessingModal, ResultPanel } from '@/components/ToolKit';
import { baseName } from '@/lib/pdf';
import { escapeHtml, extractPdfLines } from '@/lib/office';
import EditorShell from '@/components/EditorShell';

const STEPS = ['Opening the PDF', 'Finding rows and columns', 'Building the workbook', 'Saving the spreadsheet'];

export default function PdfToExcel() {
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
      const filled = pages.filter((page) => page.lines.length > 0);
      if (filled.length === 0) {
        throw new Error('No selectable text was found. Scanned PDFs need OCR before converting.');
      }
      setProgress(55);
      const tables = filled
        .map((page) => {
          const rows = page.lines
            .map((line) => `<tr>${line.cells.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
            .join('');
          return `<table>${rows}</table>`;
        })
        .join('');
      const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="utf-8"><style>td{vertical-align:top}</style></head><body>${tables}</body></html>`;
      const blob = new Blob(['\ufeff', html], { type: 'application/vnd.ms-excel' });
      setProgress(100);
      setResult({
        blob,
        name: `${baseName(file.name)}.xls`,
        detail: `${filled.length} pages · editable`,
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
      title="PDF to Excel"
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
          {file ? 'Each PDF page becomes a table of rows and columns in Excel.' : 'Scanned PDFs without text need OCR.'}
        </span>
        <div className="actions">
          {file && !result && (
            <button type="button" className="btn btn-ghost" onClick={reset} disabled={busy}>
              Clear
            </button>
          )}
          {!result && (
            <button type="button" className="btn btn-primary" onClick={convert} disabled={!file || busy}>
              {busy ? 'Converting…' : 'Convert to Excel'}
            </button>
          )}
        </div>
      </div>

      <ProcessingModal
        open={busy}
        title="Converting PDF to Excel"
        subtitle={file?.name}
        percent={progress}
        steps={STEPS}
      />
    </EditorShell>
  );
}

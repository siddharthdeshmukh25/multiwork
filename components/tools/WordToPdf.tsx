'use client';

import { useState } from 'react';
import { Dropzone, Notice, ProcessingModal, ResultPanel } from '@/components/ToolKit';
import { baseName, formatBytes } from '@/lib/pdf';
import { readDocx, wrapText } from '@/lib/office';
import EditorShell from '@/components/EditorShell';

const STEPS = ['Reading the Word file', 'Extracting paragraphs', 'Laying out the pages', 'Saving the PDF'];

export default function WordToPdf() {
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ blob: Blob; name: string; detail: string } | null>(null);

  function addFiles(files: File[]) {
    const doc = files.find(
      (item) =>
        item.name.toLowerCase().endsWith('.docx') ||
        item.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    );
    if (!doc) {
      setError('Please choose a .docx Word file. Save older .doc files as .docx first.');
      return;
    }
    setError('');
    setResult(null);
    setFile(doc);
  }

  async function convert() {
    if (!file || busy) return;
    setBusy(true);
    setError('');
    setResult(null);
    setProgress(6);
    try {
      const { paragraphs } = await readDocx(file);
      if (!paragraphs.some((paragraph) => paragraph.text.trim())) {
        throw new Error('No text was found in this Word file.');
      }
      setProgress(30);
      const { PDFDocument, StandardFonts, rgb } = await import('pdf-lib');
      const target = await PDFDocument.create();
      const font = await target.embedFont(StandardFonts.Helvetica);
      const bold = await target.embedFont(StandardFonts.HelveticaBold);
      const PAGE_W = 595.28;
      const PAGE_H = 841.89;
      const margin = 56;
      const maxWidth = PAGE_W - margin * 2;

      let page = target.addPage([PAGE_W, PAGE_H]);
      let y = PAGE_H - margin;

      for (let index = 0; index < paragraphs.length; index += 1) {
        const paragraph = paragraphs[index];
        const text = paragraph.text.replace(/\s+/g, ' ').trim();
        if (!text) {
          y -= 8;
          continue;
        }
        const size = paragraph.heading ? 15 : 11;
        const activeFont = paragraph.heading ? bold : font;
        const lineHeight = size * 1.45;
        const lines = wrapText(text, activeFont, size, maxWidth);
        for (const line of lines) {
          if (y - lineHeight < margin) {
            page = target.addPage([PAGE_W, PAGE_H]);
            y = PAGE_H - margin;
          }
          page.drawText(line, {
            x: margin,
            y: y - lineHeight,
            size,
            font: activeFont,
            color: rgb(0.07, 0.09, 0.15),
          });
          y -= lineHeight;
        }
        y -= paragraph.heading ? 8 : 4;
        setProgress(30 + Math.round(((index + 1) / paragraphs.length) * 55));
      }

      setProgress(92);
      const bytes = await target.save();
      setProgress(100);
      setResult({
        blob: new Blob([new Uint8Array(bytes)], { type: 'application/pdf' }),
        name: `${baseName(file.name)}.pdf`,
        detail: `${target.getPageCount()} pages`,
      });
    } catch (thrown) {
      setError(thrown instanceof Error ? thrown.message : 'The Word file could not be converted.');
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
      title="Word to PDF"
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
            {!file ? (
              <Dropzone
                accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                multiple={false}
                onFiles={addFiles}
                title="Select a Word .docx file or drop it here"
                hint="DOCX only · older .doc files should be saved as .docx"
              />
            ) : (
              <ul className="file-list">
                <li className="file-row">
                  <span className="thumb" style={{ display: 'grid', placeItems: 'center', color: '#2563eb' }}>
                    W
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div className="file-name">{file.name}</div>
                    <div className="file-meta">{formatBytes(file.size)}</div>
                  </div>
                  <div className="row-actions">
                    <button type="button" className="icon-btn danger" aria-label="Remove file" onClick={() => setFile(null)}>
                      ×
                    </button>
                  </div>
                </li>
              </ul>
            )}
            {error && <Notice>{error}</Notice>}
          </>
        )}
      </div>

      <div className="workspace-foot">
        <span className="hint">
          {file ? 'Headings, paragraphs and spacing are kept clean on A4 pages.' : 'Your document stays on your device.'}
        </span>
        <div className="actions">
          {file && !result && (
            <button type="button" className="btn btn-ghost" onClick={reset} disabled={busy}>
              Clear
            </button>
          )}
          {!result && (
            <button type="button" className="btn btn-primary" onClick={convert} disabled={!file || busy}>
              {busy ? 'Converting…' : 'Convert to PDF'}
            </button>
          )}
        </div>
      </div>

      <ProcessingModal
        open={busy}
        title="Converting Word to PDF"
        subtitle={file?.name}
        percent={progress}
        steps={STEPS}
      />
    </EditorShell>
  );
}

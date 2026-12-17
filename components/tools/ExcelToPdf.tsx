'use client';

import { useState } from 'react';
import { Dropzone, Notice, ProcessingModal, ResultPanel } from '@/components/ToolKit';
import { baseName, formatBytes } from '@/lib/pdf';
import { fitText, readXlsx } from '@/lib/office';
import EditorShell from '@/components/EditorShell';

const STEPS = ['Reading the spreadsheet', 'Collecting rows and columns', 'Drawing the tables', 'Saving the PDF'];

export default function ExcelToPdf() {
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ blob: Blob; name: string; detail: string } | null>(null);

  function addFiles(files: File[]) {
    const sheet = files.find(
      (item) =>
        item.name.toLowerCase().endsWith('.xlsx') ||
        item.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    );
    if (!sheet) {
      setError('Please choose an .xlsx Excel file. Save older .xls files as .xlsx first.');
      return;
    }
    setError('');
    setResult(null);
    setFile(sheet);
  }

  async function convert() {
    if (!file || busy) return;
    setBusy(true);
    setError('');
    setResult(null);
    setProgress(6);
    try {
      const { sheets } = await readXlsx(file);
      const filled = sheets
        .map((sheet) => ({
          name: sheet.name,
          rows: sheet.rows.filter((row) => row.some((cell) => cell.trim() !== '')),
        }))
        .filter((sheet) => sheet.rows.length > 0);
      if (filled.length === 0) throw new Error('No data was found in this spreadsheet.');

      const { PDFDocument, StandardFonts, rgb } = await import('pdf-lib');
      const target = await PDFDocument.create();
      const font = await target.embedFont(StandardFonts.Helvetica);
      const bold = await target.embedFont(StandardFonts.HelveticaBold);
      const PAGE_W = 841.89;
      const PAGE_H = 595.28;
      const margin = 30;

      for (let sheetIndex = 0; sheetIndex < filled.length; sheetIndex += 1) {
        const sheet = filled[sheetIndex];
        const columns = Math.max(...sheet.rows.map((row) => row.length), 1);
        const fontSize = columns > 10 ? 6 : columns > 7 ? 7 : 8.5;
        const rowHeight = fontSize + 7;
        const colWidth = (PAGE_W - margin * 2) / columns;
        const headerRow = sheet.rows[0];

        let page = target.addPage([PAGE_W, PAGE_H]);
        let y = PAGE_H - margin;

        const drawHeader = () => {
          page.drawText(fitText(sheet.name, bold, 11, PAGE_W - margin * 2), {
            x: margin,
            y: y - 12,
            size: 11,
            font: bold,
            color: rgb(0.07, 0.09, 0.15),
          });
          y -= 22;
          page.drawRectangle({
            x: margin,
            y: y - rowHeight,
            width: PAGE_W - margin * 2,
            height: rowHeight,
            color: rgb(0.93, 0.95, 0.98),
          });
          headerRow.forEach((cell, column) => {
            const x = margin + column * colWidth;
            page.drawText(fitText(cell, bold, fontSize, colWidth - 6), {
              x: x + 3,
              y: y - rowHeight + 5,
              size: fontSize,
              font: bold,
              color: rgb(0.07, 0.09, 0.15),
            });
          });
          y -= rowHeight;
        };
        drawHeader();

        for (let rowIndex = 1; rowIndex < sheet.rows.length; rowIndex += 1) {
          if (y - rowHeight < margin) {
            page = target.addPage([PAGE_W, PAGE_H]);
            y = PAGE_H - margin;
            drawHeader();
          }
          const row = sheet.rows[rowIndex];
          for (let column = 0; column < columns; column += 1) {
            const x = margin + column * colWidth;
            page.drawRectangle({
              x,
              y: y - rowHeight,
              width: colWidth,
              height: rowHeight,
              borderColor: rgb(0.85, 0.87, 0.9),
              borderWidth: 0.5,
            });
            page.drawText(fitText(row[column] ?? '', font, fontSize, colWidth - 6), {
              x: x + 3,
              y: y - rowHeight + 5,
              size: fontSize,
              font,
              color: rgb(0.12, 0.14, 0.2),
            });
          }
          y -= rowHeight;
          setProgress(15 + Math.round(((rowIndex + 1) / Math.max(1, sheet.rows.length)) * 70));
        }
      }

      setProgress(94);
      const bytes = await target.save();
      setProgress(100);
      setResult({
        blob: new Blob([new Uint8Array(bytes)], { type: 'application/pdf' }),
        name: `${baseName(file.name)}.pdf`,
        detail: `${filled.length} sheet${filled.length === 1 ? '' : 's'} · ${target.getPageCount()} pages`,
      });
    } catch (thrown) {
      setError(thrown instanceof Error ? thrown.message : 'The spreadsheet could not be converted.');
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
      title="Excel to PDF"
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
                accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                multiple={false}
                onFiles={addFiles}
                title="Select an Excel .xlsx file or drop it here"
                hint="XLSX only · older .xls files should be saved as .xlsx"
              />
            ) : (
              <ul className="file-list">
                <li className="file-row">
                  <span className="thumb" style={{ display: 'grid', placeItems: 'center', color: '#15803d' }}>
                    X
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
          {file ? 'Every sheet becomes a clean landscape table with repeating headers.' : 'Your spreadsheet stays on your device.'}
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
        title="Converting Excel to PDF"
        subtitle={file?.name}
        percent={progress}
        steps={STEPS}
      />
    </EditorShell>
  );
}

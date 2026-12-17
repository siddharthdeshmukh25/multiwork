// Helpers for the Word, Excel and PDF conversion tools.
// Everything runs in the browser: fflate unzips Office files, pdfjs reads PDF text.

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

type MeasureFont = { widthOfTextAtSize: (text: string, size: number) => number };

export function wrapText(text: string, font: MeasureFont, size: number, maxWidth: number) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, size) <= maxWidth || !line) {
      line = candidate;
    } else {
      lines.push(line);
      line = word;
    }
    // Break very long single words so they do not run off the page.
    while (font.widthOfTextAtSize(line, size) > maxWidth && line.length > 1) {
      let cut = line.length - 1;
      while (cut > 1 && font.widthOfTextAtSize(line.slice(0, cut), size) > maxWidth) cut -= 1;
      lines.push(line.slice(0, cut));
      line = line.slice(cut);
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function fitText(text: string, font: MeasureFont, size: number, maxWidth: number) {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (font.widthOfTextAtSize(clean, size) <= maxWidth) return clean;
  let value = clean;
  while (value.length > 1 && font.widthOfTextAtSize(`${value}…`, size) > maxWidth) {
    value = value.slice(0, -1);
  }
  return `${value}…`;
}

function allElements(root: Document | Element, localName: string): Element[] {
  return Array.from(root.getElementsByTagName('*')).filter((node) => node.localName === localName);
}

function innerText(root: Element, localName: string) {
  return allElements(root, localName)
    .map((node) => node.textContent || '')
    .join('');
}

export async function readDocx(file: File) {
  const { unzipSync, strFromU8 } = await import('fflate');
  const zip = unzipSync(new Uint8Array(await file.arrayBuffer()));
  const entry = zip['word/document.xml'];
  if (!entry) throw new Error('This file is not a DOCX document. Save older .doc files as .docx first.');
  const xml = strFromU8(entry);
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  const paragraphs = allElements(doc, 'p').map((paragraph) => {
    const texts = allElements(paragraph, 't').map((node) => node.textContent || '');
    const styleNode = allElements(paragraph, 'pStyle')[0];
    const style = styleNode ? styleNode.getAttribute('w:val') || '' : '';
    return {
      text: texts.join(''),
      heading: /heading|title/i.test(style),
    };
  });
  return { paragraphs };
}

function columnIndex(letters: string) {
  let value = 0;
  for (const character of letters.toUpperCase()) {
    value = value * 26 + (character.charCodeAt(0) - 64);
  }
  return Math.max(0, value - 1);
}

export type SheetData = { name: string; rows: string[][] };

export async function readXlsx(file: File): Promise<{ sheets: SheetData[] }> {
  const { unzipSync, strFromU8 } = await import('fflate');
  const zip = unzipSync(new Uint8Array(await file.arrayBuffer()));
  const parse = (path: string) => {
    const entry = zip[path];
    if (!entry) return null;
    return new DOMParser().parseFromString(strFromU8(entry), 'application/xml');
  };

  const sharedXml = parse('xl/sharedStrings.xml');
  const shared: string[] = [];
  if (sharedXml) {
    for (const item of allElements(sharedXml, 'si')) shared.push(innerText(item, 't'));
  }

  const workbook = parse('xl/workbook.xml');
  if (!workbook) {
    throw new Error('This file is not an XLSX spreadsheet. Save older .xls files as .xlsx first.');
  }
  const rels = parse('xl/_rels/workbook.xml.rels');
  const relMap = new Map<string, string>();
  if (rels) {
    for (const rel of allElements(rels, 'Relationship')) {
      const id = rel.getAttribute('Id');
      const target = rel.getAttribute('Target');
      if (id && target) relMap.set(id, target);
    }
  }

  const sheetNodes = allElements(workbook, 'sheet');
  const sheets: SheetData[] = [];
  for (let index = 0; index < sheetNodes.length; index += 1) {
    const node = sheetNodes[index];
    const name = node.getAttribute('name') || `Sheet ${index + 1}`;
    const relationId =
      node.getAttribute('r:id') ||
      node.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id');
    let target = relationId ? relMap.get(relationId) : undefined;
    if (!target) target = `worksheets/sheet${index + 1}.xml`;
    const path = target.startsWith('/')
      ? target.slice(1)
      : `xl/${target.replace(/^\.\//, '')}`;
    const sheetXml = parse(path) || parse(`xl/worksheets/sheet${index + 1}.xml`);
    if (!sheetXml) continue;

    const cells: { row: number; col: number; value: string }[] = [];
    let maxCol = 0;
    for (const cell of allElements(sheetXml, 'c')) {
      const ref = cell.getAttribute('r') || 'A1';
      const type = cell.getAttribute('t') || '';
      const match = ref.match(/^([A-Z]+)(\d+)$/i);
      if (!match) continue;
      const row = Number(match[2]) - 1;
      const col = columnIndex(match[1]);
      const valueNode = allElements(cell, 'v')[0];
      let value = valueNode ? valueNode.textContent || '' : '';
      if (type === 's') value = shared[Number(value)] ?? '';
      else if (type === 'inlineStr') value = innerText(cell, 't');
      else if (type === 'b') value = value === '1' ? 'TRUE' : 'FALSE';
      if (!value) continue;
      maxCol = Math.max(maxCol, col + 1);
      cells.push({ row, col, value });
    }

    const grid: string[][] = [];
    for (const cell of cells) {
      grid[cell.row] = grid[cell.row] || [];
      grid[cell.row][cell.col] = cell.value;
    }
    const maxRow = grid.length ? Math.max(...grid.map((row, r) => (row ? r : -1))) + 1 : 0;
    const rows: string[][] = [];
    for (let r = 0; r < maxRow; r += 1) {
      const source = grid[r] || [];
      const row: string[] = [];
      for (let c = 0; c < maxCol; c += 1) row.push(source[c] ?? '');
      rows.push(row);
    }
    sheets.push({ name, rows });
  }
  return { sheets };
}

export type PdfLine = { cells: string[]; text: string };
export type PdfTextPage = { width: number; height: number; lines: PdfLine[] };

export async function extractPdfLines(file: File): Promise<PdfTextPage[]> {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
  const data = new Uint8Array(await file.arrayBuffer());
  const pdf = await pdfjs.getDocument({ data }).promise;
  const pages: PdfTextPage[] = [];

  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const viewport = page.getViewport({ scale: 1 });
    const content = await page.getTextContent();
    const rows = new Map<number, { x: number; width: number; text: string }[]>();

    for (const item of content.items) {
      if (!('str' in item) || !item.str.trim()) continue;
      const transform = item.transform as number[];
      const y = Math.round(transform[5] / 3) * 3;
      const x = transform[4];
      const width = 'width' in item && typeof item.width === 'number' ? item.width : item.str.length * 5;
      const list = rows.get(y) || [];
      list.push({ x, width, text: item.str });
      rows.set(y, list);
    }

    const sortedY = Array.from(rows.keys()).sort((a, b) => b - a);
    const lines: PdfLine[] = [];
    for (const y of sortedY) {
      const items = rows.get(y)!.sort((a, b) => a.x - b.x);
      const cells: string[] = [];
      let current = '';
      let lastEnd = -Infinity;
      for (const item of items) {
        if (current && item.x - lastEnd > 14) {
          cells.push(current.trim());
          current = '';
        }
        current += `${current && !current.endsWith(' ') ? ' ' : ''}${item.text}`;
        lastEnd = item.x + item.width;
      }
      if (current.trim()) cells.push(current.trim());
      const text = cells.join(' ').replace(/\s+/g, ' ').trim();
      if (text) lines.push({ cells, text });
    }
    pages.push({ width: viewport.width, height: viewport.height, lines });
  }

  await pdf.destroy();
  return pages;
}

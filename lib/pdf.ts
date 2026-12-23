'use client';

import type { PDFDocument } from 'pdf-lib';

export function download(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 10000);
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function baseName(name: string): string {
  return name.replace(/\.[^.]+$/, '').trim() || 'document';
}

export async function loadPdf(file: File): Promise<PDFDocument> {
  const bytes = await file.arrayBuffer();
  try {
    const { PDFDocument } = await import('pdf-lib');
    return await PDFDocument.load(bytes, { ignoreEncryption: true, updateMetadata: false });
  } catch {
    throw new Error(
      `“${file.name}” could not be opened. It may be damaged or protected with a password.`,
    );
  }
}

export function parsePages(input: string, total: number): { pages: number[]; error?: string } {
  const text = input.trim();
  if (!text) return { pages: [], error: 'Enter the pages you want, for example 1-3, 5.' };

  const pages: number[] = [];
  const seen = new Set<number>();

  for (const rawPart of text.split(',')) {
    const part = rawPart.trim();
    if (!part) continue;

    const range = part.match(/^(\d+)\s*[-–]\s*(\d+)$/);
    if (range) {
      let from = Number(range[1]);
      let to = Number(range[2]);
      if (from > to) [from, to] = [to, from];
      if (from < 1 || to > total) {
        return { pages: [], error: `Pages must be between 1 and ${total}.` };
      }
      for (let page = from; page <= to; page += 1) {
        if (!seen.has(page)) {
          seen.add(page);
          pages.push(page);
        }
      }
      continue;
    }

    if (!/^\d+$/.test(part)) {
      return { pages: [], error: `“${part}” is not a page number. Use 1-3, 5, 8.` };
    }

    const page = Number(part);
    if (page < 1 || page > total) {
      return { pages: [], error: `Page ${page} does not exist — this file has ${total} pages.` };
    }
    if (!seen.has(page)) {
      seen.add(page);
      pages.push(page);
    }
  }

  if (pages.length === 0) return { pages: [], error: 'Enter at least one page.' };
  return { pages };
}

export function shuffleToOrder<T>(items: T[], order: number[]): T[] {
  return order.map((index) => items[index]).filter(Boolean);
}

export function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(`“${file.name}” is not an image this browser can read.`));
    };
    image.src = url;
  });
}

export type RenderedImage = { blob: Blob; width: number; height: number };

/**
 * Draws an image to a canvas (normalising WebP, applying rotation and the
 * print-resolution cap) and returns a JPEG blob that pdf-lib can embed.
 */
export async function renderImage(
  file: File,
  options: {
    rotation?: number;
    maxSide?: number;
    quality?: number;
    flipH?: boolean;
    flipV?: boolean;
    zoom?: number;
    offsetX?: number;
    offsetY?: number;
    brightness?: number;
    contrast?: number;
    saturation?: number;
    cropTop?: number;
    cropRight?: number;
    cropBottom?: number;
    cropLeft?: number;
  } = {},
): Promise<RenderedImage> {
  const {
    rotation = 0,
    maxSide = 2400,
    quality = 0.9,
    flipH = false,
    flipV = false,
    zoom = 1,
    offsetX = 0,
    offsetY = 0,
    brightness = 100,
    contrast = 100,
    saturation = 100,
    cropTop = 0,
    cropRight = 0,
    cropBottom = 0,
    cropLeft = 0,
  } = options;
  const image = await loadImage(file);
  const naturalWidth = image.naturalWidth || image.width;
  const naturalHeight = image.naturalHeight || image.height;
  if (!naturalWidth || !naturalHeight) throw new Error(`“${file.name}” appears to be empty.`);

  const safeCrop = (value: number) => Math.max(0, Math.min(45, value));
  const cropL = safeCrop(cropLeft);
  const cropR = safeCrop(cropRight);
  const cropT = safeCrop(cropTop);
  const cropB = safeCrop(cropBottom);
  const sourceX = (naturalWidth * cropL) / 100;
  const sourceY = (naturalHeight * cropT) / 100;
  const sourceWidth = Math.max(1, naturalWidth * (1 - (cropL + cropR) / 100));
  const sourceHeight = Math.max(1, naturalHeight * (1 - (cropT + cropB) / 100));

  const scale = Math.min(1, maxSide / Math.max(sourceWidth, sourceHeight));
  const drawWidth = Math.max(1, Math.round(sourceWidth * scale));
  const drawHeight = Math.max(1, Math.round(sourceHeight * scale));
  const swapped = Math.abs(rotation % 180) === 90;

  const canvas = document.createElement('canvas');
  canvas.width = swapped ? drawHeight : drawWidth;
  canvas.height = swapped ? drawWidth : drawHeight;

  const context = canvas.getContext('2d');
  if (!context) throw new Error('This browser could not prepare the page.');

  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.translate(canvas.width / 2, canvas.height / 2);
  context.rotate((rotation * Math.PI) / 180);
  if (flipH || flipV) context.scale(flipH ? -1 : 1, flipV ? -1 : 1);
  context.imageSmoothingQuality = 'high';
  const safeZoom = Math.min(2.5, Math.max(1, zoom));
  const zoomedWidth = drawWidth * safeZoom;
  const zoomedHeight = drawHeight * safeZoom;
  const shiftX = (Math.max(-45, Math.min(45, offsetX)) / 100) * zoomedWidth;
  const shiftY = (Math.max(-45, Math.min(45, offsetY)) / 100) * zoomedHeight;
  const filter = `brightness(${Math.max(20, Math.min(200, brightness))}%) contrast(${Math.max(20, Math.min(200, contrast))}%) saturate(${Math.max(0, Math.min(250, saturation))}%)`;
  context.filter = filter;
  context.drawImage(
    image,
    sourceX,
    sourceY,
    sourceWidth,
    sourceHeight,
    -zoomedWidth / 2 + shiftX,
    -zoomedHeight / 2 + shiftY,
    zoomedWidth,
    zoomedHeight,
  );
  context.filter = 'none';

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (result) => (result ? resolve(result) : reject(new Error('The image could not be exported.'))),
      'image/jpeg',
      quality,
    );
  });

  return { blob, width: canvas.width, height: canvas.height };
}

export const PAGE_SIZES = {
  a4: { label: 'A4 (210 × 297 mm)', width: 595.28, height: 841.89 },
  letter: { label: 'US Letter (8.5 × 11 in)', width: 612, height: 792 },
  legal: { label: 'US Legal (8.5 × 14 in)', width: 612, height: 1008 },
} as const;

export type PageSizeKey = keyof typeof PAGE_SIZES;

export function nextFrame(): Promise<void> {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()));
}

// pdf.js pauses page rendering that uses requestAnimationFrame while a tab is
// in the background. Swap in a timer-based frame during a render so previews
// finish even if the visitor switches tabs.
let framePatchDepth = 0;
let originalRaf: typeof window.requestAnimationFrame | null = null;

export async function withInstantFrames<T>(task: () => Promise<T>): Promise<T> {
  if (typeof window === 'undefined') return task();
  if (framePatchDepth === 0) {
    originalRaf = window.requestAnimationFrame;
    window.requestAnimationFrame = ((callback: FrameRequestCallback) =>
      window.setTimeout(() => callback(performance.now()), 0)) as typeof window.requestAnimationFrame;
  }
  framePatchDepth += 1;
  try {
    return await task();
  } finally {
    framePatchDepth -= 1;
    if (framePatchDepth === 0 && originalRaf) {
      window.requestAnimationFrame = originalRaf;
      originalRaf = null;
    }
  }
}

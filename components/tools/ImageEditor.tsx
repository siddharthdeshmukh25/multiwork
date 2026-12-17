'use client';

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';

export type ImageEditValues = {
  rotation: number;
  flipH: boolean;
  flipV: boolean;
  zoom: number;
  offsetX: number;
  offsetY: number;
  brightness: number;
  contrast: number;
  saturation: number;
  cropTop: number;
  cropRight: number;
  cropBottom: number;
  cropLeft: number;
};

export const DEFAULT_IMAGE_EDITS: ImageEditValues = {
  rotation: 0,
  flipH: false,
  flipV: false,
  zoom: 1,
  offsetX: 0,
  offsetY: 0,
  brightness: 100,
  contrast: 100,
  saturation: 100,
  cropTop: 0,
  cropRight: 0,
  cropBottom: 0,
  cropLeft: 0,
};

const PRESETS: { label: string; patch: Partial<ImageEditValues> }[] = [
  { label: 'Original', patch: { brightness: 100, contrast: 100, saturation: 100 } },
  { label: 'Enhance', patch: { brightness: 106, contrast: 114, saturation: 118 } },
  { label: 'Bright', patch: { brightness: 115, contrast: 108, saturation: 110 } },
  { label: 'Mono', patch: { brightness: 102, contrast: 115, saturation: 0 } },
  { label: 'Vivid', patch: { brightness: 105, contrast: 112, saturation: 155 } },
];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export default function ImageEditor({
  name,
  url,
  values,
  onChange,
  onReset,
  onClose,
}: {
  name: string;
  url: string;
  values: ImageEditValues;
  onChange: (patch: Partial<ImageEditValues>) => void;
  onReset: () => void;
  onClose: () => void;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<{
    x: number;
    y: number;
    ox: number;
    oy: number;
    w: number;
    h: number;
  } | null>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragState.current = {
      x: event.clientX,
      y: event.clientY,
      ox: values.offsetX,
      oy: values.offsetY,
      w: rect.width,
      h: rect.height,
    };
    setDragging(true);
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const state = dragState.current;
    if (!state) return;
    const nextX = clamp(state.ox + ((event.clientX - state.x) / state.w) * 100, -40, 40);
    const nextY = clamp(state.oy + ((event.clientY - state.y) / state.h) * 100, -40, 40);
    onChange({ offsetX: Math.round(nextX), offsetY: Math.round(nextY) });
  }

  function endDrag(event: ReactPointerEvent<HTMLDivElement>) {
    if (!dragState.current) return;
    dragState.current = null;
    setDragging(false);
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // pointer capture was already released
    }
  }

  const transform = `translate(${values.offsetX}%, ${values.offsetY}%) rotate(${values.rotation}deg) scale(${values.zoom}) scale(${values.flipH ? -1 : 1}, ${values.flipV ? -1 : 1})`;
  const filter = `brightness(${values.brightness}%) contrast(${values.contrast}%) saturate(${values.saturation}%)`;
  const clip = `inset(${values.cropTop}% ${values.cropRight}% ${values.cropBottom}% ${values.cropLeft}%)`;
  const hasCrop =
    values.cropTop > 0 || values.cropRight > 0 || values.cropBottom > 0 || values.cropLeft > 0;

  return (
    <div
      className="ie-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ie-title"
      onClick={onClose}
    >
      <div className="ie-sheet" onClick={(event) => event.stopPropagation()}>
        <div className="ie-head">
          <div className="ie-head-text">
            <span className="ie-title" id="ie-title">
              Edit image
            </span>
            <span className="ie-file">{name}</span>
          </div>
          <button type="button" className="ie-close" onClick={onClose} aria-label="Close image editor">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <div className="ie-body">
          <div className="ie-preview-wrap">
            <div
              ref={frameRef}
              className={`ie-preview${dragging ? ' is-dragging' : ''}`}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt={name} draggable={false} style={{ transform, filter, clipPath: clip }} />
            </div>
            <p className="ie-hint">Drag the photo to move it, or use the zoom slider.</p>
          </div>

          <div className="ie-controls">
            <div className="ie-section">
              <span className="ie-section-title">Transform</span>
              <div className="ie-tools">
                <button
                  type="button"
                  className="ie-tool"
                  onClick={() => onChange({ rotation: (values.rotation + 270) % 360 })}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 12a9 9 0 1 0 3-6.7" />
                    <path d="M3 4v5h5" />
                  </svg>
                  Rotate left
                </button>
                <button
                  type="button"
                  className="ie-tool"
                  onClick={() => onChange({ rotation: (values.rotation + 90) % 360 })}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 12a9 9 0 1 1-3-6.7" />
                    <path d="M21 4v5h-5" />
                  </svg>
                  Rotate right
                </button>
                <button
                  type="button"
                  className={`ie-tool${values.flipH ? ' is-on' : ''}`}
                  aria-pressed={values.flipH}
                  onClick={() => onChange({ flipH: !values.flipH })}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3v18" strokeDasharray="2 3" />
                    <path d="M8 7 4 12l4 5V7ZM16 7l4 5-4 5V7Z" />
                  </svg>
                  Flip horizontal
                </button>
                <button
                  type="button"
                  className={`ie-tool${values.flipV ? ' is-on' : ''}`}
                  aria-pressed={values.flipV}
                  onClick={() => onChange({ flipV: !values.flipV })}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 12h18" strokeDasharray="2 3" />
                    <path d="M7 8 12 4l5 4H7ZM7 16l5 4 5-4H7Z" />
                  </svg>
                  Flip vertical
                </button>
              </div>

              <div className="ie-slider-row">
                <label className="ie-row" htmlFor="ie-zoom">
                  <span>Zoom</span>
                  <b>{Math.round(values.zoom * 100)}%</b>
                </label>
                <input
                  id="ie-zoom"
                  className="ie-slider"
                  type="range"
                  min="100"
                  max="200"
                  step="5"
                  value={Math.round(values.zoom * 100)}
                  onChange={(event) => onChange({ zoom: Number(event.target.value) / 100 })}
                />
              </div>

              {(values.offsetX !== 0 || values.offsetY !== 0) && (
                <button
                  type="button"
                  className="ie-center"
                  onClick={() => onChange({ offsetX: 0, offsetY: 0 })}
                >
                  Center photo
                </button>
              )}
            </div>

            <div className="ie-section">
              <span className="ie-section-title">Crop</span>

              {([
                { key: 'cropLeft', label: 'Crop left' },
                { key: 'cropRight', label: 'Crop right' },
                { key: 'cropTop', label: 'Crop top' },
                { key: 'cropBottom', label: 'Crop bottom' },
              ] as const).map((item) => (
                <div className="ie-slider-row" key={item.key}>
                  <label className="ie-row" htmlFor={`ie-${item.key}`}>
                    <span>{item.label}</span>
                    <b>{values[item.key]}%</b>
                  </label>
                  <input
                    id={`ie-${item.key}`}
                    className="ie-slider"
                    type="range"
                    min="0"
                    max="40"
                    step="1"
                    value={values[item.key]}
                    onChange={(event) => onChange({ [item.key]: Number(event.target.value) })}
                  />
                </div>
              ))}

              {hasCrop && (
                <button
                  type="button"
                  className="ie-center"
                  onClick={() => onChange({ cropTop: 0, cropRight: 0, cropBottom: 0, cropLeft: 0 })}
                >
                  Reset crop
                </button>
              )}
            </div>

            <div className="ie-section">
              <span className="ie-section-title">Adjust &amp; enhance</span>

              <div className="ie-slider-row">
                <label className="ie-row" htmlFor="ie-brightness">
                  <span>Brightness</span>
                  <b>{values.brightness}%</b>
                </label>
                <input
                  id="ie-brightness"
                  className="ie-slider"
                  type="range"
                  min="50"
                  max="150"
                  step="1"
                  value={values.brightness}
                  onChange={(event) => onChange({ brightness: Number(event.target.value) })}
                />
              </div>

              <div className="ie-slider-row">
                <label className="ie-row" htmlFor="ie-contrast">
                  <span>Contrast</span>
                  <b>{values.contrast}%</b>
                </label>
                <input
                  id="ie-contrast"
                  className="ie-slider"
                  type="range"
                  min="50"
                  max="150"
                  step="1"
                  value={values.contrast}
                  onChange={(event) => onChange({ contrast: Number(event.target.value) })}
                />
              </div>

              <div className="ie-slider-row">
                <label className="ie-row" htmlFor="ie-saturation">
                  <span>Saturation</span>
                  <b>{values.saturation}%</b>
                </label>
                <input
                  id="ie-saturation"
                  className="ie-slider"
                  type="range"
                  min="0"
                  max="200"
                  step="1"
                  value={values.saturation}
                  onChange={(event) => onChange({ saturation: Number(event.target.value) })}
                />
              </div>

              <div className="ie-presets" role="group" aria-label="Filter presets">
                {PRESETS.map((preset) => {
                  const active =
                    values.brightness === preset.patch.brightness &&
                    values.contrast === preset.patch.contrast &&
                    values.saturation === preset.patch.saturation;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      className={`ie-chip${active ? ' is-active' : ''}`}
                      aria-pressed={active}
                      onClick={() => onChange(preset.patch)}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="ie-foot">
          <button type="button" className="ie-reset" onClick={onReset}>
            Reset
          </button>
          <button type="button" className="ie-done" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

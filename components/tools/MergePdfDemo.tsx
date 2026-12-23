'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';

/**
 * Looping animated demo for the Merge PDF page.
 * A fan of PDF sheets slides in, shuffles to show reordering, then joins into
 * one finished PDF card with a page strip and download button.
 */
type Phase = 'idle' | 'add' | 'drag' | 'merge' | 'ready';
type CursorPos = 'hidden' | 'drag' | 'click';

const CAPTIONS: Record<Phase, { title: string; sub: string }> = {
  idle: { title: 'Add your PDF files', sub: 'Pick two or more PDFs from your device.' },
  add: { title: 'Add your PDF files', sub: 'Pick two or more PDFs from your device.' },
  drag: {
    title: 'Drag to set the merge order',
    sub: 'The first file becomes the first pages of the PDF.',
  },
  merge: {
    title: 'Click Merge PDF',
    sub: 'Every page joins one single document.',
  },
  ready: { title: 'Your PDF is ready', sub: 'All pages are in one file. Download it now.' },
};

const CARDS = [
  { id: 0, name: 'invoice.pdf', accent: '#ef4444', pages: 3, lines: [78, 54, 84, 48] },
  { id: 1, name: 'report.pdf', accent: '#6366f1', pages: 2, lines: [86, 66, 52] },
  { id: 2, name: 'notes.pdf', accent: '#10b981', pages: 1, lines: [70, 84, 58, 46] },
];

export default function MergePdfDemo() {
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [order, setOrder] = useState<number[]>([0, 1, 2]);
  const [shown, setShown] = useState<boolean[]>([false, false, false]);
  const [phase, setPhase] = useState<Phase>('idle');
  const [pressing, setPressing] = useState(false);
  const [fading, setFading] = useState(false);
  const [cursor, setCursor] = useState<CursorPos>('hidden');

  useEffect(() => {
    const at = (ms: number, fn: () => void) => {
      timers.current.push(setTimeout(fn, ms));
    };

    const run = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];

      setPhase('idle');
      setOrder([0, 1, 2]);
      setShown([false, false, false]);
      setPressing(false);
      setFading(false);
      setCursor('hidden');

      at(60, () => setPhase('add'));
      [0, 1, 2].forEach((index) => {
        at(240 + index * 200, () =>
          setShown((previous) => previous.map((value, i) => (i === index ? true : value))),
        );
      });

      at(2000, () => {
        setPhase('drag');
        setCursor('drag');
      });
      at(2600, () => setOrder([1, 0, 2]));
      at(3500, () => {
        setPhase('merge');
        setCursor('click');
      });
      at(4500, () => setPressing(true));
      at(5900, () => {
        setPhase('ready');
        setCursor('hidden');
      });
      at(9600, () => setFading(true));
      at(10200, () => {
        setFading(false);
        run();
      });
    };

    run();

    return () => {
      timers.current.forEach(clearTimeout);
    };
  }, []);

  const caption = CAPTIONS[phase];
  const ready = phase === 'ready';
  const totalPages = CARDS.reduce((sum, card) => sum + card.pages, 0);

  return (
    <div className={`mpdemo${fading ? ' is-fading' : ''}`} aria-hidden="true">
      <div className="mpdemo-head">
        <div className="mpdemo-cap">{caption.title}</div>
        <div className="mpdemo-sub">{caption.sub}</div>
      </div>

      <div className="mpdemo-stage">
        <span className="mpdemo-glow" />

        <div className={`mpdemo-deck${ready ? ' is-joining' : ''}`}>
          {order.map((id, index) => {
            const card = CARDS[id];
            return (
              <div
                key={card.id}
                className={`mpdemo-sheet${shown[id] ? ' is-in' : ''}`}
                style={
                  {
                    '--pos': index,
                    '--accent': card.accent,
                    zIndex: index === 1 ? 3 : 2 - Math.abs(index - 1),
                  } as CSSProperties
                }
              >
                <span className="mpdemo-num">{index + 1}</span>
                <span className="mpdemo-tag">PDF</span>
                <span className="mpdemo-bars">
                  {card.lines.map((width, lineIndex) => (
                    <i
                      key={lineIndex}
                      style={{
                        width: `${width}%`,
                        background: lineIndex === 0 ? card.accent : undefined,
                      }}
                    />
                  ))}
                </span>
                <span className="mpdemo-fname">{card.name}</span>
              </div>
            );
          })}
        </div>

        <span
          className={`mpdemo-btn${phase === 'merge' ? ' is-visible' : ''}${
            pressing ? ' is-pressing' : ''
          }`}
        >
          Merge 3 PDFs
          <i />
        </span>

        <div className={`mpdemo-ready${ready ? ' is-in' : ''}`}>
          <span className="mpdemo-spark s1" />
          <span className="mpdemo-spark s2" />
          <span className="mpdemo-spark s3" />
          <span className="mpdemo-spark s4" />

          <div className="mpdemo-final">
            <span className="mpdemo-check">✓</span>
            <div className="mpdemo-final-head">
              <span className="mpdemo-tag">PDF</span>
              <div>
                <b>report-merged.pdf</b>
                <span className="mpdemo-final-meta">
                  {totalPages} pages · 3 files merged
                </span>
              </div>
            </div>
            <div className="mpdemo-mini-pages">
              {Array.from({ length: totalPages }, (_, page) => (
                <i key={page}>{page + 1}</i>
              ))}
            </div>
            <span className="mpdemo-dl">Download PDF</span>
          </div>
        </div>

        <svg className="mpdemo-cursor" data-pos={cursor} viewBox="0 0 24 24">
          <path
            d="M4 2 L4 19 L9 14 L13 22 L16 20.5 L12 13 L19 13Z"
            fill="#141a2b"
            stroke="#fff"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

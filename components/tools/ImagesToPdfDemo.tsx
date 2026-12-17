'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Looping animated demo for the images-to-PDF page.
 * Three photo cards sit in a 3-column row, swap places, then convert into
 * one PDF. Layout is responsive so labels never clip on small screens.
 */
type Phase = 'idle' | 'add' | 'drag' | 'convert' | 'ready';
type CursorPos = 'hidden' | 'drag' | 'click';

const CAPTIONS: Record<Phase, { title: string; sub: string }> = {
  idle: { title: 'Add your images', sub: 'Drop JPG, PNG or WebP files.' },
  add: { title: 'Add your images', sub: 'Drop JPG, PNG or WebP files.' },
  drag: {
    title: 'Drag to set the page order',
    sub: 'Page 1 is the first image in the PDF.',
  },
  convert: {
    title: 'Click Convert',
    sub: 'Choose page size and margins, then convert.',
  },
  ready: { title: 'Your PDF is ready', sub: 'Download it, or start a new file.' },
};

const CARDS = [
  {
    id: 0,
    name: 'photo-01.jpg',
    art: (
      <svg viewBox="0 0 100 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="ipdemo-g1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3a2c3f" />
            <stop offset="1" stopColor="#8a5a48" />
          </linearGradient>
        </defs>
        <rect width="100" height="170" fill="url(#ipdemo-g1)" />
        <g fill="#f4a9bb">
          <circle cx="20" cy="14" r="16" />
          <circle cx="52" cy="8" r="14" />
          <circle cx="84" cy="20" r="18" />
        </g>
        <path d="M12 112 L50 78 L88 112Z" fill="#2a1d1a" />
        <rect x="20" y="112" width="60" height="30" fill="#3b2a24" />
        <rect x="30" y="120" width="10" height="16" fill="#ffc15a" />
        <rect x="60" y="120" width="10" height="16" fill="#ffc15a" />
        <rect y="146" width="100" height="24" fill="#6c5a58" />
      </svg>
    ),
  },
  {
    id: 1,
    name: 'photo-02.jpg',
    art: (
      <svg viewBox="0 0 170 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="ipdemo-g2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2d7fd0" />
            <stop offset="1" stopColor="#bfe3f5" />
          </linearGradient>
        </defs>
        <rect width="170" height="100" fill="url(#ipdemo-g2)" />
        <g fill="#fff">
          <ellipse cx="110" cy="38" rx="26" ry="12" />
          <ellipse cx="128" cy="30" rx="18" ry="12" />
        </g>
        <rect y="58" width="170" height="14" fill="#2c8bb8" />
        <path d="M0 100 L0 70 Q60 60 170 78 L170 100Z" fill="#4e9a3d" />
        <rect x="132" y="42" width="5" height="34" fill="#efe6d2" />
        <rect x="146" y="46" width="5" height="30" fill="#efe6d2" />
        <path d="M12 28 q6 -18 12 0 l0 44 l-12 0Z" fill="#1f6f4a" />
        <rect x="40" y="46" width="8" height="26" fill="#d8d2c4" />
        <circle cx="44" cy="40" r="5" fill="#d8d2c4" />
      </svg>
    ),
  },
  {
    id: 2,
    name: 'atlas.png',
    art: (
      <svg viewBox="0 0 130 170" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <rect width="130" height="170" fill="#fbf7ea" />
        <text
          x="65"
          y="14"
          textAnchor="middle"
          fontSize="9"
          fontFamily="Georgia, serif"
          fill="#2a2a2a"
        >
          BOTANICAL
        </text>
        <text
          x="65"
          y="25"
          textAnchor="middle"
          fontSize="9"
          fontFamily="Georgia, serif"
          fill="#2a2a2a"
        >
          GROWTH ATLAS
        </text>
        <rect x="14" y="31" width="102" height="1" fill="#bbb" />
        <path d="M65 150 V70" stroke="#5a8a3c" strokeWidth="3" />
        <circle cx="65" cy="58" r="16" fill="#e0533d" />
        <circle cx="48" cy="84" r="9" fill="#d9442f" />
        <circle cx="84" cy="94" r="8" fill="#f08a6a" />
        <path d="M65 120 q-24 -6 -34 -20 q22 -2 34 20Z" fill="#6aa04a" />
        <path d="M65 110 q26 -4 36 -18 q-24 -2 -36 18Z" fill="#6aa04a" />
        <path
          d="M65 150 q-24 8 -40 4 M65 150 q22 10 42 4 M65 150 q0 10 -4 14"
          stroke="#9a6a45"
          strokeWidth="2"
          fill="none"
        />
        <g fill="#8a5a3a">
          <circle cx="24" cy="52" r="6" />
          <circle cx="24" cy="70" r="5" />
          <circle cx="106" cy="52" r="6" />
          <circle cx="106" cy="70" r="5" />
        </g>
      </svg>
    ),
  },
];

export default function ImagesToPdfDemo() {
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [order, setOrder] = useState<number[]>([0, 1, 2]);
  const [shown, setShown] = useState<boolean[]>([false, false, false]);
  const [phase, setPhase] = useState<Phase>('idle');
  const [swap, setSwap] = useState(false);
  const [snap, setSnap] = useState(false);
  const [pressing, setPressing] = useState(false);
  const [fading, setFading] = useState(false);
  const [cursor, setCursor] = useState<CursorPos>('hidden');

  useEffect(() => {
    let frames: number[] = [];

    const at = (ms: number, fn: () => void) => {
      timers.current.push(setTimeout(fn, ms));
    };

    const run = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
      frames.forEach((frame) => cancelAnimationFrame(frame));
      frames = [];

      setPhase('idle');
      setOrder([0, 1, 2]);
      setShown([false, false, false]);
      setSwap(false);
      setSnap(false);
      setPressing(false);
      setFading(false);
      setCursor('hidden');

      at(60, () => setPhase('add'));
      [0, 1, 2].forEach((index) => {
        at(260 + index * 220, () =>
          setShown((previous) => previous.map((value, i) => (i === index ? true : value))),
        );
      });

      at(2000, () => {
        setPhase('drag');
        setCursor('drag');
      });
      at(2700, () => setSwap(true));
      at(3400, () => {
        setSnap(true);
        setOrder([1, 0, 2]);
        setSwap(false);
        frames.push(
          requestAnimationFrame(() => {
            frames.push(requestAnimationFrame(() => setSnap(false)));
          }),
        );
      });
      at(4100, () => {
        setPhase('convert');
        setCursor('click');
      });
      at(5100, () => setPressing(true));
      at(6300, () => {
        setPhase('ready');
        setCursor('hidden');
      });
      at(9800, () => setFading(true));
      at(10400, () => {
        setFading(false);
        run();
      });
    };

    run();

    return () => {
      timers.current.forEach(clearTimeout);
      frames.forEach((frame) => cancelAnimationFrame(frame));
    };
  }, []);

  const caption = CAPTIONS[phase];
  const ready = phase === 'ready';

  return (
    <div className={`ipdemo${fading ? ' is-fading' : ''}`} aria-hidden="true">
      <div className="ipdemo-head">
        <div className="ipdemo-cap">{caption.title}</div>
        <div className="ipdemo-sub">{caption.sub}</div>
      </div>

      <div className="ipdemo-stage">
        <div className={`ipdemo-edit${ready ? ' is-hidden' : ''}`}>
          <div className="ipdemo-grid">
            {order.map((id) => {
              const card = CARDS[id];
              const badge = swap ? (id === 1 ? 1 : id === 0 ? 2 : 3) : order.indexOf(id) + 1;
              return (
                <div
                  key={card.id}
                  className={`ipdemo-card${shown[id] ? ' is-in' : ''}${
                    swap && id === 1 ? ' is-swap-left' : ''
                  }${swap && id === 0 ? ' is-swap-right' : ''}${snap ? ' is-snap' : ''}`}
                >
                  <span className="ipdemo-badge">{badge}</span>
                  <div className="ipdemo-art">{card.art}</div>
                  <span className="ipdemo-name">{card.name}</span>
                </div>
              );
            })}
          </div>

          <span className={`ipdemo-btn${phase === 'convert' ? ' is-visible' : ''}${pressing ? ' is-pressing' : ''}`}>
            Convert 3 images
            <i />
          </span>
        </div>

        <div className={`ipdemo-done${ready ? ' is-in' : ''}`}>
          <div className="ipdemo-pdf">
            <span className="ipdemo-ok">✓</span>
            <b>multiwork.pdf</b>
            <span className="ipdemo-meta">3 pages · 1.8 MB</span>
            <span className="ipdemo-ln" style={{ width: '90%' }} />
            <span className="ipdemo-ln" style={{ width: '70%' }} />
            <span className="ipdemo-ln" style={{ width: '80%' }} />
            <span className="ipdemo-ln" style={{ width: '55%' }} />
            <span className="ipdemo-dl">Download PDF</span>
          </div>
        </div>

        <svg className="ipdemo-cursor" data-pos={cursor} viewBox="0 0 24 24">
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

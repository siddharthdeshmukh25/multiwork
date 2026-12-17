'use client';

import { useEffect, useRef } from 'react';

/**
 * Looping animated demo for the images-to-PDF page.
 * Three photo cards are added, reordered, converted into one PDF, then the loop restarts.
 * Fixed 800x450 stage is scaled to fit its container, so it stays sharp on any screen.
 */
const SLOTS = [190, 400, 610];
const Y = 235;

export default function ImagesToPdfDemo() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const capRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const pdfRef = useRef<HTMLDivElement>(null);
  const curRef = useRef<SVGSVGElement>(null);
  const aRef = useRef<HTMLDivElement>(null);
  const bRef = useRef<HTMLDivElement>(null);
  const cRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const wrap = wrapRef.current;
    const cap = capRef.current;
    const sub = subRef.current;
    const btn = btnRef.current;
    const bar = barRef.current;
    const pdf = pdfRef.current;
    const cur = curRef.current;
    if (!stage || !wrap || !cap || !sub || !btn || !bar || !pdf || !cur) return;
    if (!aRef.current || !bRef.current || !cRef.current) return;

    const fit = () => {
      stage.style.transform = `scale(${wrap.clientWidth / 800})`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);

    type Card = { e: HTMLDivElement; w: number; h: number };
    const C: Card[] = [
      { e: aRef.current, w: 100, h: 170 },
      { e: bRef.current, w: 170, h: 100 },
      { e: cRef.current, w: 130, h: 170 },
    ];

    let T: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) => {
      T.push(setTimeout(fn, ms));
    };

    const put = (c: Card, o: number, extra = '') => {
      c.e.style.width = `${c.w}px`;
      c.e.style.height = `${c.h}px`;
      c.e.style.transform = `translate(${SLOTS[o] - c.w / 2}px, ${Y - c.h / 2}px)${extra}`;
      const badge = c.e.querySelector<HTMLElement>('.ipdemo-badge');
      if (badge) badge.textContent = String(o + 1);
    };

    const say = (a: string, b: string) => {
      cap.style.opacity = '0';
      sub.style.opacity = '0';
      at(250, () => {
        cap.textContent = a;
        sub.textContent = b;
        cap.style.opacity = '1';
        sub.style.opacity = '1';
      });
    };

    const mv = (x: number, y: number) => {
      cur.style.transform = `translate(${x}px, ${y}px)`;
    };

    const run = () => {
      T.forEach(clearTimeout);
      T = [];
      C.forEach((c, i) => {
        c.e.style.transition = 'none';
        c.e.style.opacity = '0';
        put(c, i, ' translateY(30px)');
        const badge = c.e.querySelector<HTMLElement>('.ipdemo-badge');
        if (badge) badge.style.opacity = '1';
      });
      btn.style.opacity = '0';
      btn.style.transform = '';
      bar.style.transition = 'none';
      bar.style.width = '0';
      pdf.style.opacity = '0';
      pdf.style.transform = 'scale(.85)';
      cur.style.opacity = '0';
      mv(700, 420);
      void stage.offsetWidth;
      C.forEach((c) => {
        c.e.style.transition = '';
      });

      say('Add your images', 'Drop JPG, PNG or WebP files. Nothing is uploaded.');
      C.forEach((c, i) => {
        at(300 + i * 220, () => {
          c.e.style.opacity = '1';
          put(c, i);
        });
      });
      at(2300, () => {
        say('Drag to set the page order', 'Page 1 is the first image in the list.');
        cur.style.opacity = '1';
        mv(400, 235);
      });
      at(3100, () => {
        mv(190, 235);
        put(C[1], 0, ' scale(1.06)');
        put(C[0], 1);
      });
      at(3800, () => {
        put(C[1], 0);
      });
      at(4500, () => {
        say('Convert in one click', 'Runs in your browser, so it is fast and private.');
        btn.style.opacity = '1';
        mv(420, 385);
      });
      at(5400, () => {
        btn.style.transform = 'scale(.96)';
        bar.style.transition = 'width 1.1s linear';
        bar.style.width = '100%';
      });
      at(5550, () => {
        btn.style.transform = '';
      });
      at(6700, () => {
        C.forEach((c, i) => {
          put(c, 1, ` scale(.45) rotate(${(i - 1) * 5}deg)`);
          const badge = c.e.querySelector<HTMLElement>('.ipdemo-badge');
          if (badge) badge.style.opacity = '0';
        });
        btn.style.opacity = '0';
        cur.style.opacity = '0';
      });
      at(7300, () => {
        C.forEach((c) => {
          c.e.style.opacity = '0';
        });
        pdf.style.opacity = '1';
        pdf.style.transform = 'scale(1)';
        say('Your PDF is ready', 'Download it. Your files never left your device.');
      });
      at(11300, () => {
        wrap.style.opacity = '0';
        wrap.style.transition = 'opacity .5s';
      });
      at(11900, () => {
        wrap.style.opacity = '1';
        run();
      });
    };

    run();

    return () => {
      T.forEach(clearTimeout);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="ipdemo-wrap" ref={wrapRef}>
      <div className="ipdemo-stage" ref={stageRef}>
        <div className="ipdemo-cap" ref={capRef} />
        <div className="ipdemo-sub" ref={subRef} />

        <div className="ipdemo-card" ref={aRef}>
          <div className="ipdemo-art">
            <svg viewBox="0 0 100 170" preserveAspectRatio="xMidYMid slice">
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
                <circle cx="70" cy="40" r="10" />
              </g>
              <path d="M12 112 L50 78 L88 112Z" fill="#2a1d1a" />
              <rect x="20" y="112" width="60" height="30" fill="#3b2a24" />
              <rect x="30" y="120" width="10" height="16" fill="#ffc15a" />
              <rect x="60" y="120" width="10" height="16" fill="#ffc15a" />
              <rect y="146" width="100" height="24" fill="#6c5a58" />
            </svg>
          </div>
          <div className="ipdemo-badge" />
        </div>

        <div className="ipdemo-card" ref={bRef}>
          <div className="ipdemo-art">
            <svg viewBox="0 0 170 100" preserveAspectRatio="xMidYMid slice">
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
          </div>
          <div className="ipdemo-badge" />
        </div>

        <div className="ipdemo-card" ref={cRef}>
          <div className="ipdemo-art">
            <svg viewBox="0 0 130 170">
              <rect width="130" height="170" fill="#fbf7ea" />
              <text
                x="65"
                y="16"
                textAnchor="middle"
                fontSize="10"
                fontFamily="Georgia, serif"
                fill="#2a2a2a"
              >
                BOTANICAL GROWTH ATLAS
              </text>
              <rect x="14" y="22" width="102" height="1" fill="#bbb" />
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
                <circle cx="24" cy="46" r="6" />
                <circle cx="24" cy="66" r="5" />
                <circle cx="106" cy="46" r="6" />
                <circle cx="106" cy="66" r="5" />
              </g>
            </svg>
          </div>
          <div className="ipdemo-badge" />
        </div>

        <div className="ipdemo-pdf" ref={pdfRef}>
          <div className="ipdemo-ok">✓</div>
          <b>multiwork.pdf</b>
          <span>3 pages · 1.8 MB</span>
          <div className="ipdemo-ln" style={{ width: '90%' }} />
          <div className="ipdemo-ln" style={{ width: '70%' }} />
          <div className="ipdemo-ln" style={{ width: '80%' }} />
          <div className="ipdemo-ln" style={{ width: '55%' }} />
          <div className="ipdemo-dl">Download PDF</div>
        </div>

        <div className="ipdemo-btn" ref={btnRef}>
          Convert to PDF
          <i ref={barRef} />
        </div>

        <svg className="ipdemo-cur" viewBox="0 0 24 24" ref={curRef}>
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

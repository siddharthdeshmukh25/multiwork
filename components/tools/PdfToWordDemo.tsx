'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Looping animated demo for the PDF to Word page.
 * A scanned PDF page is read by an OCR scan beam, the text lines turn into
 * editable Word lines, then a ready .docx card slides in with a download row.
 */
type Phase = 'upload' | 'scan' | 'ocr' | 'convert' | 'ready';

const CAPTIONS: Record<Phase, { title: string; sub: string }> = {
  upload: { title: 'Upload your PDF', sub: 'Pick a PDF from your phone or computer.' },
  scan: { title: 'Pages are read', sub: 'Every page shows up as a picture you can rotate or skip.' },
  ocr: {
    title: 'Scanned pages use OCR',
    sub: 'Text inside page images is read in your browser.',
  },
  convert: { title: 'Click Convert to Word', sub: 'Only the pages you picked go into the file.' },
  ready: { title: 'Your Word file is ready', sub: 'Open it in Word, Google Docs or any editor.' },
};

const SCAN_LINES = [82, 64, 88, 52, 74, 60];

export default function PdfToWordDemo() {
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [phase, setPhase] = useState<Phase>('upload');
  const [shownLines, setShownLines] = useState(0);
  const [pressing, setPressing] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const at = (ms: number, fn: () => void) => {
      timers.current.push(setTimeout(fn, ms));
    };

    const run = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];

      setPhase('upload');
      setShownLines(0);
      setPressing(false);
      setFading(false);

      at(80, () => setPhase('scan'));
      at(900, () => setPhase('ocr'));
      SCAN_LINES.forEach((_, index) => {
        at(1100 + index * 260, () => setShownLines(index + 1));
      });
      at(3200, () => setPhase('convert'));
      at(3900, () => setPressing(true));
      at(4300, () => setPressing(false));
      at(5100, () => setPhase('ready'));
      at(9300, () => setFading(true));
      at(9900, () => {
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
  const reading = phase === 'ocr' || phase === 'convert' || phase === 'ready';

  return (
    <div className={`pwdemo${fading ? ' is-fading' : ''}`} aria-hidden="true">
      <div className="pwdemo-head">
        <div className="pwdemo-cap">{caption.title}</div>
        <div className="pwdemo-sub">{caption.sub}</div>
      </div>

      <div className="pwdemo-stage">
        <span className="pwdemo-glow" />

        <div className={`pwdemo-paper pwdemo-pdf${phase === 'upload' ? ' is-in' : ''}`}>
          <span className="pwdemo-tag">PDF</span>
          <span className="pwdemo-fname">report.pdf</span>
          <div className="pwdemo-scan">
            {SCAN_LINES.map((width, index) => (
              <i key={index} style={{ width: `${width}%` }} />
            ))}
          </div>
          {phase === 'scan' && <span className="pwdemo-beam" />}
          <div className={`pwdemo-ocr${reading ? ' is-on' : ''}`}>
            {SCAN_LINES.map((width, index) => (
              <i
                key={index}
                className={index < shownLines ? 'is-typed' : undefined}
                style={{ width: `${width}%` }}
              />
            ))}
          </div>
          <span className={`pwdemo-scanlabel${phase === 'scan' || phase === 'ocr' ? ' is-on' : ''}`}>
            OCR
          </span>
        </div>

        <span className={`pwdemo-btn${phase === 'convert' ? ' is-visible' : ''}${pressing ? ' is-pressing' : ''}`}>
          Convert to Word
          <i />
        </span>

        <div className={`pwdemo-ready${ready ? ' is-in' : ''}`}>
          <span className="pwdemo-spark s1" />
          <span className="pwdemo-spark s2" />
          <span className="pwdemo-spark s3" />
          <span className="pwdemo-spark s4" />

          <div className="pwdemo-final">
            <span className="pwdemo-check">✓</span>
            <div className="pwdemo-final-head">
              <span className="pwdemo-tag is-word">DOCX</span>
              <div>
                <b>report.docx</b>
                <span className="pwdemo-final-meta">3 pages · editable text · no watermark</span>
              </div>
            </div>
            <div className="pwdemo-wordlines">
              {SCAN_LINES.slice(0, 4).map((width, index) => (
                <i key={index} style={{ width: `${width}%`, animationDelay: `${index * 90}ms` }} />
              ))}
              <span className="pwdemo-caret" />
            </div>
            <span className="pwdemo-dl">Download Word</span>
          </div>
        </div>
      </div>
    </div>
  );
}

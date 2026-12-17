'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

type AdVariant = 'leaderboard' | 'hero' | 'rectangle' | 'rail' | 'anchor';

const SIZES: Record<string, { key: string; width: number; height: number }> = {
  '728x90': { key: '18c74ed4e5e88dbff6eda4f579938207', width: 728, height: 90 },
  '320x50': { key: '9884f5d3a465dceff6503314e688d35e', width: 320, height: 50 },
  '300x250': { key: 'ca62b5fd2ec429657a94e14c91cba0f3', width: 300, height: 250 },
  '160x600': { key: 'c893bd2d20b8cf39e3e43bffe57adfce', width: 160, height: 600 },
};

// Load ad scripts one at a time so the shared window.atOptions always matches
// the script that is currently executing.
let adQueue: Promise<void> = Promise.resolve();

function enqueueAd(task: () => Promise<void>) {
  adQueue = adQueue.then(task, task);
  return adQueue;
}

function pickSize(variant: AdVariant, isMobile: boolean): keyof typeof SIZES {
  if (variant === 'rail') return '160x600';
  if (variant === 'rectangle') return '300x250';
  if (variant === 'anchor') return '320x50';
  if (variant === 'hero') return isMobile ? '300x250' : '728x90';
  return isMobile ? '320x50' : '728x90';
}

export default function AdSlot({
  slot,
  variant = 'leaderboard',
}: {
  slot: string;
  variant?: AdVariant;
}) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Re-run on every route change (App Router keeps components mounted when the
  // tree shape is similar, so without pathname the ad would not reload).
  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;

    el.replaceChildren();
    let cancelled = false;

    const isMobile = window.matchMedia('(max-width: 640px)').matches;
    const size = pickSize(variant, isMobile);
    const spec = SIZES[size];
    if (!spec) return;

    let started = false;
    let observer: IntersectionObserver | null = null;

    const start = () => {
      if (started || cancelled || !el.isConnected) return;
      started = true;
      observer?.disconnect();

      enqueueAd(
        () =>
          new Promise<void>((resolve) => {
            if (cancelled || !el.isConnected) {
              resolve();
              return;
            }
            const script = document.createElement('script');
            script.src = `https://bauval.org/22/${spec.key}`;
            script.async = false;
            script.setAttribute('data-cfasync', 'false');
            script.onload = () => resolve();
            script.onerror = () => resolve();
            const timeout = window.setTimeout(resolve, 5000);

            (window as unknown as { atOptions?: unknown }).atOptions = {
              key: spec.key,
              format: 'iframe',
              height: spec.height,
              width: spec.width,
              params: {},
            };
            el.appendChild(script);

            script.addEventListener('load', () => window.clearTimeout(timeout), { once: true });
          }),
      );
    };

    // Rails only show on wide screens; the anchor only on mobile. Wait for the
    // matching viewport before loading the script.
    const gate =
      variant === 'rail'
        ? window.matchMedia('(min-width: 1400px)')
        : variant === 'anchor'
          ? window.matchMedia('(max-width: 767px)')
          : null;

    if (gate && !gate.matches) {
      const onChange = () => {
        if (gate.matches) {
          gate.removeEventListener('change', onChange);
          start();
        }
      };
      gate.addEventListener('change', onChange);
      return () => {
        cancelled = true;
        gate.removeEventListener('change', onChange);
      };
    }

    // Fixed slots (rails / anchor) load at once. Everything else lazy-loads
    // when it scrolls near the viewport.
    if (variant === 'rail' || variant === 'anchor') {
      start();
    } else if (typeof IntersectionObserver === 'undefined') {
      start();
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) start();
        },
        { rootMargin: '250px 0px' },
      );
      observer.observe(el);
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [variant, slot, pathname]);

  return (
    <aside
      className={`ad-slot ad-slot-banner ad-slot--${variant}`}
      data-slot={slot}
      data-variant={variant}
      aria-label="Advertisement"
    >
      <span className="ad-label">Advertisement</span>
      <div className="ad-body" ref={bodyRef} />
    </aside>
  );
}
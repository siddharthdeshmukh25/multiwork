'use client';

import { useEffect, useRef, useState } from 'react';
import { hasConsent } from '@/lib/consent';

/**
 * Banner-only ad slot (160 x 300).
 *
 * The tag is injected only after the visitor allows ads and only when the
 * slot scrolls near the viewport, so it stays off the critical path and
 * never appears inside the tool UI. The slot stays collapsed until the ad
 * actually renders, so an unfilled banner leaves no blank gap.
 */
const AD_KEY = 'a74a77a1887b5205d7bcf513c8c2ec0e';
const AD_SRC = `https://bauval.org/22/${AD_KEY}`;

declare global {
  interface Window {
    atOptions?: {
      key: string;
      format: string;
      height: number;
      width: number;
      params: Record<string, unknown>;
    };
  }
}

export default function BannerAd({ slot }: { slot: string }) {
  const holder = useRef<HTMLDivElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    if (hasConsent('ads')) setAllowed(true);
    const unlock = () => {
      if (hasConsent('ads')) setAllowed(true);
    };
    window.addEventListener('mw-consent', unlock);
    window.addEventListener('storage', unlock);
    return () => {
      window.removeEventListener('mw-consent', unlock);
      window.removeEventListener('storage', unlock);
    };
  }, []);

  useEffect(() => {
    if (!allowed || !holder.current) return;
    const element = holder.current;
    let loaded = false;
    let poll: ReturnType<typeof setInterval> | undefined;
    let stopPoll: ReturnType<typeof setTimeout> | undefined;

    const checkFilled = () => {
      const frame = element.querySelector('iframe');
      if (frame && frame.getBoundingClientRect().height > 0) {
        setFilled(true);
        if (poll) clearInterval(poll);
        if (stopPoll) clearTimeout(stopPoll);
      }
    };

    const load = () => {
      if (loaded || !element.isConnected) return;
      loaded = true;
      observer.disconnect();
      window.atOptions = {
        key: AD_KEY,
        format: 'iframe',
        height: 300,
        width: 160,
        params: {},
      };
      const tag = document.createElement('script');
      tag.src = AD_SRC;
      tag.async = true;
      tag.setAttribute('data-cfasync', 'false');
      element.appendChild(tag);
      poll = setInterval(checkFilled, 350);
      stopPoll = setTimeout(() => {
        if (poll) clearInterval(poll);
        checkFilled();
      }, 12000);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) load();
      },
      { rootMargin: '250px' },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      if (poll) clearInterval(poll);
      if (stopPoll) clearTimeout(stopPoll);
    };
  }, [allowed]);

  if (!allowed) return null;

  return (
    <aside
      className={`ad-slot ad-slot-banner ${filled ? 'is-filled' : 'is-pending'}`}
      data-slot={slot}
      aria-label="Advertisement"
      aria-hidden={!filled}
    >
      <span className="ad-label">Advertisement</span>
      <div className="ad-body" ref={holder} />
    </aside>
  );
}

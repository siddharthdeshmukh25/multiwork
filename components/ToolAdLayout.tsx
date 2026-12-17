import type { ReactNode } from 'react';
import AdSlot from '@/components/AdSlot';
import MobileAnchorAd from '@/components/MobileAnchorAd';

/**
 * Reusable ad wrapper for every tool page.
 * - Desktop (wide screens): slim sticky side rails.
 * - Mobile: fixed bottom anchor ad with a close button.
 * In-page slots are placed by the page itself.
 */
export default function ToolAdLayout({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <>
      <aside className="ad-rail ad-rail-left" aria-label="Advertisement">
        <AdSlot slot={`rail-left-${slug}`} variant="rail" />
      </aside>
      <aside className="ad-rail ad-rail-right" aria-label="Advertisement">
        <AdSlot slot={`rail-right-${slug}`} variant="rail" />
      </aside>

      {children}

      <MobileAnchorAd slug={slug} />
    </>
  );
}
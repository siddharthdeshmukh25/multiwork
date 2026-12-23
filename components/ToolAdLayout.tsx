import type { ReactNode } from 'react';
import AdSlot from '@/components/AdSlot';

/**
 * Page ad wrapper — only two vertical banners (left and right rails) on wide
 * screens. No in-page banners and no mobile anchor, so editors stay ad-free.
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
    </>
  );
}

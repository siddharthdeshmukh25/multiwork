import type { ReactNode } from 'react';

/**
 * Page wrapper for every top-level page.
 * Ads are switched off for now — no rails, no in-page banners, no anchor.
 * The `slug` prop stays so pages do not need to change.
 */
export default function ToolAdLayout({ children }: { slug: string; children: ReactNode }) {
  return <>{children}</>;
}

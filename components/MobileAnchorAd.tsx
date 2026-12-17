import AdSlot from '@/components/AdSlot';
import AdCloseButton from '@/components/AdCloseButton';

export default function MobileAnchorAd({ slug }: { slug: string }) {
  return (
    <div className="ad-anchor" data-slot={`anchor-${slug}`}>
      <AdSlot slot={`anchor-${slug}`} variant="anchor" />
      <AdCloseButton />
    </div>
  );
}
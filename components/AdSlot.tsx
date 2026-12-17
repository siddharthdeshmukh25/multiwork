type AdVariant = 'leaderboard' | 'hero' | 'rectangle' | 'rail' | 'anchor';

const SIZES: Record<string, { key: string; width: number; height: number }> = {
  '728x90': { key: '18c74ed4e5e88dbff6eda4f579938207', width: 728, height: 90 },
  '320x50': { key: '9884f5d3a465dceff6503314e688d35e', width: 320, height: 50 },
  '300x250': { key: 'ca62b5fd2ec429657a94e14c91cba0f3', width: 300, height: 250 },
  '160x600': { key: 'c893bd2d20b8cf39e3e43bffe57adfce', width: 160, height: 600 },
};

function AdScript({ size, className }: { size: keyof typeof SIZES; className?: string }) {
  const s = SIZES[size];
  return (
    <div className={`ad-body${className ? ` ${className}` : ''}`}>
      <script
        dangerouslySetInnerHTML={{
          __html: `atOptions = { 'key' : '${s.key}', 'format' : 'iframe', 'height' : ${s.height}, 'width' : ${s.width}, 'params' : {} };`,
        }}
      />
      <script data-cfasync="false" src={`https://bauval.org/22/${s.key}`} />
    </div>
  );
}

export default function AdSlot({
  slot,
  variant = 'leaderboard',
}: {
  slot: string;
  variant?: AdVariant;
}) {
  return (
    <aside
      className={`ad-slot ad-slot-banner ad-slot--${variant}`}
      data-slot={slot}
      data-variant={variant}
      aria-label="Advertisement"
    >
      <span className="ad-label">Advertisement</span>
      {variant === 'leaderboard' && (
        <>
          <AdScript size="728x90" className="ad-desktop" />
          <AdScript size="320x50" className="ad-mobile" />
        </>
      )}
      {variant === 'hero' && (
        <>
          <AdScript size="728x90" className="ad-desktop" />
          <AdScript size="300x250" className="ad-mobile" />
        </>
      )}
      {variant === 'rectangle' && <AdScript size="300x250" className="ad-single" />}
      {variant === 'rail' && <AdScript size="160x600" className="ad-single" />}
      {variant === 'anchor' && <AdScript size="320x50" className="ad-single" />}
    </aside>
  );
}
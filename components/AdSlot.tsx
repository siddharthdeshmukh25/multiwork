export default function AdSlot({ slot }: { slot: string }) {
  return (
    <aside className="ad-slot ad-slot-banner" data-slot={slot} aria-label="Advertisement">
      <span className="ad-label">Advertisement</span>
      <div className="ad-body">
        <script
          dangerouslySetInnerHTML={{
            __html: `atOptions = { 'key' : '9884f5d3a465dceff6503314e688d35e', 'format' : 'iframe', 'height' : 50, 'width' : 320, 'params' : {} };`,
          }}
        />
        <script data-cfasync="false" src="https://bauval.org/22/9884f5d3a465dceff6503314e688d35e" />
      </div>
    </aside>
  );
}
export default function AdSlot({ slot }: { slot: string }) {
  return (
    <aside className="ad-slot ad-slot-banner" data-slot={slot} aria-label="Advertisement">
      <span className="ad-label">Advertisement</span>
      <div className="ad-body">
        <script
          dangerouslySetInnerHTML={{
            __html: `atOptions = { 'key' : '34a7df8ab7212535028f3578656c8f29', 'format' : 'iframe', 'height' : 60, 'width' : 468, 'params' : {} };`,
          }}
        />
        <script data-cfasync="false" src="https://bauval.org/22/34a7df8ab7212535028f3578656c8f29" />
      </div>
    </aside>
  );
}

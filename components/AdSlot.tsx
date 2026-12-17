export default function AdSlot({ slot }: { slot: string }) {
  return (
    <aside className="ad-slot ad-slot-banner" data-slot={slot} aria-label="Advertisement">
      <span className="ad-label">Advertisement</span>
      <div className="ad-body">
        <script
          dangerouslySetInnerHTML={{
            __html: `atOptions = { 'key' : 'c893bd2d20b8cf39e3e43bffe57adfce', 'format' : 'iframe', 'height' : 600, 'width' : 160, 'params' : {} };`,
          }}
        />
        <script data-cfasync="false" src="https://bauval.org/22/c893bd2d20b8cf39e3e43bffe57adfce" />
      </div>
    </aside>
  );
}
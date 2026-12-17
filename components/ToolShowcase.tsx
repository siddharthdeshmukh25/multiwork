import Icon from '@/components/Icon';
import type { Tool } from '@/lib/tools';

/**
 * Clean, video-style looping demo shown on tool pages.
 * It is pure CSS animation, so there is no video file to load.
 * Respects prefers-reduced-motion.
 */
export default function ToolShowcase({ tool }: { tool: Tool }) {
  const isPdfOnly = tool.kind === 'pdf';
  const source = isPdfOnly ? ['PDF', 'PDF', 'PDF'] : ['JPG', 'PNG', 'WebP'];
  const output = tool.slug === 'pdf-to-images' ? 'PNG' : 'PDF';

  return (
    <section className="showcase" aria-label={`${tool.name} preview`}>
      <div className="showcase-copy">
        <span className="showcase-kicker">See it in action</span>
        <h2>How {tool.name} works</h2>
        <ul className="showcase-points">
          {tool.steps.map((step) => (
            <li key={step}>
              <span className="showcase-check" aria-hidden="true">
                <Icon name="check" size={13} strokeWidth={2.6} />
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ul>
        <div className="showcase-tags">
          <span>Free</span>
          <span>No upload</span>
          <span>No watermark</span>
        </div>
      </div>

      <div className="showcase-stage" aria-hidden="true">
        <div className="sc-window">
          <div className="sc-bar">
            <span />
            <span />
            <span />
            <em>{tool.slug}.pdf</em>
          </div>

          <div className="sc-body">
            <div className="sc-files">
              {source.map((label, index) => (
                <div className={`sc-file sc-file-${index + 1}`} key={`${label}-${index}`}>
                  <span className="sc-num">{index + 1}</span>
                  <span className={`sc-badge${label === 'PDF' ? ' is-pdf' : ''}`}>{label}</span>
                  <span className="sc-lines">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
              ))}
              <div className="sc-cursor" />
            </div>

            <div className="sc-arrow">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h13" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </div>

            <div className="sc-out">
              <span className="sc-badge is-pdf">{output}</span>
              <span className="sc-out-lines">
                <i />
                <i />
                <i />
              </span>
              <span className="sc-done">
                <Icon name="check" size={12} strokeWidth={3} />
              </span>
            </div>
          </div>

          <div className="sc-foot">
            <span className="sc-status">Creating your {output}</span>
            <span className="sc-percent">100%</span>
          </div>
          <div className="sc-progress">
            <i />
          </div>
        </div>
      </div>
    </section>
  );
}

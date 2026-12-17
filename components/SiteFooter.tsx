import Link from 'next/link';
import Icon from '@/components/Icon';
import { tools } from '@/lib/tools';

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-about">
            <span className="brand">
              <span className="brand-mark">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 3h8l4 4v14H6z" fill="currentColor" opacity="0.95" />
                  <path d="M9 12h6M9 16h4" stroke="#111827" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </span>
              MultiWork
            </span>
            <p>
              Free PDF tools that run in your browser. No uploads, no sign-up and no watermarks.
            </p>
            <ul className="footer-points">
              <li>
                <Icon name="lock" size={14} />
                Files stay on your device
              </li>
              <li>
                <Icon name="check" size={14} />
                Free, with no account
              </li>
              <li>
                <Icon name="check" size={14} />
                Works on phone and desktop
              </li>
            </ul>
          </div>

          <div>
            <h3>Convert</h3>
            <ul>
              {tools
                .filter((tool) => ['images-to-pdf', 'jpg-to-pdf', 'pdf-to-images'].includes(tool.slug))
                .map((tool) => (
                  <li key={tool.slug}>
                    <Link href={`/tools/${tool.slug}`}>{tool.name}</Link>
                  </li>
                ))}
            </ul>
            <h3 className="footer-h2">Organize</h3>
            <ul>
              {tools
                .filter((tool) => ['merge-pdf', 'split-pdf', 'extract-pages', 'remove-pages'].includes(tool.slug))
                .map((tool) => (
                  <li key={tool.slug}>
                    <Link href={`/tools/${tool.slug}`}>{tool.name}</Link>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <h3>Edit and stamp</h3>
            <ul>
              {tools
                .filter((tool) => ['rotate-pdf', 'page-numbers', 'watermark'].includes(tool.slug))
                .map((tool) => (
                  <li key={tool.slug}>
                    <Link href={`/tools/${tool.slug}`}>{tool.name}</Link>
                  </li>
                ))}
            </ul>
            <h3 className="footer-h2">All tools</h3>
            <ul>
              <li>
                <Link href="/tools">Browse every PDF tool</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3>Company</h3>
            <ul>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
              <li>
                <Link href="/privacy">Privacy policy</Link>
              </li>
              <li>
                <Link href="/terms">Terms of use</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} MultiWork. All rights reserved.</span>
          <span className="footer-links">
            <Link href="/about">About</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/contact">Contact</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}

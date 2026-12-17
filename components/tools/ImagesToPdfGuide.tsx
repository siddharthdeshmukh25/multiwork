import Link from 'next/link';
import { toolBySlug } from '@/lib/tools';

/**
 * SEO article, FAQ and animated explainer for the image-to-PDF tool pages.
 * The animation is pure CSS/SVG so it loads fast and needs no video file.
 */
const related = [
  {
    href: '/tools/jpg-to-pdf',
    label: 'Convert JPG photos to PDF',
    text: 'Turn phone photos and scans into a single PDF page by page.',
  },
  {
    href: '/tools/merge-pdf',
    label: 'Merge PDF files into one document',
    text: 'Join several PDF files in the order you choose.',
  },
  {
    href: '/tools/split-pdf',
    label: 'Split a PDF into separate pages',
    text: 'Cut one PDF into single pages or custom page ranges.',
  },
  {
    href: '/tools/pdf-to-images',
    label: 'Convert PDF pages to JPG or PNG images',
    text: 'Export each PDF page as a picture for sharing or reuse.',
  },
  {
    href: '/tools/page-numbers',
    label: 'Add page numbers to a PDF',
    text: 'Number the pages of a long document in any corner.',
  },
  {
    href: '/tools/watermark',
    label: 'Add a text watermark to a PDF',
    text: 'Stamp a name or label on every page before sharing.',
  },
];

export default function ImagesToPdfGuide({ slug = 'images-to-pdf' }: { slug?: string }) {
  const tool = toolBySlug(slug);
  const faq = tool?.faq ?? [];

  return (
    <div className="imgpdf-guide">
      <section className="guide-video" aria-labelledby="guide-video-title">
        <div className="guide-video-copy">
          <span className="guide-kicker">Animated guide · 15 seconds</span>
          <p className="guide-video-title" id="guide-video-title">
            See how images become a PDF
          </p>
          <p>
            Add photos, drag them into order, pick the paper size, and press Finish. The
            whole job runs inside your browser — nothing is uploaded.
          </p>
          <ol className="guide-steps">
            <li>Add JPG, PNG or WebP images</li>
            <li>Reorder pages and set size or margin</li>
            <li>Finish and download one tidy PDF</li>
          </ol>
        </div>

        <div className="guide-stage" aria-hidden="true">
          <div className="gs-window">
            <div className="gs-bar">
              <span />
              <span />
              <span />
              <em>images → pdf</em>
            </div>
            <div className="gs-body">
              <div className="gs-photo gs-photo-1">
                <svg viewBox="0 0 64 48" aria-hidden="true">
                  <rect width="64" height="48" rx="4" fill="#c7d2fe" />
                  <circle cx="46" cy="14" r="6" fill="#fde68a" />
                  <path d="M4 44 L24 18 L38 36 L46 28 L60 44 Z" fill="#4338ca" opacity=".75" />
                </svg>
              </div>
              <div className="gs-photo gs-photo-2">
                <svg viewBox="0 0 64 48" aria-hidden="true">
                  <rect width="64" height="48" rx="4" fill="#fde68a" />
                  <circle cx="18" cy="15" r="6" fill="#fff7ed" />
                  <path d="M4 44 L22 24 L36 38 L48 26 L60 44 Z" fill="#b45309" opacity=".7" />
                </svg>
              </div>
              <div className="gs-photo gs-photo-3">
                <svg viewBox="0 0 64 48" aria-hidden="true">
                  <rect width="64" height="48" rx="4" fill="#bbf7d0" />
                  <circle cx="42" cy="16" r="6" fill="#fef9c3" />
                  <path d="M4 44 L20 20 L34 40 L44 30 L60 44 Z" fill="#15803d" opacity=".7" />
                </svg>
              </div>

              <div className="gs-page">
                <div className="gs-page-sheet">
                  <b className="gs-line gs-line-1" />
                  <b className="gs-line gs-line-2" />
                  <b className="gs-line gs-line-3" />
                </div>
                <span className="gs-size">A4</span>
                <span className="gs-check">✓</span>
              </div>
            </div>
            <div className="gs-progress">
              <i />
            </div>
          </div>
        </div>
      </section>

      <article className="guide-article">
        <h2>How to convert JPG, PNG and WebP to PDF</h2>
        <p>
          A PDF keeps photos and scans in one file that opens the same way on every phone,
          laptop and printer. Our free images to PDF converter turns JPG, PNG and WebP
          pictures into a single, print-ready PDF in seconds. It works fully in your browser,
          so your files stay on your device.
        </p>
        <ol>
          <li>
            <strong>Add your images.</strong> Drop JPG, PNG or WebP files into the editor,
            or click the upload box to pick them from your phone or computer. You can drag
            files in from a folder too.
          </li>
          <li>
            <strong>Arrange the pages.</strong> Drag cards to move a page, or use the sort
            menu to arrange pages by name (A–Z or Z–A). Select cards with their checkboxes
            and use the toolbar to rotate left, rotate right or delete.
          </li>
          <li>
            <strong>Choose page size and orientation.</strong> Pick A4, Letter, Legal or
            another paper size. Set orientation to Auto so each page follows its photo, or
            force portrait or landscape.
          </li>
          <li>
            <strong>Set margins and quality.</strong> Pick a margin from no margin up to wide
            margins, and choose a quality preset. Balanced is a good default for most files.
          </li>
          <li>
            <strong>Choose one PDF or separate PDFs.</strong> Keep “Separate PDFs” off to
            combine everything into one document. Turn it on to get one PDF per image, packed
            in a ZIP file.
          </li>
          <li>
            <strong>Press Finish.</strong> The PDF is built in your browser and downloads
            straight away. Select only the pages you need first if you do not want the whole
            set.
          </li>
        </ol>

        <h2>Why use this images to PDF converter</h2>
        <ul>
          <li>
            <strong>Free, with no account.</strong> There is no sign-up, no trial and no daily
            limit. Open the page and convert.
          </li>
          <li>
            <strong>No upload.</strong> Every step runs inside your browser tab. No file is
            sent to a server, so there is no upload time and no server size limit.
          </li>
          <li>
            <strong>Private by design.</strong> No copy of your documents is stored anywhere
            else. That matters for ID cards, bank statements and medical papers.
          </li>
          <li>
            <strong>No watermark.</strong> The PDF is clean and ready to print or submit.
          </li>
          <li>
            <strong>Works in your browser.</strong> It runs on Android, iPhone and desktop in
            Chrome, Safari, Edge and Firefox. Nothing to install.
          </li>
          <li>
            <strong>Sharp pages.</strong> Each image is embedded at up to 2400 px on the long
            edge, which is sharp enough for A4 printing while keeping the file size
            reasonable.
          </li>
        </ul>

        <h2>Page size, margins and orientation options</h2>
        <p>
          <strong>Paper size:</strong> A4 is the standard in India, Europe and most of Asia.
          Letter is common in the United States. If you will print on a home printer, pick
          the paper already loaded in the tray. The tool scales each photo to fit the page
          without cutting its edges.
        </p>
        <p>
          <strong>Orientation:</strong> Auto keeps wide photos wide and tall scans tall, which
          avoids white bands at the side. Use Portrait for forms and resume-style documents,
          and Landscape for slides and group photos.
        </p>
        <p>
          <strong>Margin:</strong> A small margin keeps text and borders safe when a printer
          trims the page. No margin gives a full-bleed look for photo albums.
        </p>
        <p>
          <strong>Quality:</strong> Higher quality keeps more detail for small print, at the
          cost of a larger file. For quick sharing, the lower setting is enough.
        </p>

        <section className="guide-faq" aria-labelledby="images-pdf-faq">
          <h2 id="images-pdf-faq">Images to PDF FAQ</h2>
          <div className="faq" style={{ marginTop: 6 }}>
            {faq.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="related-tools">
          <h2 id="related-tools">Related tools</h2>
          <p>
            Need a different job done? These free tools run in the same private, in-browser
            way, and none of them uploads your files.
          </p>
          <ul className="guide-related">
            {related.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link> — {item.text}
              </li>
            ))}
          </ul>
          <p>
            Or <Link href="/tools">browse all free PDF tools</Link> to see everything
            MultiWork offers.
          </p>
        </section>
      </article>
    </div>
  );
}

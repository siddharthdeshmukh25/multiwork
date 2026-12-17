import Link from 'next/link';

/**
 * SEO article + animated explainer for the image-to-PDF tool pages.
 * The animation is pure CSS/SVG so it loads fast and needs no video file.
 */
export default function ImagesToPdfGuide() {
  return (
    <div className="imgpdf-guide">
      <section className="guide-video" aria-labelledby="guide-video-title">
        <div className="guide-video-copy">
          <span className="guide-kicker">Animated guide · 15 seconds</span>
          <h2 id="guide-video-title">See how images become a PDF</h2>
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

        <div className="guide-stage" role="img" aria-label="Animation: three photos drop into a PDF page, the page size changes, and a finished PDF downloads">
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
        <header>
          <span className="guide-kicker">Full guide</span>
          <h2>How to convert images to PDF (free, private, no upload)</h2>
          <p className="guide-lead">
            A PDF keeps photos and scans in one file that opens the same way on every phone,
            laptop and printer. Our free image to PDF converter turns JPG, PNG and WebP
            pictures into a single, print-ready PDF in seconds. It works fully in your browser,
            so your files stay on your device.
          </p>
        </header>

        <h3>Why convert photos to a PDF?</h3>
        <p>
          Photos are great for cameras, but they are awkward for documents. When you email
          six separate pictures, the receiver has to open them one by one, and the order can
          get mixed up. A PDF turns those pictures into numbered pages with one file name
          and one download link. It also fixes the page size, so a form or certificate
          prints at the same width on every printer.
        </p>
        <ul>
          <li>
            <strong>University and exam forms:</strong> attach marksheets, ID cards and
            signatures as one PDF instead of loose JPG files.
          </li>
          <li>
            <strong>Office and government work:</strong> scan bills, receipts and KYC
            documents and send them as one clean file.
          </li>
          <li>
            <strong>Photo albums and portfolios:</strong> collect event photos or design
            samples into a shareable PDF.
          </li>
          <li>
            <strong>Printing and archiving:</strong> keep old scans in a format that will
            still open years from now.
          </li>
        </ul>

        <h3>Step-by-step: images to PDF in a Canva-style editor</h3>
        <ol>
          <li>
            <strong>Add your images.</strong> Drop JPG, PNG or WebP files into the editor,
            or click the upload box to pick them from your phone or computer. You can drag
            files in from a folder too.
          </li>
          <li>
            <strong>Set the page order.</strong> Drag cards to move a page, or use the sort
            menu to arrange pages by name (A–Z or Z–A). Select cards with their checkboxes
            and use the toolbar to rotate left, rotate right or delete.
          </li>
          <li>
            <strong>Pick paper size and layout.</strong> Choose A4, Letter, Legal or another
            paper size. Set orientation to Auto so each page follows its photo, or force
            portrait or landscape. Then pick margins — from no margin up to wide margins —
            and a quality preset.
          </li>
          <li>
            <strong>Decide between one PDF or separate PDFs.</strong> Keep “Separate PDFs”
            off to combine everything into one document. Turn it on to get one PDF per image,
            packed in a ZIP file.
          </li>
          <li>
            <strong>Press Finish.</strong> The PDF is built in your browser and downloads
            straight away. Select only the pages you need first if you do not want the whole
            set.
          </li>
        </ol>

        <h3>Image to PDF settings that matter</h3>
        <p>
          <strong>Paper size:</strong> A4 is the standard in India, Europe and most of Asia.
          Letter is common in the United States. If you will print on a home printer, pick
          the paper already loaded in the tray — the tool scales each photo to fit without
          cutting edges.
        </p>
        <p>
          <strong>Orientation:</strong> Auto keeps wide photos wide and tall scans tall,
          which avoids white bands at the side. Use Portrait for forms and resume-style
          documents; use Landscape for slides and group photos.
        </p>
        <p>
          <strong>Margin:</strong> A small margin keeps text and borders safe when a printer
          trims the page. No margin gives a full-bleed look for photo albums.
        </p>
        <p>
          <strong>Quality:</strong> The Balanced preset is best for most files. Higher
          quality keeps more detail for small print, at the cost of a larger file.
        </p>

        <h3>Tips to get a clean, small PDF</h3>
        <ul>
          <li>Rename images with numbers before uploading (01, 02, 03) and sort by name.</li>
          <li>Scan documents straight and in good light — a dark, tilted scan makes bigger files.</li>
          <li>Crop screenshots before you add them so each page stays readable.</li>
          <li>Need the reverse? Use <Link href="/tools/pdf-to-images">PDF to Images</Link> to turn PDF pages back into JPG or PNG.</li>
          <li>Combining with an existing report? Use <Link href="/tools/merge-pdf">Merge PDF</Link> to join the new PDF with other files.</li>
          <li>Want page numbers on a long document? Try <Link href="/tools/page-numbers">Add Page Numbers</Link>.</li>
        </ul>

        <h3>Privacy and quality: what happens on your device</h3>
        <p>
          Every step — reading the image, rotating it, laying out the page and writing the
          PDF — happens inside your browser tab. No file is sent to a server, so there is no
          upload time, no size limit from a server, and no copy of your documents left
          behind. That matters for ID cards, bank statements and medical papers. There is
          no account, no watermark and no daily limit. Each image is embedded at up to
          2400 px on the long edge, which is sharp enough for A4 printing while keeping
          file size reasonable.
        </p>

        <h3>Frequently searched questions</h3>
        <p>
          <strong>Is this image to PDF converter free?</strong> Yes, it is free with no
          sign-up and no watermark. <strong>Can I convert more than one image at a time?</strong>{' '}
          Yes, add as many as you like and they become pages in one PDF.{' '}
          <strong>Does it work on mobile?</strong> Yes, it runs in Chrome, Safari, Edge and
          Firefox on Android, iPhone and desktop. <strong>Which formats are supported?</strong>{' '}
          JPG, JPEG, PNG and WebP. <strong>Can I change a page after adding it?</strong> Yes,
          rotate or delete any page from its card or the top toolbar before you press Finish.
        </p>
      </article>
    </div>
  );
}

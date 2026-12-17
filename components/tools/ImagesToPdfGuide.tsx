import Link from 'next/link';
import AdSlot from '@/components/AdSlot';
import { toolBySlug } from '@/lib/tools';
import ImagesToPdfDemo from './ImagesToPdfDemo';

/**
 * Demo, how-to, FAQ and related tools for the image-to-PDF tool pages.
 * The demo is a small looping animation built with DOM and SVG.
 */
const related = [
  {
    href: '/tools/jpg-to-pdf',
    label: 'JPG to PDF',
    text: 'Turn phone photos and scans into a PDF, page by page.',
  },
  {
    href: '/tools/merge-pdf',
    label: 'Merge PDF',
    text: 'Join several PDF files in the order you choose.',
  },
  {
    href: '/tools/split-pdf',
    label: 'Split PDF',
    text: 'Cut one PDF into single pages or custom ranges.',
  },
  {
    href: '/tools/pdf-to-images',
    label: 'PDF to images',
    text: 'Export each PDF page as a JPG or PNG picture.',
  },
  {
    href: '/tools/page-numbers',
    label: 'Page numbers',
    text: 'Number the pages of a long document in any corner.',
  },
  {
    href: '/tools/watermark',
    label: 'Watermark',
    text: 'Stamp a name or label on every page before sharing.',
  },
];

const howTo = [
  {
    title: 'Choose Files',
    text: 'Click Choose Files or drop photos into the box. The editor opens with your images as pages in order.',
  },
  {
    title: 'Arrange pages',
    text: 'Drag cards to change the order, or use the Page order menu to sort by name. Rotate or delete pages with the toolbar buttons.',
  },
  {
    title: 'Page size and orientation',
    text: 'Pick A4 Standard, US Letter, US Legal or Match each image. Keep orientation on Auto, or force Portrait or Landscape.',
  },
  {
    title: 'Margins and quality',
    text: 'Select No margins, Small margins or Big margins. Set Image quality to Smaller file, Balanced or Max detail.',
  },
  {
    title: 'One PDF or separate files',
    text: 'Merge into one PDF is checked by default. Uncheck it to get a separate PDF for each image, packed into one ZIP file.',
  },
  {
    title: 'Click Convert',
    text: 'Click Convert (the button shows your page count, such as Convert 3 images). When the PDF is ready, click Download.',
  },
];

const reasons = [
  {
    title: 'Real paper sizes',
    text: 'Use A4, US Letter, US Legal, or let each page match the image shape. No cropped edges.',
  },
  {
    title: 'Three quality presets',
    text: 'Smaller file fits photos to 1500 px on the long edge, Balanced to 2400 px and Max detail to 3200 px.',
  },
  {
    title: 'Fix pages first',
    text: 'Rotate sideways scans, delete pages you do not need and set the order before the PDF is built.',
  },
  {
    title: 'Separate files when needed',
    text: 'Uncheck Merge into one PDF to download one file per image in a single ZIP.',
  },
];

const options = [
  {
    title: 'Orientation',
    text: 'Auto follows each photo, so wide shots stay wide and tall scans stay tall. Portrait and Landscape force every page to the same shape.',
  },
  {
    title: 'Page size',
    text: 'A4 suits India, Europe and most of Asia. Letter is common in the US. Match each image makes the page the exact size of the picture.',
  },
  {
    title: 'Margins',
    text: 'No margins gives an edge-to-edge look for photo sets. Small or Big margins keep text and borders safe when a printer trims the sheet.',
  },
  {
    title: 'Image quality',
    text: 'Smaller file is quick to share. Balanced suits most A4 printing. Max detail keeps the most resolution for small print.',
  },
];

const faqLabels: Record<string, string> = {
  'Is this images to PDF converter free?': 'Is this converter free?',
  'Are my images uploaded to a server?': 'Where are my images processed?',
  'Can I reorder or rotate pages before converting?': 'Can I reorder or rotate pages?',
  'How many images can I add to one PDF?': 'How many images can I add?',
  'Does it work on mobile phones and tablets?': 'Does it work on phones and tablets?',
  'Which image formats can I convert to PDF?': 'Which image formats can I use?',
  'Can I create separate PDFs instead of one file?': 'Can I get separate PDFs?',
};

export default function ImagesToPdfGuide({ slug = 'images-to-pdf' }: { slug?: string }) {
  const tool = toolBySlug(slug);
  const faq = tool?.faq ?? [];

  return (
    <div className="imgpdf-guide">
      <section className="guide-demo" aria-labelledby="guide-demo-title">
        <div className="guide-demo-copy">
          <h2 id="guide-demo-title">See how it works</h2>
          <p>
            Three photos go in, one PDF comes out. This is the same flow you get in the editor
            above.
          </p>
          <ol className="demo-steps">
            <li>
              <span className="n">1</span>
              <div>
                <strong>Choose Files</strong>
                <p>Pick JPG, PNG or WebP photos from your device.</p>
              </div>
            </li>
            <li>
              <span className="n">2</span>
              <div>
                <strong>Arrange pages</strong>
                <p>Drag to reorder, rotate, or sort by file name.</p>
              </div>
            </li>
            <li>
              <span className="n">3</span>
              <div>
                <strong>Click Convert</strong>
                <p>Set page size, orientation and margins, then download.</p>
              </div>
            </li>
          </ol>
        </div>

        <div className="guide-demo-stage">
          <ImagesToPdfDemo />
        </div>
      </section>

      <div className="guide-sections">
        <article className="guide-block" aria-labelledby="guide-howto-title">
          <h2 id="guide-howto-title">How to convert images to PDF</h2>
          <p className="guide-block-intro">
            Six steps from a camera roll to a finished document. Every label below matches the
            buttons and menus in the editor.
          </p>
          <ol className="howto-grid">
            {howTo.map((step, index) => (
              <li key={step.title} className="howto-card">
                <span className="howto-num">{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </article>

        <div className="ad-row ad-row-guide">
          <AdSlot slot={`guide-${slug}-a`} />
        </div>

        <section className="guide-block" aria-labelledby="guide-why-title">
          <h2 id="guide-why-title">Why use this converter</h2>
          <div className="why-grid">
            {reasons.map((item) => (
              <div key={item.title} className="why-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="guide-block" aria-labelledby="guide-options-title">
          <h2 id="guide-options-title">Page size, margins and orientation</h2>
          <div className="option-grid">
            {options.map((item) => (
              <div key={item.title} className="option-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="ad-row ad-row-guide">
          <AdSlot slot={`guide-${slug}-b`} />
        </div>

        <section className="guide-block" aria-labelledby="images-pdf-faq">
          <h2 id="images-pdf-faq">Images to PDF FAQ</h2>
          <div className="faq guide-faq">
            {faq.map((item) => (
              <details key={item.q}>
                <summary>{faqLabels[item.q] ?? item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="guide-block" aria-labelledby="related-tools">
          <h2 id="related-tools">Related tools</h2>
          <p className="guide-block-intro">
            Need a different job done? These tools are on the same site and work the same way.
          </p>
          <ul className="guide-related">
            {related.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>
                  <strong>{item.label}</strong>
                  <span>{item.text}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="guide-all-tools">
            <Link href="/tools">Browse all PDF tools</Link>
          </p>
        </section>
      </div>
    </div>
  );
}

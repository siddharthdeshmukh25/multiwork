import type { IconName } from '@/components/Icon';

export type Tool = {
  slug: string;
  name: string;
  navLabel: string;
  short: string;
  heading: string;
  intro: string;
  title: string;
  description: string;
  keywords: string[];
  icon: IconName;
  kind: 'image' | 'pdf' | 'image+pdf';
  accepts: string;
  steps: [string, string, string];
  faq: { q: string; a: string }[];
  popular?: boolean;
};

export const SITE_URL = 'https://www.multiwork.in';
export const SITE_NAME = 'MultiWork';

export const tools: Tool[] = [
  {
    slug: 'images-to-pdf',
    name: 'Images to PDF',
    navLabel: 'Images to PDF',
    short: 'Combine JPG, PNG and WebP photos into one clean, print-ready PDF.',
    heading: 'Convert images to PDF',
    intro:
      'Turn photos, scans or screenshots into one PDF. Choose the paper size, orientation and margins, reorder the pages, then download.',
    title: 'Images to PDF — Convert JPG, PNG & WebP Free',
    description:
      'Convert images to PDF free with no upload. Combine JPG, PNG or WebP photos into one clean, print-ready file in seconds. Set size and margins, download.',
    keywords: ['images to pdf', 'jpg to pdf', 'png to pdf', 'webp to pdf', 'photo to pdf', 'convert images to pdf online free'],
    icon: 'image',
    kind: 'image',
    accepts: 'image/jpeg,image/png,image/webp',
    steps: [
      'Click Choose Files and pick the photos or screenshots you want in the PDF.',
      'Drag pages into order, then choose page size, orientation, margins and quality.',
      'Click Convert to PDF and download the file.',
    ],
    faq: [
      {
        q: 'Is this images to PDF converter free?',
        a: 'Yes. It is free with no account, no trial and no watermark. There is no daily limit and no paid plan.',
      },
      {
        q: 'Are my images uploaded to a server?',
        a: 'No. The images are read and assembled into a PDF inside your browser tab, so nothing is sent to us and nothing is stored afterwards.',
      },
      {
        q: 'Can I reorder or rotate pages before converting?',
        a: 'Yes. Drag page cards to change the order, or sort them by name. Use the Rotate left, Rotate right and Delete selected buttons in the toolbar, or the buttons on each card, before you click Convert.',
      },
      {
        q: 'How many images can I add to one PDF?',
        a: 'As many as your device memory can handle. There is no fixed limit, and very large photos are scaled to a sensible print resolution automatically to keep the PDF small.',
      },
      {
        q: 'Does it work on mobile phones and tablets?',
        a: 'Yes. The editor runs in Chrome, Safari, Edge and Firefox on Android, iPhone, iPad and desktop. You can pick images from the camera roll or gallery.',
      },
      {
        q: 'Which image formats can I convert to PDF?',
        a: 'JPG, PNG and WebP. Each image is drawn to a canvas, rotation is applied, and the result is saved as a JPEG page for the PDF. Transparent areas become white. The Image quality menu sets the long-edge limit: Smaller file uses 1500 px, Balanced uses 2400 px and Max detail uses 3200 px.',
      },
      {
        q: 'Can I create separate PDFs instead of one file?',
        a: 'Yes. The Merge into one PDF checkbox is checked by default. Uncheck it to get a separate PDF for each image, packed into a single ZIP download.',
      },
    ],
    popular: true,
  },
  {
    slug: 'jpg-to-pdf',
    name: 'JPG to PDF',
    navLabel: 'JPG to PDF',
    short: 'Turn phone photos and document scans into a single PDF, page by page.',
    heading: 'JPG to PDF',
    intro:
      'The quickest route from camera roll to document. Add your JPG photos, arrange the order and export one PDF with consistent page sizes — ideal for receipts, ID copies and university submissions.',
    title: 'JPG to PDF — Convert Photos to PDF Online Free',
    description:
      'Turn JPG photos into a PDF online, free and without watermarks. Arrange pages, pick A4 or Letter, and download a clean document from your phone or computer.',
    keywords: ['jpg to pdf', 'jpeg to pdf', 'photo to pdf', 'convert jpg to pdf online'],
    icon: 'jpg',
    kind: 'image',
    accepts: 'image/jpeg',
    steps: [
      'Select the JPG photos from your phone or computer.',
      'Reorder the pages so the document reads correctly.',
      'Create the PDF and save it to your device.',
    ],
    faq: [
      {
        q: 'Will the photos lose quality?',
        a: 'Each photo is embedded at up to 2400 px on the long edge, which is more than enough for A4 printing while keeping the PDF a reasonable size.',
      },
      {
        q: 'Can I mix portrait and landscape photos?',
        a: 'Yes. Set the orientation to Auto and each page follows its photo, or force everything to portrait or landscape.',
      },
    ],
    popular: true,
  },
  {
    slug: 'merge-pdf',
    name: 'Merge PDF',
    navLabel: 'Merge PDF',
    short: 'Join several PDF files into one document, in the order you choose.',
    heading: 'Merge PDF files',
    intro:
      'Combine reports, contracts or scanned chapters into a single file. Add the PDFs, move them into the right order and merge — page sizes and quality are preserved exactly.',
    title: 'Merge PDF — Combine PDF Files Online Free',
    description:
      'Merge two or more PDF files into one document for free. Drag files into order and combine them in your browser — no uploads, no watermark, no page limit.',
    keywords: ['merge pdf', 'combine pdf', 'join pdf files', 'pdf merger online free'],
    icon: 'merge',
    kind: 'pdf',
    accepts: 'application/pdf',
    steps: [
      'Add two or more PDF files to the list.',
      'Use the arrows to set the order they will appear in.',
      'Merge and download the combined document.',
    ],
    faq: [
      {
        q: 'Does merging change the pages?',
        a: 'No. Pages are copied as they are, including their original size, orientation and embedded images.',
      },
      {
        q: 'Can I merge password-protected PDFs?',
        a: 'Files that need a password to open cannot be read in the browser. Remove the password first, then merge.',
      },
    ],
    popular: true,
  },
  {
    slug: 'split-pdf',
    name: 'Split PDF',
    navLabel: 'Split PDF',
    short: 'Cut one PDF into separate files or custom page ranges.',
    heading: 'Split a PDF',
    intro:
      'Break a long document into smaller pieces. Choose one file per page, or type ranges like 1-3, 4-6 and get a tidy ZIP with every part named after its pages.',
    title: 'Split PDF — Separate Pages & Ranges Free',
    description:
      'Split a PDF into single pages or custom ranges online for free. Download the results as a ZIP, processed entirely in your browser.',
    keywords: ['split pdf', 'separate pdf pages', 'split pdf into ranges', 'pdf splitter'],
    icon: 'split',
    kind: 'pdf',
    accepts: 'application/pdf',
    steps: [
      'Add the PDF you want to divide.',
      'Pick one file per page or enter your own page ranges.',
      'Download the ZIP with all the new files.',
    ],
    faq: [
      {
        q: 'How do I write page ranges?',
        a: 'Separate pages with commas and ranges with a dash, for example 1-3, 5, 8-10. Each range becomes its own PDF in the ZIP.',
      },
      {
        q: 'Do the split files keep their bookmarks?',
        a: 'Page content and quality are kept; document-level bookmarks and form fields are not carried across a split.',
      },
    ],
  },
  {
    slug: 'extract-pages',
    name: 'Extract PDF pages',
    navLabel: 'Extract pages',
    short: 'Keep only the pages you need in a brand-new PDF.',
    heading: 'Extract pages from a PDF',
    intro:
      'Pull the useful pages out of a long report without touching the rest. Enter the pages you want in the order you want them and save a new, smaller PDF.',
    title: 'Extract Pages from PDF — Free Online Tool',
    description:
      'Extract selected pages from any PDF into a new document, free and in your browser. Enter pages or ranges and download the result instantly.',
    keywords: ['extract pdf pages', 'save pages from pdf', 'pdf page extractor'],
    icon: 'extract',
    kind: 'pdf',
    accepts: 'application/pdf',
    steps: [
      'Add the source PDF.',
      'Type the pages you want, for example 2, 4-6.',
      'Extract and download the new document.',
    ],
    faq: [
      {
        q: 'Can the same page appear twice?',
        a: 'Yes. Listing a page twice keeps it twice, which is handy when you need a duplicate section.',
      },
      {
        q: 'Does the page order change?',
        a: 'Pages come out in the order you typed them, not in the original order, so you can rearrange while extracting.',
      },
    ],
  },
  {
    slug: 'remove-pages',
    name: 'Remove PDF pages',
    navLabel: 'Remove pages',
    short: 'Delete blank or unwanted pages and save the rest.',
    heading: 'Remove pages from a PDF',
    intro:
      'Get rid of blank scans, cover sheets or pages you should not share. List the pages to remove and download a PDF with everything else intact.',
    title: 'Remove Pages from PDF — Delete Pages Free',
    description:
      'Delete pages from a PDF online for free. Enter the pages to remove and download a clean copy, processed locally with no uploads.',
    keywords: ['remove pdf pages', 'delete pages from pdf', 'pdf page remover'],
    icon: 'remove',
    kind: 'pdf',
    accepts: 'application/pdf',
    steps: [
      'Add the PDF that needs trimming.',
      'Enter the pages to delete, for example 1, 4-5.',
      'Remove them and download the cleaned file.',
    ],
    faq: [
      {
        q: 'What happens if I remove every page?',
        a: 'A PDF must keep at least one page, so the tool stops and asks you to leave one page in place.',
      },
      {
        q: 'Is the original file changed?',
        a: 'No. The original on your device is never modified; you download a new file.',
      },
    ],
  },
  {
    slug: 'rotate-pdf',
    name: 'Rotate PDF pages',
    navLabel: 'Rotate PDF',
    short: 'Fix sideways scans and turn pages a quarter turn at a time.',
    heading: 'Rotate PDF pages',
    intro:
      'Scanned upside down or sideways? Rotate every page or just the ones that need it, then download a PDF that opens the right way round in any viewer.',
    title: 'Rotate PDF — Turn Pages Online Free',
    description:
      'Rotate PDF pages online for free. Rotate all pages or a selection by 90, 180 or 270 degrees and download the corrected PDF instantly.',
    keywords: ['rotate pdf', 'rotate pdf pages', 'fix sideways pdf', 'turn pdf page'],
    icon: 'rotate',
    kind: 'pdf',
    accepts: 'application/pdf',
    steps: [
      'Add the PDF with the sideways pages.',
      'Choose the angle and, if needed, the pages.',
      'Rotate and download the fixed document.',
    ],
    faq: [
      {
        q: 'Can I rotate only some pages?',
        a: 'Yes. Leave the page field empty to rotate everything, or list pages such as 1, 3-5 to rotate only those.',
      },
      {
        q: 'Does rotating reduce quality?',
        a: 'No. Rotation changes the page orientation flag, so text and images stay exactly as they were.',
      },
    ],
  },
  {
    slug: 'page-numbers',
    name: 'Add page numbers',
    navLabel: 'Page numbers',
    short: 'Stamp clean page numbers in any corner of your document.',
    heading: 'Add page numbers to a PDF',
    intro:
      'Number a document before printing or sending it. Choose the position, start number and style — plain digits or “Page 3 of 12” — and every page is stamped in a real, selectable font.',
    title: 'Add Page Numbers to PDF — Free Online',
    description:
      'Add page numbers to a PDF in any corner, with custom start number and “Page X of Y” style. Free, watermark-free and done in your browser.',
    keywords: ['add page numbers to pdf', 'pdf page numbers', 'number pdf pages'],
    icon: 'number',
    kind: 'pdf',
    accepts: 'application/pdf',
    steps: [
      'Add the PDF that needs numbering.',
      'Pick a corner, a style and the first number.',
      'Apply and download the numbered document.',
    ],
    faq: [
      {
        q: 'Are the numbers real text?',
        a: 'Yes. They are drawn with an embedded standard font, so they can be selected, searched and printed sharply.',
      },
      {
        q: 'Can I skip the cover page?',
        a: 'Set the pages field to something like 2-999 and the first page stays unnumbered.',
      },
    ],
  },
  {
    slug: 'watermark',
    name: 'Add watermark',
    navLabel: 'Watermark',
    short: 'Put a text watermark across every page — draft, confidential, your name.',
    heading: 'Add a watermark to a PDF',
    intro:
      'Mark a document before it leaves your hands. Write your text, set the size, opacity and angle, and the watermark is placed on top of every page or only the pages you choose.',
    title: 'Add Watermark to PDF — Free Text Watermark',
    description:
      'Add a text watermark to your PDF with custom size, colour, opacity and rotation. Free, no sign-up, processed entirely on your device.',
    keywords: ['add watermark to pdf', 'pdf watermark', 'confidential watermark pdf'],
    icon: 'watermark',
    kind: 'pdf',
    accepts: 'application/pdf',
    steps: [
      'Add the PDF you want to mark.',
      'Type the watermark text and adjust size, angle and opacity.',
      'Apply and download the watermarked file.',
    ],
    faq: [
      {
        q: 'Can the watermark be removed later?',
        a: 'It is drawn into the page content, so it is not a separate layer that can simply be switched off.',
      },
      {
        q: 'Can I watermark only some pages?',
        a: 'Yes. Enter pages such as 1, 3-5, or leave the field empty to cover every page.',
      },
    ],
  },
  {
    slug: 'pdf-to-images',
    name: 'PDF to images',
    navLabel: 'PDF to images',
    short: 'Export each page as a sharp PNG or JPG, ready to share.',
    heading: 'Convert PDF pages to images',
    intro:
      'Turn pages into pictures for slides, chat or a website. Pick the resolution and format, and download a ZIP with one image per page named in order.',
    title: 'PDF to Images — Convert PDF to JPG or PNG Free',
    description:
      'Convert PDF pages to high-quality PNG or JPG images online. Choose the resolution and download all pages as a ZIP, free and without uploads.',
    keywords: ['pdf to image', 'pdf to jpg', 'pdf to png', 'convert pdf pages to images'],
    icon: 'pdf-images',
    kind: 'pdf',
    accepts: 'application/pdf',
    steps: [
      'Add the PDF you want as pictures.',
      'Choose PNG or JPG and the output resolution.',
      'Render the pages and download the ZIP.',
    ],
    faq: [
      {
        q: 'What resolution should I choose?',
        a: '150 DPI is fine for screens and chat, 200 DPI suits most printing, and 300 DPI is best for scanning-quality archives.',
      },
      {
        q: 'Why a ZIP instead of separate files?',
        a: 'Browsers block a burst of automatic downloads, so all pages arrive in one ZIP named after your file.',
      },
    ],
    popular: true,
  },
];

export const toolBySlug = (slug: string) => tools.find((t) => t.slug === slug);

export const popularTools = tools.filter((t) => t.popular);

export function relatedTools(slug: string, count = 3): Tool[] {
  const current = toolBySlug(slug);
  const others = tools.filter((t) => t.slug !== slug);
  if (!current) return others.slice(0, count);
  const sameKind = others.filter((t) => t.kind === current.kind);
  const rest = others.filter((t) => t.kind !== current.kind);
  return [...sameKind, ...rest].slice(0, count);
}

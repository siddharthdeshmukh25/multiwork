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
  steps: string[];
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
    short: 'Turn JPG, PNG or WebP photos into one neat PDF in seconds.',
    heading: 'Convert images to PDF',
    intro:
      'Turn photos, scans or screenshots into one PDF. Choose the paper size, orientation and margins, reorder the pages, then download.',
    title: 'Images to PDF — Convert JPG, PNG & WebP Free',
    description:
      'Convert JPG, PNG or WebP photos into one clean PDF right in your browser. Set page size and margins, then download. Free, no upload and no watermark.',
    keywords: [
      'images to pdf',
      'jpg to pdf',
      'png to pdf',
      'webp to pdf',
      'photo to pdf',
      'convert images to pdf free',
      'image to pdf converter',
      'combine images to pdf',
      'pictures to pdf',
      'image to pdf no upload',
    ],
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
    short: 'Make a single PDF from phone photos, receipts and scans.',
    heading: 'JPG to PDF',
    intro:
      'The quickest route from camera roll to document. Add your JPG photos, arrange the order and export one PDF with consistent page sizes — ideal for receipts, ID copies and university submissions.',
    title: 'JPG to PDF — Turn Photos Into a PDF Free',
    description:
      'Turn JPG photos, receipts and scans into one PDF. Pick A4 or Letter, arrange the pages and download. Free, private, no upload and no watermark.',
    keywords: [
      'jpg to pdf',
      'jpeg to pdf',
      'photo to pdf',
      'jpg to pdf converter',
      'convert jpg to pdf free',
      'jpg to pdf online',
      'photos to pdf',
      'receipt to pdf',
      'jpg to pdf no upload',
      'jpg to pdf no watermark',
    ],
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
    short: 'Join two or more PDF files into one, in the order you pick.',
    heading: 'Merge PDF files',
    intro:
      'Combine reports, contracts or scanned chapters into one file. Add your PDFs, drag them into order, check the live page preview and merge. Pages keep their original size and quality.',
    title: 'Merge PDF — Combine PDF Files Free, No Upload',
    description:
      'Merge two or more PDF files into one free. Drag to reorder, preview every page and download. Runs in your browser with no upload, no sign-up and no watermark.',
    keywords: [
      'merge pdf',
      'combine pdf',
      'join pdf',
      'merge pdf files',
      'pdf merger',
      'merge pdf online',
      'combine pdf files free',
      'join pdf files',
      'pdf combiner',
      'merge multiple pdf',
      'merge pdf no upload',
      'pdf merge tool',
    ],
    icon: 'merge',
    kind: 'pdf',
    accepts: 'application/pdf',
    steps: [
      'Add two or more PDF files to the canvas.',
      'Drag files into order and check the live page preview.',
      'Click Merge and download the single combined PDF.',
    ],
    faq: [
      {
        q: 'Is this Merge PDF tool free?',
        a: 'Yes. Merging PDF files is free with no account, no watermark and no daily limit. There is no paid plan and no file size purchase.',
      },
      {
        q: 'Are my PDFs uploaded to a server?',
        a: 'No. Every PDF is opened, copied and joined inside your browser tab. Nothing is sent to a server, and nothing is stored after you close the tab.',
      },
      {
        q: 'How many PDFs can I merge at once?',
        a: 'As many as your device memory can handle. There is no fixed limit. The editor shows preview images for the first 12 pages of each file, but the merged PDF keeps every page of every file.',
      },
      {
        q: 'Does merging reduce quality or change page size?',
        a: 'No. Pages are copied as they are, including their original size, orientation, text and embedded images. A landscape page stays landscape next to a portrait page.',
      },
      {
        q: 'Can I change the order of files before merging?',
        a: 'Yes. Drag file cards into any order, select a file and use Move earlier or Move later, or sort the list by file name. Switch to Live PDF pages to see the new order straight away.',
      },
      {
        q: 'Can I merge password-protected PDFs?',
        a: 'Files that need a password to open cannot be read in the browser. Remove the password first, then add the file again.',
      },
      {
        q: 'Does Merge PDF work on phones and tablets?',
        a: 'Yes. The full-screen editor works in Chrome, Safari, Edge and Firefox on Android, iPhone, iPad and desktop. Tap cards to select them and use the buttons to reorder.',
      },
    ],
    popular: true,
  },
  {
    slug: 'split-pdf',
    name: 'Split PDF',
    navLabel: 'Split PDF',
    short: 'Cut one PDF into single pages or custom page ranges.',
    heading: 'Split a PDF',
    intro:
      'Break a long document into smaller pieces. Choose one file per page, or type ranges like 1-3, 4-6 and get a tidy ZIP with every part named after its pages.',
    title: 'Split PDF — Separate Pages & Ranges Free',
    description:
      'Split a PDF into single pages or custom ranges like 1-3, 4-6. Download a ZIP with every part named after its pages. Free, no upload and no watermark.',
    keywords: [
      'split pdf',
      'pdf splitter',
      'split pdf into pages',
      'separate pdf pages',
      'cut pdf',
      'split pdf online',
      'split pdf free',
      'pdf page splitter',
      'divide pdf',
      'split pdf no upload',
    ],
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
      'Keep only the pages you need from any PDF. Type page numbers or ranges like 2, 4-6 and download a new file. Free, no upload and no watermark.',
    keywords: [
      'extract pdf pages',
      'pdf page extractor',
      'extract pages from pdf',
      'select pages from pdf',
      'pull pages from pdf',
      'copy pages from pdf',
      'extract pdf page range',
      'pdf extract online',
      'extract pdf no upload',
      'extract pdf pages free',
    ],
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
    short: 'Delete blank or unwanted pages and keep the rest.',
    heading: 'Remove pages from a PDF',
    intro:
      'Get rid of blank scans, cover sheets or pages you should not share. List the pages to remove and download a PDF with everything else intact.',
    title: 'Remove Pages from PDF — Delete Pages Free',
    description:
      'Delete blank, duplicate or unwanted pages from a PDF. Enter page numbers like 1, 4-5 and download a clean copy. Free, private, no upload and no watermark.',
    keywords: [
      'remove pdf pages',
      'delete pages from pdf',
      'pdf page remover',
      'remove blank pages from pdf',
      'delete pdf pages',
      'remove unwanted pages',
      'remove pdf pages online',
      'trim pdf pages',
      'delete pdf page free',
      'remove pdf pages no upload',
    ],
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
    title: 'Rotate PDF Online — Fix Sideways Pages Fast',
    description:
      'Rotate PDF pages online for free. Turn all pages or a selection by 90, 180 or 270 degrees and download in seconds. No upload, no sign-up and no watermark.',
    keywords: [
      'rotate pdf',
      'rotate pdf pages',
      'rotate pdf online',
      'turn pdf pages',
      'fix sideways pdf',
      'rotate pdf 90 degrees',
      'rotate pdf 180',
      'flip pdf pages',
      'rotate scanned pdf',
      'rotate pdf free',
    ],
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
    title: 'Add Page Numbers to PDF — Free Online Tool',
    description:
      'Add page numbers to any PDF corner with your own start number or “Page X of Y” style. Free, watermark-free, real selectable text and no upload required.',
    keywords: [
      'add page numbers to pdf',
      'pdf page numbers',
      'number pdf pages',
      'insert page numbers in pdf',
      'page x of y pdf',
      'stamp page numbers',
      'pdf page numbering',
      'number pages in pdf online',
      'add page numbers free',
      'pdf page numbers no upload',
    ],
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
    short: 'Put a text watermark on every page — draft, confidential, your name.',
    heading: 'Add a watermark to a PDF',
    intro:
      'Mark a document before it leaves your hands. Write your text, set the size, opacity and angle, and the watermark is placed on top of every page or only the pages you choose.',
    title: 'Add Watermark to PDF — Free Text Watermark',
    description:
      'Add your own text watermark to a PDF. Pick size, colour, opacity and angle, then download. Free, no sign-up and processed fully on your device.',
    keywords: [
      'add watermark to pdf',
      'pdf watermark',
      'watermark pdf online',
      'text watermark pdf',
      'draft watermark pdf',
      'confidential watermark pdf',
      'stamp pdf',
      'mark pdf',
      'watermark pdf free',
      'pdf watermark no upload',
    ],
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
    short: 'Export each PDF page as a sharp JPG or PNG image.',
    heading: 'Convert PDF pages to images',
    intro:
      'Turn pages into pictures for slides, chat or a website. Pick the resolution and format, and download a ZIP with one image per page named in order.',
    title: 'PDF to Images — Convert PDF to JPG or PNG Free',
    description:
      'Convert PDF pages into high-quality JPG or PNG images. Pick the resolution and download every page in one ZIP. Free, private and no upload needed.',
    keywords: [
      'pdf to images',
      'pdf to jpg',
      'pdf to png',
      'convert pdf to image',
      'pdf page to image',
      'save pdf as image',
      'pdf to jpg converter',
      'pdf to png online',
      'export pdf pages as images',
      'pdf to image free',
    ],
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
  {
    slug: 'meesho-label-pdf',
    name: 'Meesho Label Sheet',
    navLabel: 'Meesho Labels',
    short: 'Print Meesho shipping labels 4 per A4 page.',
    heading: 'Print Meesho labels 4 per page',
    intro:
      'Upload your Meesho label PDF and get a clean A4 sheet with four labels per page, ready to print and cut.',
    title: 'Meesho Label PDF — 4 Labels Per A4 Page Free',
    description:
      'Arrange Meesho shipping labels 4 per A4 page and print in one click. Sort by SKU, crop and add notes. Free, private, no upload and no watermark.',
    keywords: [
      'meesho label pdf',
      'meesho shipping label',
      'meesho label 4 per page',
      'print meesho labels',
      'meesho label print sheet',
      'meesho label sheet maker',
      'meesho label pdf free',
      'meesho label pdf no upload',
    ],
    icon: 'meesho',
    kind: 'pdf',
    accepts: 'application/pdf',
    steps: [
      'Choose the Meesho label PDF you downloaded.',
      'Click Make 4-per-page PDF to arrange the labels.',
      'Download the A4 sheet and print it.',
    ],
    faq: [
      {
        q: 'How many Meesho labels fit on one page?',
        a: 'Four labels fit on each A4 page in a 2x2 grid, with small gaps so you can cut them easily.',
      },
      {
        q: 'Are my labels uploaded?',
        a: 'No. The PDF is opened and arranged inside your browser, so nothing is sent to a server.',
      },
    ],
  },
  {
    slug: 'amazon-label-pdf',
    name: 'Amazon Label Sheet',
    navLabel: 'Amazon Labels',
    short: 'Print Amazon shipping labels 4 per A4 page.',
    heading: 'Print Amazon labels 4 per page',
    intro:
      'Upload your Amazon label PDF and get a clean A4 sheet with four labels per page, ready to print and cut.',
    title: 'Amazon Label PDF — 4 Labels Per A4 Page Free',
    description:
      'Arrange Amazon shipping labels 4 per A4 page for easy printing. Sort by SKU, crop and add notes. Free, private, no upload and no watermark.',
    keywords: [
      'amazon label pdf',
      'amazon shipping label',
      'amazon label 4 per page',
      'print amazon labels',
      'amazon label print sheet',
      'amazon label sheet maker',
      'amazon label pdf free',
      'amazon label pdf no upload',
    ],
    icon: 'amazon',
    kind: 'pdf',
    accepts: 'application/pdf',
    steps: [
      'Choose the Amazon label PDF you downloaded.',
      'Click Make 4-per-page PDF to arrange the labels.',
      'Download the A4 sheet and print it.',
    ],
    faq: [
      {
        q: 'How many Amazon labels fit on one page?',
        a: 'Four labels fit on each A4 page in a 2x2 grid, with small gaps so you can cut them easily.',
      },
      {
        q: 'Are my labels uploaded?',
        a: 'No. The PDF is opened and arranged inside your browser, so nothing is sent to a server.',
      },
    ],
  },
  {
    slug: 'flipkart-label-pdf',
    name: 'Flipkart Label Sheet',
    navLabel: 'Flipkart Labels',
    short: 'Print Flipkart shipping labels 4 per A4 page.',
    heading: 'Print Flipkart labels 4 per page',
    intro:
      'Upload your Flipkart label PDF and get a clean A4 sheet with four labels per page, ready to print and cut.',
    title: 'Flipkart Label PDF — 4 Labels Per A4 Page Free',
    description:
      'Arrange Flipkart shipping labels 4 per A4 page for easy printing. Sort by SKU, crop and add notes. Free, private, no upload and no watermark.',
    keywords: [
      'flipkart label pdf',
      'flipkart shipping label',
      'flipkart label 4 per page',
      'print flipkart labels',
      'flipkart label print sheet',
      'flipkart label sheet maker',
      'flipkart label pdf free',
      'flipkart label pdf no upload',
    ],
    icon: 'flipkart',
    kind: 'pdf',
    accepts: 'application/pdf',
    steps: [
      'Choose the Flipkart label PDF you downloaded.',
      'Click Make 4-per-page PDF to arrange the labels.',
      'Download the A4 sheet and print it.',
    ],
    faq: [
      {
        q: 'How many Flipkart labels fit on one page?',
        a: 'Four labels fit on each A4 page in a 2x2 grid, with small gaps so you can cut them easily.',
      },
      {
        q: 'Are my labels uploaded?',
        a: 'No. The PDF is opened and arranged inside your browser, so nothing is sent to a server.',
      },
    ],
  },
  {
    slug: 'word-to-pdf',
    name: 'Word to PDF',
    navLabel: 'Word to PDF',
    short: 'Convert Word DOCX files into clean, print-ready PDFs.',
    heading: 'Convert Word to PDF',
    intro:
      'Upload a Word .docx file and turn it into a PDF. Headings and paragraphs are kept clean, and nothing leaves your device.',
    title: 'Word to PDF — Convert DOCX to PDF Free Online',
    description:
      'Convert Word DOCX files to PDF in your browser. Headings and paragraphs stay clean, with no upload, no sign-up and no watermark.',
    keywords: [
      'word to pdf',
      'docx to pdf',
      'convert word to pdf',
      'word to pdf converter',
      'docx to pdf free',
      'word to pdf online',
      'docx to pdf no upload',
      'word document to pdf',
    ],
    icon: 'word',
    kind: 'pdf',
    accepts: '.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    steps: [
      'Choose the Word .docx file you want to convert.',
      'Click Convert to PDF and wait for the pages to be laid out.',
      'Download the PDF and open it anywhere.',
    ],
    faq: [
      { q: 'Is Word to PDF free?', a: 'Yes. It is free with no account, no watermark and no daily limit.' },
      { q: 'Are my documents uploaded?', a: 'No. The Word file is read and converted inside your browser, so nothing is sent to a server.' },
      { q: 'Can I convert old .doc files?', a: 'This tool reads .docx files. Open older .doc files in Word or Google Docs and save them as .docx first.' },
    ],
  },
  {
    slug: 'pdf-to-word',
    name: 'PDF to Word',
    navLabel: 'PDF to Word',
    short: 'Turn PDF files into editable Word documents.',
    heading: 'Convert PDF to Word',
    intro:
      'Pick a PDF and get an editable Word document. Choose the pages you need, rotate sideways scans, and let OCR read scanned pages in your browser. Opens in Word, Google Docs or any editor.',
    title: 'PDF to Word — Free Editable DOCX Converter with OCR',
    description:
      'Convert PDF to Word free online. Pick pages, rotate scans and read scanned PDFs with OCR to get an editable Word file for Word or Google Docs. No sign-up, no watermark.',
    keywords: [
      'pdf to word',
      'pdf to doc',
      'pdf to docx',
      'convert pdf to word',
      'pdf to word converter',
      'pdf to editable word',
      'pdf to word free',
      'pdf to word online',
      'scanned pdf to word',
      'ocr pdf to word',
      'pdf ocr converter',
      'edit pdf in word',
      'pdf to word without email',
      'convert scanned pdf to editable word',
    ],
    icon: 'word',
    kind: 'pdf',
    accepts: 'application/pdf',
    steps: [
      'Choose the PDF you want to convert to Word and wait for the page previews.',
      'Tap a page to skip or include it, and use the rotate buttons to turn sideways page images upright.',
      'Click Convert to Word. Text pages are copied and scanned pages are read with OCR in your browser.',
      'Download the Word file and edit it in Microsoft Word, Google Docs or any other editor.',
    ],
    faq: [
      { q: 'Is PDF to Word free?', a: 'Yes. It is free with no account, no watermark and no daily limit. You can convert as many PDFs as you like.' },
      { q: 'Are my PDFs uploaded?', a: 'When the tool runs in browser mode, the PDF is read inside your browser and nothing is sent to a server. If the conversion server is enabled, the PDF is uploaded only for the job, kept in memory briefly and deleted right after the Word file is sent back.' },
      { q: 'Can I convert a scanned PDF to Word?', a: 'Yes. Scanned pages have no text layer, so OCR reads the words inside the page image and puts them into the Word file. Clear, straight scans read best, and OCR takes a few seconds per page.' },
      { q: 'How do I edit a PDF in Word?', a: 'Convert the PDF to Word first, open the downloaded file in Word or Google Docs, and change any text you like. Then save it as a .docx file or export it back to PDF.' },
      { q: 'Does OCR work for Hindi or other languages?', a: 'OCR is set up for English pages right now. Other languages need extra language data, so English scans give the best results.' },
      { q: 'Will the Word file have a watermark?', a: 'No. The Word file is clean, with no watermark, no logo and no extra page added.' },
    ],
  },
  {
    slug: 'excel-to-pdf',
    name: 'Excel to PDF',
    navLabel: 'Excel to PDF',
    short: 'Convert Excel XLSX sheets into clean, printable PDF tables.',
    heading: 'Convert Excel to PDF',
    intro:
      'Upload an Excel .xlsx file and get a PDF with every sheet as a landscape table. Column headers repeat on each page.',
    title: 'Excel to PDF — Convert XLSX to PDF Free Online',
    description:
      'Convert Excel XLSX sheets into a printable PDF with tables that keep rows and columns in place. Free, private, no upload and no watermark.',
    keywords: [
      'excel to pdf',
      'xlsx to pdf',
      'convert excel to pdf',
      'excel to pdf converter',
      'spreadsheet to pdf',
      'xlsx to pdf free',
      'excel to pdf online',
      'excel to pdf no upload',
    ],
    icon: 'excel',
    kind: 'pdf',
    accepts: '.xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    steps: [
      'Choose the Excel .xlsx file you want to convert.',
      'Click Convert to PDF and wait for the tables to be drawn.',
      'Download the PDF and print or share it.',
    ],
    faq: [
      { q: 'Is Excel to PDF free?', a: 'Yes. It is free with no account, no watermark and no daily limit.' },
      { q: 'Are my spreadsheets uploaded?', a: 'No. The spreadsheet is read and converted inside your browser, so nothing is sent to a server.' },
      { q: 'Can I convert old .xls files?', a: 'This tool reads .xlsx files. Open older .xls files in Excel or Google Sheets and save them as .xlsx first.' },
    ],
  },
  {
    slug: 'pdf-to-excel',
    name: 'PDF to Excel',
    navLabel: 'PDF to Excel',
    short: 'Turn PDF tables into an editable Excel spreadsheet.',
    heading: 'Convert PDF to Excel',
    intro:
      'Upload a PDF and get an editable Excel file. Each page is arranged into rows and columns so you can edit the data.',
    title: 'PDF to Excel — Free XLS Table Converter',
    description:
      'Convert PDF text and tables into an editable Excel file. Each page is arranged into rows and columns you can edit. Free, private, no upload.',
    keywords: [
      'pdf to excel',
      'pdf to xls',
      'pdf to spreadsheet',
      'convert pdf to excel',
      'pdf to excel converter',
      'pdf table to excel',
      'pdf to excel free',
      'pdf to excel online',
    ],
    icon: 'excel',
    kind: 'pdf',
    accepts: 'application/pdf',
    steps: [
      'Choose the PDF you want to convert to Excel.',
      'Click Convert to Excel to read rows and columns page by page.',
      'Download the .xls file and open it in Excel or Google Sheets.',
    ],
    faq: [
      { q: 'Is PDF to Excel free?', a: 'Yes. It is free with no account, no watermark and no daily limit.' },
      { q: 'Are my PDFs uploaded?', a: 'No. The PDF is read inside your browser, so nothing is sent to a server.' },
      { q: 'Can I convert scanned PDFs?', a: 'Scanned PDFs have no selectable text. This tool needs a PDF with text and will tell you when none is found.' },
    ],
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

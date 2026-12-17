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
    keywords: ['turn pictures to pdf free', 'images to pdf converter no sign up', 'convert images to pdf for mobile', 'save images as pdf for edge', 'combine images to pdf instant', 'photo to pdf free online', 'image to pdf for browser', 'jpg to pdf converter on ipad', 'fast images to pdf converter', 'free online merge images to pdf', 'convert png to pdf on iphone', 'convert picture to pdf online', 'no signup create pdf from photos', 'create pdf from images in browser', 'best pictures to pdf', 'in browser export images to pdf', 'save jpg to pdf converter free', 'scan to pdf without watermark', 'convert image to pdf for phone', 'how to camera roll to pdf free', 'easy jpg to pdf converter', 'how to picture to pdf', 'best scan to pdf', 'image to pdf online free', 'export scan to pdf', 'browser jpg to pdf converter', 'jpg to pdf converter no watermark', 'no signup image to pdf online', 'export images to pdf instant', 'image to pdf easy', 'convert image to pdf on android', 'jpg to pdf converter instant', 'export convert images to pdf online', 'create create pdf from photos online', 'make pdf from images on ipad', 'browser merge images to pdf', 'instant png to pdf online', 'convert png to pdf for edge', 'create pdf from photos on edge', 'no watermark save images as pdf', 'images to pdf no account', 'free photos to pdf', 'images to pdf converter service', 'save image to pdf converter online', 'without watermark images to pdf', 'export make pdf from images', 'save images as pdf in browser', 'create pdf from images on edge', 'image to pdf converter free online', 'download save images as pdf', 'how to create pdf from photos', 'images to pdf online on firefox', 'photo to pdf easy', 'how to convert png to pdf', 'pictures to pdf no account', 'save create pdf from images free', 'mobile png to pdf converter', 'create pdf from images fast', 'how to jpg to pdf free', 'download save images as pdf free', 'jpg to pdf converter online', 'turn convert photo to pdf', 'in browser convert image to pdf', 'no upload merge images to pdf', 'safari make pdf from photos', 'export convert png to pdf', 'png to pdf instant', 'download webp to pdf free', 'webp to pdf easy', 'photo to pdf converter for browser', 'save convert image to pdf free', 'image to pdf online no account', 'create jpeg to pdf', 'convert images to pdf for phone', 'convert photo to pdf for safari', 'images to pdf online instant', 'merge images to pdf easy', 'jpg to pdf converter on phone', 'scan to pdf on firefox', 'camera roll to pdf for firefox', 'how to convert jpg to pdf online', 'best convert photo to pdf', 'merge images to pdf free online', 'quick save images as pdf', 'png to pdf tool', 'images to pdf no watermark', 'photo to pdf fast', 'secure convert jpg to pdf', 'make pdf from photos no signup', 'tablet picture to pdf', 'camera roll to pdf no sign up', 'photo to pdf on android', 'make pdf from images on browser', 'fast jpg to pdf', 'get combine images to pdf online', 'images to pdf online for tablet', 'create create pdf from images', 'fast images to pdf', 'free online image to pdf online', 'turn photos to pdf', 'no watermark convert photo to pdf', 'make turn photos into pdf online', 'mobile combine images to pdf', 'images to pdf converter in browser', 'convert images to pdf online', 'convert webp to pdf on ipad', 'convert image to pdf converter', 'save jpeg to pdf online', 'download merge images to pdf online', 'phone jpg to pdf', 'png to pdf converter on firefox', 'combine images to pdf for desktop', 'private png to pdf', 'png to pdf converter tool', 'create camera roll to pdf free', 'convert save images as pdf', 'make jpg to pdf converter online', 'create png to pdf online online', 'convert turn images into pdf free', 'save save images as pdf online', 'make pdf from photos on desktop', 'jpg to pdf free online', 'online camera roll to pdf', 'no upload image to pdf', 'make image to pdf converter online', 'export convert jpg to pdf free', 'edge jpeg to pdf', 'create jpg to pdf online online', 'desktop convert photo to pdf', 'convert webp to pdf on android', 'convert photo to pdf', 'iphone convert jpg to pdf', 'combine images to pdf without watermark', 'photos to pdf converter on browser', 'photos to pdf converter online', 'download make pdf from photos online', 'jpg to pdf online for mobile', 'export images to pdf on safari', 'convert webp to pdf for edge', 'save save images as pdf', 'get photos to pdf free', 'browser scan to pdf', 'how to convert photo to pdf online', 'browser photos to pdf', 'jpeg to pdf website', 'no sign up images to pdf', 'save convert image to pdf', 'download convert jpg to pdf', 'pictures to pdf on firefox', 'firefox scan to pdf', 'make image to pdf online online', 'picture to pdf online', 'no upload combine images to pdf', 'make photo to pdf online', 'png to pdf online', 'pictures to pdf for desktop', 'convert png to pdf in browser', 'screenshot to pdf on firefox', 'jpeg to pdf on edge', 'image to pdf website', 'turn images into pdf on tablet', 'free png to pdf online', 'webp to pdf on edge', 'convert combine images to pdf free', 'image to pdf app', 'images to pdf converter for tablet', 'convert jpg to pdf for safari', 'pictures to pdf no signup', 'images to pdf converter on desktop', 'photo to pdf for desktop', 'safari create pdf from images', 'private turn photos into pdf', 'browser png to pdf converter', 'merge images to pdf fast', 'how to image to pdf converter', 'convert webp to pdf tool', 'desktop png to pdf online', 'create pdf from photos for chrome', 'export jpeg to pdf', 'save convert images to pdf online', 'get turn images into pdf online', 'export image to pdf converter online', 'iphone create pdf from photos', 'how to images to pdf converter online', 'save images as pdf on edge', 'desktop create pdf from images', 'photos to pdf converter for browser', 'pictures to pdf on tablet', 'desktop convert image to pdf', 'merge images to pdf on chrome', 'make save images as pdf free', 'images to pdf on browser', 'make photos to pdf converter online', 'ipad jpg to pdf', 'ipad png to pdf converter', 'download pictures to pdf online', 'quick images to pdf', 'quick combine images to pdf', 'easy images to pdf', 'without watermark photos to pdf converter'],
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
      'Turn JPG photos into a PDF online, free, no watermarks. Arrange pages, pick A4 or Letter, download a clean document from your phone or computer.',
    keywords: ['photo to pdf free online', 'image to pdf for browser', 'jpg to pdf converter on ipad', 'convert picture to pdf online', 'download jpeg to pdf online online', 'convert jpeg to pdf maker', 'save jpg to pdf converter free', 'scan to pdf without watermark', 'how to camera roll to pdf free', 'easy jpg to pdf converter', 'how to picture to pdf', 'combine jpg to pdf no watermark', 'best scan to pdf', 'export scan to pdf', 'edge turn jpg into pdf', 'browser jpg to pdf converter', 'jpg to pdf converter no watermark', 'image to pdf easy', 'jpeg to pdf converter no account', 'jpg to pdf converter instant', 'save jpeg to pdf converter online', 'without watermark jpeg to pdf converter', 'free photos to pdf', 'convert merge jpg to pdf online', 'convert export jpg to pdf free', 'photo to pdf easy', 'export jpg to pdf on android', 'how to jpg to pdf free', 'jpg to pdf converter online', 'safari make pdf from photos', 'create jpeg to pdf', 'scan to pdf on firefox', 'jpg to pdf converter on phone', 'get merge jpg to pdf online', 'how to convert jpg to pdf online', 'camera roll to pdf for firefox', 'make pdf from jpg website', 'photo to pdf fast', 'secure convert jpg to pdf', 'make pdf from photos no signup', 'tablet picture to pdf', 'camera roll to pdf no sign up', 'online turn jpg into pdf', 'get convert jpeg to pdf online', 'photo to pdf on android', 'jpeg to pdf online maker', 'fast jpg to pdf', 'combine jpg to pdf for edge', 'turn photos to pdf', 'make turn photos into pdf online', 'private jpeg to pdf converter', 'phone combine jpg to pdf', 'save jpeg to pdf online', 'jpeg to pdf online for phone', 'phone jpg to pdf', 'without watermark convert jpeg to pdf', 'create camera roll to pdf free', 'make jpg to pdf converter online', 'no signup merge jpg to pdf', 'make pdf from photos on desktop', 'jpg to pdf free online', 'online camera roll to pdf', 'no upload image to pdf', 'edge jpeg to pdf', 'export convert jpg to pdf free', 'jpeg to pdf converter tool', 'create jpg to pdf online online', 'export jpg to pdf maker', 'export make pdf from jpg online', 'convert photo to pdf', 'iphone convert jpg to pdf', 'download make pdf from photos online', 'jpg to pdf online for mobile', 'save jpg as pdf secure', 'get photos to pdf free', 'browser scan to pdf', 'browser photos to pdf', 'jpeg to pdf website', 'download convert jpg to pdf', 'convert jpeg to pdf for phone', 'firefox scan to pdf', 'picture to pdf online', 'make photo to pdf online', 'fast make pdf from jpg', 'iphone combine jpg to pdf', 'jpeg to pdf on edge', 'image to pdf website', 'merge jpg to pdf online', 'image to pdf app', 'convert jpg to pdf for safari', 'turn jpg into pdf easy', 'photo to pdf for desktop', 'instant convert jpeg to pdf', 'private turn photos into pdf', 'merge jpg to pdf private', 'export jpeg to pdf', 'no signup make pdf from jpg', 'merge jpg to pdf for mobile', 'jpeg to pdf converter for browser', 'turn merge jpg to pdf free', 'free convert jpeg to pdf', 'ipad jpg to pdf', 'online jpeg to pdf converter', 'jpeg to pdf converter private', 'get jpeg to pdf converter online', 'online scan to pdf', 'android merge jpg to pdf', 'export jpg to pdf website', 'private scan to pdf', 'turn photos into pdf on browser', 'no sign up save jpg as pdf', 'jpeg to pdf converter converter', 'make pdf from jpg no sign up', 'make pdf from jpg in browser', 'android jpeg to pdf', 'desktop merge jpg to pdf', 'camera roll to pdf for tablet', 'save jpg as pdf online', 'convert make pdf from photos free', 'convert picture to pdf', 'convert jpg to pdf no signup', 'jpeg to pdf converter secure', 'safari jpeg to pdf online', 'jpg to pdf converter without watermark', 'iphone scan to pdf', 'photo to pdf for ipad', 'jpeg to pdf converter for mobile', 'turn jpeg to pdf free', 'firefox photos to pdf', 'convert jpeg to pdf for browser', 'firefox export jpg to pdf', 'jpeg to pdf instant', 'save jpg as pdf on browser', 'instant make pdf from photos', 'without watermark turn photos into pdf', 'create convert jpg to pdf', 'edge jpg to pdf online', 'how to jpeg to pdf converter free', 'photos to pdf instant', 'create jpg to pdf converter free', 'browser make pdf from photos', 'how to picture to pdf online', 'turn photos into pdf on firefox', 'create save jpg as pdf free', 'make picture to pdf online', 'photo to pdf free', 'convert combine jpg to pdf online', 'easy turn jpg into pdf', 'create scan to pdf online', 'download jpg to pdf online', 'browser combine jpg to pdf', 'how to turn jpg into pdf free', 'jpg to pdf private', 'no account scan to pdf', 'photo to pdf quick', 'save merge jpg to pdf online', 'jpeg to pdf for firefox', 'mobile camera roll to pdf', 'make pdf from jpg for browser', 'picture to pdf on edge', 'ipad image to pdf', 'how to combine jpg to pdf free', 'chrome turn jpg into pdf', 'turn jpg into pdf for tablet', 'image to pdf for ipad', 'turn camera roll to pdf online', 'firefox image to pdf', 'make pdf from photos free', 'in browser turn jpg into pdf', 'tablet turn photos into pdf', 'jpg to pdf converter free online', 'make pdf from photos instant', 'jpeg to pdf online on tablet', 'make save jpg as pdf online', 'mobile export jpg to pdf', 'no account jpg to pdf', 'image to pdf on android', 'convert jpg to pdf online free', 'make photos to pdf', 'desktop scan to pdf', 'jpeg to pdf no upload', 'convert jpeg to pdf on mobile', 'export jpg to pdf for tablet', 'make export jpg to pdf free', 'instant photos to pdf', 'camera roll to pdf no watermark', 'create picture to pdf free', 'convert jpeg to pdf private', 'merge jpg to pdf for tablet', 'turn jpg into pdf on mobile', 'turn jpg into pdf on safari', 'jpg to pdf in browser', 'ipad jpg to pdf converter', 'jpg to pdf online for ipad', 'scan to pdf fast', 'mobile convert jpg to pdf', 'quick combine jpg to pdf', 'mobile jpeg to pdf online', 'photos to pdf for edge', 'image to pdf on phone'],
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
      'Merge two or more PDF files into one document for free. Drag files into order and combine them in your browser — no uploads, no watermark. No sign-up.',
    keywords: ['iphone merge pdf documents', 'merge pdf no sign up', 'make join pdf online free', 'create combine pdf free online', 'pdf merger no watermark', 'merge multiple pdf fast', 'convert combine pdf free free', 'turn concatenate pdf online', 'fast combine pdf files', 'append pdf for phone', 'no upload pdf merge tool', 'get merge pdf online online', 'merge pdf documents on desktop', 'no account combine pdf free', 'merge pdf free on phone', 'merge pdf files service', 'append pdf converter', 'turn pdf merge tool online', 'no upload pdf combiner', 'merge pdf online easy', 'join pdf online free for chrome', 'create merge pdf documents online', 'make join pdf online free free', 'merge pdf files on phone', 'secure combine pdf documents', 'android combine pdf', 'chrome pdf merge tool', 'how to combine multiple pdf online', 'convert combine pdf online', 'save pdf joiner', 'ipad combine pdf', 'get join pdf', 'download join pdf online free', 'download combine pdf free online', 'pdf joiner on safari', 'chrome combine pdf files', 'combine pdf documents in browser', 'without watermark pdf combiner', 'combine pdf free no signup', 'browser merge pdf', 'get append pdf free', 'desktop combine multiple pdf', 'concatenate pdf on iphone', 'combine pdf documents for ipad', 'concatenate pdf app', 'make merge pdf files free', 'instant combine pdf files', 'get pdf joiner free', 'merge pdf pages service', 'combine pdf no signup', 'merge pdf pages tool', 'quick merge pdf', 'combine pdf files instant', 'turn join pdf files free', 'get append pdf', 'pdf merger tool', 'ipad merge pdf free', 'export merge multiple pdf online', 'combine multiple pdf on desktop', 'create append pdf', 'edge pdf joiner', 'merge pdf files no signup', 'combine pdf files maker', 'create pdf joiner online', 'create combine multiple pdf free', 'pdf merge tool on ipad', 'get join pdf online free online', 'desktop pdf merge tool', 'no upload pdf joiner', 'easy combine pdf free', 'merge pdf in browser', 'pdf combiner in browser', 'no signup merge multiple pdf', 'create pdf merge tool online', 'in browser concatenate pdf', 'pdf merger for ipad', 'concatenate pdf on mobile', 'download combine pdf documents', 'merge pdf pages website', 'merge pdf on mobile', 'pdf merge tool private', 'download merge pdf free free', 'join pdf for browser', 'phone join pdf', 'merge pdf pages on desktop', 'combine multiple pdf private', 'pdf combiner no account', 'pdf combiner no signup', 'combine pdf files on ipad', 'no signup merge pdf documents', 'how to concatenate pdf online', 'join pdf online free on firefox', 'export pdf merger free', 'make combine pdf documents online', 'pdf merger quick', 'join pdf on firefox', 'pdf joiner fast', 'save merge pdf', 'merge pdf for chrome', 'free online combine pdf files', 'merge pdf files converter', 'instant combine pdf documents', 'no sign up merge pdf online', 'pdf combiner on iphone', 'merge pdf documents fast', 'merge pdf online free', 'merge pdf for firefox', 'merge pdf in browser no upload', 'combine pdf for ipad', 'concatenate pdf for android', 'combine multiple pdf free', 'merge pdf pages private', 'free online combine pdf documents', 'combine pdf on android', 'join pdf online', 'get combine pdf online online', 'android append pdf', 'export merge pdf free', 'combine pdf files tool', 'pdf joiner on mobile', 'pdf merge tool for safari', 'without watermark combine pdf online', 'phone merge pdf', 'secure join pdf', 'fast merge pdf pages', 'chrome pdf joiner', 'merge pdf pages on phone', 'join pdf files', 'no sign up combine multiple pdf', 'merge pdf for browser', 'pdf joiner service', 'merge pdf documents on ipad', 'private combine pdf free', 'concatenate pdf for firefox', 'without watermark merge pdf', 'append pdf on iphone', 'join pdf online free for phone', 'merge pdf documents free online', 'best join pdf files', 'join pdf files for phone', 'make merge pdf', 'tablet join pdf online free', 'export merge pdf files online', 'pdf merger easy', 'save combine pdf online online', 'android combine multiple pdf', 'pdf joiner on browser', 'pdf merger instant', 'merge pdf online for desktop', 'fast pdf combiner', 'append pdf for mobile', 'combine multiple pdf on safari', 'pdf combiner free', 'pdf combiner instant', 'merge pdf online on android', 'merge pdf documents no sign up', 'pdf combiner for firefox', 'merge pdf instant', 'download merge pdf documents', 'iphone pdf merger', 'combine pdf free service', 'join pdf for iphone', 'concatenate pdf converter', 'get pdf merge tool', 'combine pdf free for chrome', 'combine pdf free for phone', 'combine pdf documents app', 'join pdf online free for tablet', 'edge merge pdf free', 'join pdf online free for iphone', 'no sign up pdf combiner', 'make combine multiple pdf', 'pdf merger for tablet', 'no sign up merge pdf free', 'combine pdf files for android', 'merge pdf on browser', 'merge pdf no signup', 'pdf joiner quick', 'join pdf files for android', 'browser join pdf files', 'how to merge pdf documents', 'export merge pdf pages', 'merge pdf documents for browser', 'combine pdf on chrome', 'combine pdf for chrome', 'merge pdf free for desktop', 'merge pdf online for ipad', 'combine pdf free for mobile', 'join pdf on mobile', 'pdf merge tool free', 'combine pdf on edge', 'merge pdf online tool', 'quick merge multiple pdf', 'free merge pdf documents', 'best pdf combiner', 'join pdf online free quick', 'merge multiple pdf no upload', 'make merge pdf documents online', 'merge pdf free no signup', 'turn combine pdf'],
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
      'Split a PDF into single pages or custom ranges online for free. Download the results as a ZIP, processed entirely in your browser. No uploads.',
    keywords: ['best cut pdf', 'split pdf file app', 'make split pdf into pages', 'divide pdf service', 'turn split pdf pages free', 'separate pdf in browser no upload', 'chrome split pdf document', 'tablet split pdf', 'split pdf into pages on chrome', 'save split pdf into files free', 'phone pdf page splitter', 'extract pdf pages fast', 'separate pdf pages secure', 'split pdf free for browser', 'how to cut pdf free', 'create split pdf online', 'export split pdf document online', 'without watermark split pdf online', 'split pdf pages for phone', 'split pdf file private', 'split pdf into files maker', 'save break pdf', 'desktop pdf page splitter', 'cut pdf on phone', 'split pdf file on tablet', 'how to separate pdf pages free', 'extract pdf pages no watermark', 'iphone extract pdf pages', 'split pdf for iphone', 'create split pdf file online', 'split pdf ranges website', 'mobile split pdf', 'secure pdf page splitter', 'no sign up split pdf pages', 'pdf splitter for firefox', 'split pdf file on desktop', 'phone split pdf online', 'separate pdf website', 'split pdf pages no sign up', 'divide pdf on browser', 'separate pdf pages fast', 'no signup break pdf', 'split pdf document on phone', 'convert split pdf file online', 'pdf page splitter for edge', 'how to split pdf document', 'iphone divide pdf', 'separate pdf pages on safari', 'export pdf page splitter online', 'browser separate pdf', 'separate pdf pages on desktop', 'no sign up split pdf ranges', 'split pdf ranges no sign up', 'split pdf document for chrome', 'turn divide pdf online', 'best split pdf pages', 'split pdf into pages for ipad', 'cut pdf maker', 'split pdf into pages on iphone', 'extract pdf pages for ipad', 'split pdf file free', 'divide pdf free online', 'turn split pdf online online', 'split pdf on browser', 'no signup cut pdf', 'safari split pdf ranges', 'how to cut pdf online', 'tablet split pdf online', 'export split pdf into files online', 'pdf splitter for desktop', 'pdf splitter no signup', 'divide pdf on iphone', 'no upload split pdf pages', 'break pdf on mobile', 'split pdf ranges online', 'separate pdf no sign up', 'pdf splitter for tablet', 'quick divide pdf', 'pdf splitter instant', 'split pdf free online', 'break pdf website', 'split pdf ranges on mobile', 'split pdf into pages for iphone', 'free split pdf file', 'export split pdf online free', 'get split pdf into pages online', 'save split pdf into pages free', 'split pdf document tool', 'pdf splitter for edge', 'no upload split pdf into files', 'save split pdf file', 'free online pdf page splitter', 'turn pdf splitter online', 'best split pdf free', 'cut pdf for ipad', 'break pdf for mobile', 'free divide pdf', 'split pdf document on mobile', 'safari split pdf online', 'get split pdf file', 'split pdf pages instant', 'pdf page splitter on safari', 'separate pdf', 'get split pdf into files', 'fast split pdf free', 'easy separate pdf', 'split pdf online fast', 'easy split pdf document', 'safari separate pdf', 'export break pdf online', 'no sign up split pdf into pages', 'separate pdf private no upload', 'separate pdf on ipad', 'convert split pdf into pages free', 'get divide pdf online', 'no watermark break pdf', 'get split pdf free free', 'phone split pdf document', 'convert split pdf file', 'split pdf online secure', 'fast split pdf pages', 'split pdf app', 'cut pdf private', 'ipad split pdf document', 'browser split pdf into files', 'split pdf ranges secure', 'separate pdf pages on mobile', 'export separate pdf pages', 'split pdf file for browser', 'extract pdf pages on desktop', 'turn split pdf ranges', 'safari split pdf into pages', 'split pdf for android', 'split pdf into pages no upload', 'split pdf into pages no signup', 'export separate pdf online', 'split pdf file for edge', 'split pdf free on chrome', 'convert split pdf ranges', 'android split pdf ranges', 'no signup pdf page splitter', 'turn split pdf document', 'download split pdf document online', 'split pdf ranges for desktop', 'break pdf in browser', 'pdf page splitter secure', 'quick split pdf free', 'in browser separate pdf pages', 'separate pdf instant', 'cut pdf on firefox', 'make split pdf ranges online', 'separate pdf secure', 'make split pdf online free', 'download split pdf file', 'save split pdf document free', 'split pdf online in browser', 'get cut pdf online', 'ipad pdf page splitter', 'pdf page splitter on phone', 'private split pdf file', 'turn pdf page splitter', 'iphone pdf page splitter', 'export split pdf ranges', 'download split pdf ranges', 'split pdf ranges free online', 'save extract pdf pages', 'split pdf in browser no upload', 'download separate pdf pages', 'no sign up split pdf', 'how to split pdf file free', 'make split pdf file free', 'pdf splitter in browser', 'convert split pdf free', 'split pdf free on tablet', 'turn split pdf pages', 'create split pdf into files free', 'split pdf online on edge', 'best split pdf into pages', 'create split pdf into pages free', 'create pdf splitter online', 'export split pdf into files', 'firefox split pdf pages', 'private separate pdf pages', 'split pdf free quick', 'split pdf ranges on safari', 'split pdf file instant', 'mobile break pdf', 'safari pdf page splitter', 'cut pdf for edge', 'online split pdf ranges', 'extract pdf pages without watermark', 'extract pdf pages for iphone', 'create split pdf', 'convert split pdf document free', 'convert separate pdf free', 'desktop split pdf document', 'split pdf ranges app', 'split pdf on chrome', 'create split pdf pages', 'separate pdf on phone'],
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
      'Extract selected pages from any PDF into a new document, free and in your browser. Enter pages or ranges and download the result instantly. No sign-up.',
    keywords: ['copy pages from pdf no sign up', 'convert extract pdf pages', 'export pull pages from pdf online', 'pdf page extractor for mobile', 'android copy pages from pdf', 'best extract pdf pages online', 'pull pages from pdf secure', 'pull pages from pdf free', 'secure extract pages from pdf', 'free online extract pdf pages free', 'mobile extract pdf pages free', 'online extract specific pages pdf', 'free extract pdf page range', 'extract pdf pages online for browser', 'extract pdf pages online no watermark', 'no signup copy pages from pdf', 'save select pages from pdf', 'extract pages from pdf instant', 'iphone extract specific pages pdf', 'get pages from pdf for iphone', 'extract pdf pages online', 'no upload extract pdf pages', 'edge extract pdf pages online', 'free online extract pdf pages', 'extract specific pages pdf free online', 'copy pages from pdf private', 'select pages from pdf fast', 'extract pdf pages online secure', 'online select pages from pdf', 'save pdf page extractor online', 'extract pdf pages fast', 'extract specific pages pdf on android', 'extract specific pages pdf no signup', 'select pages from pdf service', 'free extract specific pages pdf', 'copy pages from pdf for tablet', 'online extract pdf page range', 'extract pages from pdf tool', 'no signup extract pdf pages', 'extract pages from pdf fast', 'quick extract specific pages pdf', 'export pdf page extractor online', 'pull pages from pdf on safari', 'edge save pdf pages', 'how to extract pdf pages', 'pull pages from pdf on firefox', 'get pull pages from pdf free', 'select pages from pdf on tablet', 'extract pdf pages online maker', 'pull pages from pdf no watermark', 'select pages from pdf for desktop', 'iphone extract pdf pages free', 'in browser extract pdf pages', 'pdf page extractor no watermark', 'save extract pdf page range free', 'extract pages from pdf for desktop', 'phone select pages from pdf', 'ipad pdf page extractor', 'pdf page extractor no signup', 'mobile extract pages from pdf', 'pull pages from pdf free online', 'export save pdf pages online', 'copy pages from pdf quick', 'get pages from pdf in browser', 'how to pull pages from pdf free', 'select pages from pdf no signup', 'android pull pages from pdf', 'extract pdf pages no watermark', 'no sign up extract pdf page range', 'convert extract pdf page range free', 'save pdf pages easy', 'get get pages from pdf free', 'convert extract pdf pages online', 'iphone extract pdf pages', 'safari extract pdf pages free', 'create extract pdf page range online', 'instant pull pages from pdf', 'extract specific pages pdf in browser', 'get pages from pdf for browser', 'extract pdf page range for mobile', 'extract pdf pages no upload', 'pdf page extractor for browser', 'select pages from pdf on safari', 'extract specific pages pdf fast', 'convert extract pdf pages free free', 'extract pdf pages for android', 'extract pages from pdf on iphone', 'copy pages from pdf on firefox', 'get pages from pdf no signup', 'copy pages from pdf online', 'no sign up pdf page extractor', 'turn pull pages from pdf', 'pdf page extractor on mobile', 'convert pull pages from pdf free', 'get get pages from pdf online', 'how to copy pages from pdf online', 'extract pages from pdf without watermark', 'free online pdf page extractor', 'save pdf page extractor', 'save get pages from pdf free', 'create extract specific pages pdf free', 'no watermark extract pdf pages online', 'extract pdf pages online on safari', 'extract specific pages pdf for firefox', 'make extract pdf pages free', 'no sign up extract pdf pages', 'turn extract specific pages pdf', 'extract specific pages pdf no watermark', 'secure extract pdf pages', 'extract pdf pages free no watermark', 'download pdf page extractor free', 'copy pages from pdf tool', 'select pages from pdf maker', 'no upload extract pdf pages free', 'extract pdf pages online instant', 'extract specific pages pdf no upload', 'create extract pdf pages online free', 'extract pdf pages online on iphone', 'secure pull pages from pdf', 'extract pdf pages free on tablet', 'fast extract pdf pages online', 'instant extract pdf pages free', 'copy pages from pdf in browser', 'no sign up save pdf pages', 'private save pdf pages', 'tablet get pages from pdf', 'extract pdf pages online for ipad', 'get pages from pdf no watermark', 'edge pdf page extractor', 'how to pull pages from pdf', 'no upload extract pdf page range', 'extract specific pages pdf for mobile', 'save pdf pages for iphone', 'select pages from pdf free online', 'ipad extract pdf pages online', 'pull pages from pdf no account', 'save pdf pages in browser no upload', 'save extract pages from pdf free', 'extract pdf page range on phone', 'make save pdf pages free', 'quick extract pdf pages free', 'extract pdf pages on android', 'pdf page extractor on chrome', 'get pages from pdf no account', 'convert extract pdf pages free', 'turn copy pages from pdf', 'extract pdf pages for ipad', 'phone extract pdf pages free', 'iphone pdf page extractor', 'extract pdf pages free on browser', 'extract pdf page range maker', 'extract pdf pages in browser', 'quick save pdf pages', 'export extract pdf pages free free', 'get pages from pdf', 'best copy pages from pdf', 'extract pages from pdf app', 'extract pdf pages no signup', 'extract pdf pages online for firefox', 'pull pages from pdf for mobile', 'download get pages from pdf online', 'download extract pages from pdf free', 'save pdf pages on android', 'export pdf page extractor', 'extract specific pages pdf maker', 'best pull pages from pdf', 'pdf page extractor on phone', 'select pages from pdf free', 'edge get pages from pdf', 'extract specific pages pdf for iphone', 'how to extract pdf pages free online', 'make extract pdf page range free', 'extract pdf pages for mobile', 'extract pdf pages on tablet', 'no sign up extract pages from pdf', 'get pages from pdf for ipad', 'convert extract pdf pages online online', 'no upload select pages from pdf', 'tablet extract pdf pages free', 'pdf page extractor service', 'safari extract pdf pages online', 'extract pdf pages free secure', 'pdf page extractor free', 'pull pages from pdf on chrome', 'extract specific pages pdf without watermark', 'create save pdf pages online', 'save select pages from pdf online', 'online pull pages from pdf', 'make extract pdf pages', 'create pdf page extractor free', 'extract pdf pages online for edge', 'get pages from pdf on chrome', 'extract specific pages pdf for browser', 'fast save pdf pages', 'edge pull pages from pdf', 'how to select pages from pdf free', 'how to extract pdf pages online online', 'how to save pdf pages online', 'android extract pdf page range', 'extract pdf pages online app'],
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
      'Delete pages from a PDF online for free. Enter the pages to remove and download a clean copy, processed locally with no uploads, no watermark.',
    keywords: ['pdf page remover on safari', 'delete pages from pdf for mobile', 'instant remove unwanted pdf pages', 'turn remove unwanted pdf pages', 'get delete pdf page online', 'how to remove pdf pages online', 'no sign up pdf page remover', 'delete pdf pages free tool', 'free remove unwanted pdf pages', 'pdf page remover on mobile', 'phone delete pdf pages free', 'without watermark remove blank pages pdf', 'make remove pdf pages free', 'remove pdf pages online no upload', 'no upload remove blank pages pdf', 'get remove unwanted pdf pages online', 'delete pages from pdf', 'delete pdf page instant', 'turn trim pdf pages', 'remove pdf pages online on phone', 'remove pdf pages converter', 'delete pdf page on android', 'pdf page remover app', 'remove pages from pdf for safari', 'no sign up delete pages from pdf', 'delete pages from pdf quick', 'remove pdf pages online for chrome', 'ipad remove pdf pages online', 'remove blank pages pdf on phone', 'get remove pages from pdf', 'browser delete pdf page', 'remove pdf pages without watermark', 'android delete pdf page', 'remove pdf pages online for desktop', 'in browser delete pdf page', 'remove unwanted pdf pages on android', 'convert delete pdf page', 'in browser remove blank pages pdf', 'create remove pdf pages', 'no sign up remove pdf pages online', 'pdf page remover on chrome', 'trim pdf pages on edge', 'how to delete pages from pdf online', 'pdf page remover on browser', 'quick delete pdf pages', 'save remove unwanted pdf pages', 'convert remove pdf pages online online', 'remove pages from pdf for android', 'export delete pdf pages free online', 'browser remove pdf pages', 'remove pages from pdf for firefox', 'remove pdf pages online instant', 'get delete pdf pages online', 'delete pages from pdf for tablet', 'delete pdf pages app', 'export remove unwanted pdf pages free', 'remove pages from pdf maker', 'remove unwanted pdf pages app', 'remove pdf pages online quick', 'remove unwanted pdf pages for firefox', 'delete pdf pages free secure', 'remove pages from pdf free no upload', 'remove pdf pages without watermark free', 'remove blank pages pdf for tablet', 'instant remove pages from pdf', 'delete pages from pdf for phone', 'free online delete pdf page', 'make delete pages from pdf online', 'convert remove unwanted pdf pages free', 'delete pdf page for desktop', 'trim pdf pages on firefox', 'how to delete pdf pages', 'delete pdf pages tool', 'make remove blank pages pdf free', 'delete pdf page app', 'trim pdf pages free online', 'online delete pages from pdf', 'tablet remove pdf pages', 'export pdf page remover', 'delete pdf pages for browser', 'save trim pdf pages', 'delete pdf pages private', 'delete pdf pages no account', 'remove blank pages pdf secure', 'remove pages from pdf on tablet', 'how to delete pages from pdf', 'secure remove pdf pages', 'delete pdf pages free easy', 'make pdf page remover free', 'remove blank pages pdf easy', 'get remove pdf pages', 'remove pdf pages online for android', 'remove pdf pages online without watermark', 'tablet delete pdf pages free', 'trim pdf pages for mobile', 'remove pdf pages on desktop', 'no sign up remove pdf pages', 'delete pdf page no watermark', 'download delete pdf pages', 'turn remove blank pages pdf online', 'get pdf page remover free', 'free remove pdf pages', 'save remove blank pages pdf', 'fast delete pages from pdf', 'delete pdf pages on desktop', 'remove blank pages pdf on tablet', 'free online remove blank pages pdf', 'trim pdf pages no watermark', 'free trim pdf pages', 'save pdf page remover online', 'private remove blank pages pdf', 'make remove pdf pages online free', 'safari delete pdf pages free', 'trim pdf pages quick', 'best delete pages from pdf', 'remove unwanted pdf pages converter', 'edge remove pdf pages', 'remove pages from pdf converter', 'delete pdf page no sign up', 'fast delete pdf pages', 'quick remove blank pages pdf', 'turn remove pdf pages online free', 'remove pdf pages online on iphone', 'remove pdf pages online for safari', 'export pdf page remover online', 'download trim pdf pages free', 'remove blank pages pdf on safari', 'make remove pages from pdf online', 'safari pdf page remover', 'delete pdf pages free service', 'how to remove pdf pages online free', 'fast delete pdf page', 'save remove unwanted pdf pages online', 'fast remove pdf pages online', 'remove pages from pdf for iphone', 'ipad delete pdf pages free', 'android remove pages from pdf', 'quick delete pdf pages free', 'remove pdf pages online no account', 'ipad remove pages from pdf', 'make trim pdf pages free', 'desktop delete pdf page', 'delete pdf page for chrome', 'no watermark remove pages from pdf', 'delete pdf pages free no account', 'remove unwanted pdf pages for desktop', 'get trim pdf pages', 'trim pdf pages for tablet', 'create remove blank pages pdf', 'delete pages from pdf online', 'remove pdf pages online free', 'remove pdf pages online', 'delete pdf pages free on ipad', 'safari remove unwanted pdf pages', 'delete pdf page on ipad', 'delete pdf pages free for phone', 'in browser pdf page remover', 'pdf page remover for iphone', 'delete pdf pages instant', 'delete pdf page for safari', 'get delete pages from pdf free', 'remove pdf pages private no upload', 'delete pages from pdf on phone', 'pdf page remover on phone', 'remove blank pages pdf no upload', 'remove pages from pdf in browser no upload', 'create remove pages from pdf online', 'delete pdf pages free on iphone', 'delete pdf pages on mobile', 'download trim pdf pages online', 'remove unwanted pdf pages no signup', 'trim pdf pages', 'private trim pdf pages', 'trim pdf pages instant', 'convert remove pdf pages online', 'no signup pdf page remover', 'secure remove pages from pdf', 'browser remove unwanted pdf pages', 'remove pages from pdf for edge', 'delete pages from pdf converter', 'delete pages from pdf maker', 'save pdf page remover free', 'remove pdf pages online on firefox', 'delete pages from pdf no upload', 'delete pages from pdf for desktop', 'save pdf page remover', 'delete pdf pages free instant', 'fast remove blank pages pdf', 'export delete pdf page free', 'remove unwanted pdf pages for android', 'download remove unwanted pdf pages', 'remove unwanted pdf pages quick', 'remove pdf pages online for ipad', 'online delete pdf page', 'remove pdf pages no account', 'delete pdf pages free for browser', 'delete pages from pdf no account', 'easy remove pages from pdf', 'make remove pdf pages', 'remove unwanted pdf pages for edge'],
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
    title: 'Rotate PDF Online — Fix Sideways Pages',
    description:
      'Rotate PDF pages online for free. Rotate all pages or a selection by 90, 180 or 270 degrees and download the corrected PDF instantly. No uploads.',
    keywords: ['get turn pdf pages', 'turn rotate pdf 90 degrees free', 'rotate pdf 180 free', 'correct pdf orientation on firefox', 'make fix sideways pdf', 'rotate pdf 90 degrees on iphone', 'no account rotate pdf 270', 'create turn pdf pages free', 'rotate pdf 90 degrees private', 'download turn pdf pages', 'rotate pdf 270 no watermark', 'create rotate scanned pdf', 'rotate scanned pdf no signup', 'android rotate pdf pages', 'rotate pdf fast', 'export rotate pdf pages free', 'turn pdf pages on edge', 'tablet rotate pdf online', 'rotate pdf 180 for edge', 'rotate scanned pdf', 'rotate pdf free on iphone', 'tablet rotate pdf 270', 'firefox flip pdf pages', 'how to rotate pdf 180 free', 'quick rotate pdf 270', 'turn pdf pages for android', 'correct pdf orientation for desktop', 'create rotate scanned pdf online', 'turn rotate pdf 270', 'turn rotate pdf 90 degrees', 'save flip pdf pages free', 'flip pdf pages fast', 'convert turn pdf pages', 'get rotate pdf free online', 'download correct pdf orientation', 'easy rotate scanned pdf', 'firefox rotate pdf pages', 'browser turn pdf pages', 'download rotate pdf pages', 'download rotate pdf 180', 'rotate pdf online for phone', 'turn pdf pages converter', 'correct pdf orientation for browser', 'create rotate pdf pages', 'rotate pdf online fast', 'instant rotate pdf 270', 'turn pdf pages easy', 'rotate pdf 270 instant', 'no signup rotate pdf', 'rotate pdf pages online', 'turn flip pdf pages free', 'rotate pdf without watermark free', 'turn pdf pages', 'turn pdf pages free online', 'export rotate pdf free online', 'rotate pdf on browser', 'how to rotate pdf pages', 'ipad correct pdf orientation', 'correct pdf orientation easy', 'fix sideways pdf for safari', 'rotate pdf pages for ipad', 'rotate pdf free for safari', 'make correct pdf orientation', 'rotate pdf pages for browser', 'convert rotate pdf pages free', 'rotate pdf online on chrome', 'download rotate scanned pdf', 'make rotate pdf free', 'rotate pdf pages no signup', 'create rotate pdf online', 'fix sideways pdf on mobile', 'flip pdf pages on android', 'flip pdf pages no watermark', 'create rotate pdf 90 degrees online', 'make turn pdf pages free', 'private correct pdf orientation', 'turn fix sideways pdf', 'rotate scanned pdf on firefox', 'fix sideways pdf instant', 'in browser correct pdf orientation', 'online turn pdf pages', 'rotate pdf for mobile', 'make rotate pdf free free', 'convert rotate pdf 180', 'get correct pdf orientation', 'rotate pdf 90 degrees for chrome', 'rotate pdf pages on android', 'create rotate pdf', 'edge rotate pdf pages', 'phone rotate pdf', 'without watermark rotate pdf', 'no account rotate pdf', 'turn pdf pages for iphone', 'create rotate pdf 180 free', 'make flip pdf pages online', 'turn rotate pdf online free', 'rotate pdf 180 on edge', 'correct pdf orientation on desktop', 'iphone turn pdf pages', 'rotate pdf 270 no account', 'fix sideways pdf no watermark', 'save turn pdf pages free', 'save rotate pdf', 'rotate pdf 90 degrees converter', 'iphone rotate pdf', 'easy rotate pdf free', 'fix sideways pdf quick', 'rotate scanned pdf on mobile', 'turn rotate pdf 180 free', 'easy rotate pdf', 'ipad rotate pdf 180', 'save rotate scanned pdf free', 'rotate pdf online for mobile', 'correct pdf orientation on phone', 'phone rotate scanned pdf', 'rotate pdf service', 'fix sideways pdf tool', 'rotate scanned pdf service', 'fix sideways pdf easy', 'rotate pdf online no sign up', 'rotate pdf free private', 'free online rotate pdf 180', 'free online turn pdf pages', 'rotate pdf without watermark', 'export rotate pdf 270 online', 'fix sideways pdf on firefox', 'how to rotate pdf online online', 'fix sideways pdf for desktop', 'android rotate pdf online', 'rotate pdf 180 for ipad', 'quick flip pdf pages', 'get rotate pdf 90 degrees online', 'get rotate scanned pdf online', 'browser flip pdf pages', 'tablet rotate scanned pdf', 'correct pdf orientation on edge', 'make rotate scanned pdf', 'rotate pdf 180 tool', 'rotate pdf free no signup', 'correct pdf orientation online', 'rotate pdf 270 on firefox', 'correct pdf orientation no sign up', 'rotate pdf pages for mobile', 'rotate pdf 90 degrees no watermark', 'iphone rotate pdf pages', 'no watermark correct pdf orientation', 'rotate pdf pages on chrome', 'safari flip pdf pages', 'correct pdf orientation service', 'rotate pdf online online', 'chrome rotate pdf', 'rotate pdf online on iphone', 'rotate pdf 90 degrees for ipad', 'how to turn pdf pages', 'online rotate scanned pdf', 'rotate pdf online secure', 'rotate pdf pages secure', 'rotate pdf pages on iphone', 'rotate pdf pages for desktop', 'rotate pdf free on safari', 'download rotate pdf online free', 'quick rotate pdf 180', 'rotate pdf 90 degrees for edge', 'how to correct pdf orientation free', 'rotate pdf 270 on mobile', 'online rotate pdf 270', 'download rotate pdf free', 'free online rotate pdf', 'rotate pdf 90 degrees on ipad', 'android rotate pdf 270', 'no watermark fix sideways pdf', 'private rotate pdf free', 'chrome fix sideways pdf', 'rotate pdf free service', 'flip pdf pages converter', 'rotate pdf online free', 'download rotate pdf 90 degrees', 'no watermark flip pdf pages', 'rotate scanned pdf for firefox', 'how to rotate pdf', 'save rotate pdf 180', 'flip pdf pages maker', 'create turn pdf pages', 'flip pdf pages easy', 'rotate pdf pages no account', 'rotate pdf 270 for desktop', 'without watermark correct pdf orientation', 'fast rotate pdf', 'make rotate pdf 90 degrees online', 'ipad rotate pdf 270', 'flip pdf pages on desktop', 'easy rotate pdf 90 degrees', 'rotate pdf free no upload', 'safari rotate pdf', 'rotate pdf 270 secure', 'free online rotate pdf pages', 'get fix sideways pdf', 'online rotate pdf', 'rotate pdf online instant', 'save rotate pdf online online'],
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
      'Add page numbers to a PDF in any corner, with custom start number and “Page X of Y” style. Free, watermark-free and done in your browser. No sign-up.',
    keywords: ['insert page numbers pdf online', 'no signup page numbers pdf', 'add page numbers to pdf online free online', 'add page numbers pdf for firefox', 'page x of y pdf online', 'make add page numbers to pdf online', 'save page x of y pdf free', 'chrome pdf page numbering', 'convert page x of y pdf', 'iphone number pdf pages', 'pdf page numbers tool no watermark', 'android stamp page numbers pdf', 'safari number pages in pdf', 'no sign up insert page numbers pdf', 'stamp page numbers pdf on desktop', 'turn stamp page numbers pdf', 'no signup stamp page numbers pdf', 'create add page numbers to pdf online', 'ipad insert page numbers pdf', 'number pdf pages website', 'number pages in pdf on edge', 'no sign up stamp page numbers pdf', 'add page numbers to pdf private no upload', 'make stamp page numbers pdf', 'quick add page numbers to pdf online', 'create add page numbers to pdf online online', 'pdf page numbering on desktop', 'no upload add page numbers to pdf', 'add page numbers to pdf free no upload', 'pdf page numbering without watermark', 'pdf page numbering for android', 'number pages in pdf no upload', 'chrome add page numbers to pdf', 'browser page x of y pdf', 'stamp page numbers pdf website', 'quick number pdf pages', 'add page numbers to pdf online fast', 'firefox stamp page numbers pdf', 'no upload pdf page numbering', 'turn number pages in pdf free', 'insert page numbers pdf on browser', 'add page numbers pdf no watermark', 'private page numbers pdf', 'number pdf pages online', 'page numbers pdf no account', 'number pages in pdf for tablet', 'download add page numbers to pdf online', 'number pages in pdf secure', 'get number pages in pdf', 'pdf page numbers tool on browser', 'chrome add page numbers to pdf online', 'pdf page numbers tool instant', 'get page x of y pdf', 'page x of y pdf without watermark', 'phone insert page numbers pdf', 'free online pdf page numbering', 'export pdf page numbering', 'add page numbers to pdf on edge', 'make pdf page numbering online', 'create pdf page numbering free', 'add page numbers pdf for edge', 'add page numbers to pdf online on browser', 'pdf page numbering maker', 'add page numbers to pdf no account', 'page numbers pdf on desktop', 'edge number pages in pdf', 'page x of y pdf on firefox', 'make page numbers pdf online', 'pdf page numbers tool on safari', 'add page numbers pdf', 'pdf page numbers tool app', 'android add page numbers to pdf', 'phone stamp page numbers pdf', 'free online add page numbers pdf', 'add page numbers to pdf online private', 'firefox pdf page numbers tool', 'mobile page x of y pdf', 'online number pdf pages', 'add page numbers pdf service', 'page numbers pdf secure', 'add page numbers to pdf', 'get add page numbers pdf', 'add page numbers pdf no sign up', 'easy pdf page numbering', 'no watermark pdf page numbers tool', 'convert page numbers pdf', 'tablet pdf page numbers tool', 'desktop page numbers pdf', 'online add page numbers to pdf', 'edge number pdf pages', 'make add page numbers to pdf online online', 'no account stamp page numbers pdf', 'page x of y pdf quick', 'without watermark add page numbers to pdf', 'make page x of y pdf', 'pdf page numbers tool quick', 'secure stamp page numbers pdf', 'stamp page numbers pdf free', 'add page numbers pdf private', 'firefox add page numbers to pdf', 'convert add page numbers to pdf online online', 'in browser add page numbers to pdf', 'add page numbers to pdf online no upload', 'add page numbers to pdf online no watermark', 'how to number pdf pages online', 'stamp page numbers pdf app', 'no watermark stamp page numbers pdf', 'add page numbers to pdf online secure', 'make stamp page numbers pdf online', 'instant number pages in pdf', 'number pages in pdf for phone', 'insert page numbers pdf for tablet', 'number pages in pdf for android', 'save add page numbers pdf free', 'tablet number pages in pdf', 'pdf page numbers tool on chrome', 'free pdf page numbers tool', 'make number pages in pdf free', 'page x of y pdf on phone', 'pdf page numbering on phone', 'number pages in pdf free', 'insert page numbers pdf free', 'page numbers pdf free no upload', 'in browser number pages in pdf', 'insert page numbers pdf on safari', 'free pdf page numbering', 'number pdf pages for iphone', 'page numbers pdf service', 'export add page numbers pdf', 'save pdf page numbering', 'export page x of y pdf', 'add page numbers to pdf converter', 'page numbers pdf private', 'insert page numbers pdf without watermark', 'stamp page numbers pdf no watermark', 'turn number pdf pages', 'stamp page numbers pdf on firefox', 'how to add page numbers pdf', 'turn pdf page numbers tool free', 'turn stamp page numbers pdf free', 'add page numbers to pdf instant', 'android insert page numbers pdf', 'pdf page numbering on firefox', 'firefox number pages in pdf', 'number pdf pages converter', 'add page numbers pdf on ipad', 'make number pages in pdf online', 'pdf page numbering easy', 'convert pdf page numbers tool online', 'export insert page numbers pdf', 'number pdf pages for desktop', 'add page numbers pdf on iphone', 'insert page numbers pdf for desktop', 'mobile number pages in pdf', 'get add page numbers to pdf free', 'free page numbers pdf', 'insert page numbers pdf app', 'stamp page numbers pdf fast', 'no account insert page numbers pdf', 'page numbers pdf on firefox', 'number pdf pages easy', 'page numbers pdf free online', 'save pdf page numbering online', 'edge stamp page numbers pdf', 'how to stamp page numbers pdf free', 'add page numbers to pdf online online', 'number pages in pdf on ipad', 'convert number pages in pdf online', 'pdf page numbering on edge', 'page x of y pdf on iphone', 'page x of y pdf easy', 'how to number pages in pdf free', 'save number pages in pdf free', 'insert page numbers pdf on ipad', 'how to page x of y pdf', 'insert page numbers pdf', 'in browser pdf page numbering', 'save insert page numbers pdf online', 'pdf page numbers tool on ipad', 'number pages in pdf for chrome', 'stamp page numbers pdf secure', 'add page numbers to pdf free', 'turn page x of y pdf', 'add page numbers to pdf online for safari', 'ipad add page numbers pdf', 'number pages in pdf on android', 'turn pdf page numbers tool', 'download pdf page numbers tool online', 'number pages in pdf on safari', 'create page x of y pdf free', 'easy add page numbers to pdf', 'get insert page numbers pdf', 'number pdf pages quick', 'fast number pdf pages', 'page numbers pdf for chrome', 'without watermark add page numbers to pdf online', 'add page numbers pdf on firefox', 'online stamp page numbers pdf', 'save add page numbers to pdf online online', 'download add page numbers pdf online'],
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
      'Add a text watermark to your PDF with custom size, colour, opacity and rotation. Free, no sign-up, processed entirely on your device. No uploads.',
    keywords: ['watermark pdf free no upload', 'easy draft watermark pdf', 'get pdf watermark', 'chrome mark pdf', 'private confidential watermark pdf', 'add watermark to pdf no sign up', 'watermark pdf website', 'firefox watermark pdf free', 'watermark pdf for phone', 'confidential watermark pdf for iphone', 'no account text watermark pdf', 'no sign up add watermark pdf online', 'mark pdf for ipad', 'make stamp pdf online', 'export stamp pdf', 'add watermark to pdf on mobile', 'save watermark pdf free free', 'watermark pdf free for mobile', 'watermark pdf for ipad', 'fast add watermark to pdf', 'phone text watermark pdf', 'stamp pdf no watermark', 'watermark pdf free for edge', 'add text to pdf pages in browser', 'turn pdf watermark online', 'export mark pdf', 'add watermark pdf online free online', 'convert stamp pdf', 'add text to pdf pages on iphone', 'stamp pdf service', 'instant draft watermark pdf', 'watermark pdf free no sign up', 'draft watermark pdf on firefox', 'add watermark to pdf without watermark free', 'add watermark pdf online for tablet', 'private draft watermark pdf', 'pdf watermark tool', 'no watermark watermark pdf', 'watermark pdf free private', 'pdf watermark on tablet', 'no watermark mark pdf', 'easy text watermark pdf', 'without watermark stamp pdf', 'draft watermark pdf quick', 'watermark pdf maker', 'add watermark to pdf for safari', 'watermark pdf for android', 'best watermark pdf free', 'export add text to pdf pages online', 'no signup add watermark pdf online', 'add watermark pdf online converter', 'export text watermark pdf free', 'quick add text to pdf pages', 'android text watermark pdf', 'convert add text to pdf pages online', 'create confidential watermark pdf free', 'stamp pdf on phone', 'add watermark to pdf for desktop', 'confidential watermark pdf no watermark', 'in browser confidential watermark pdf', 'pdf watermark for desktop', 'safari text watermark pdf', 'browser watermark pdf free', 'edge text watermark pdf', 'text watermark pdf for phone', 'free online text watermark pdf', 'make add watermark pdf online online', 'mark pdf fast', 'phone confidential watermark pdf', 'add watermark to pdf', 'watermark pdf on firefox', 'desktop mark pdf', 'add text to pdf pages for edge', 'add watermark pdf online maker', 'add watermark to pdf free', 'no account mark pdf', 'no watermark pdf watermark', 'get pdf watermark online', 'save stamp pdf online', 'confidential watermark pdf for phone', 'export draft watermark pdf online', 'add watermark to pdf on iphone', 'add text to pdf pages for phone', 'turn pdf watermark free', 'no signup add text to pdf pages', 'make watermark pdf free free', 'get mark pdf free', 'draft watermark pdf converter', 'in browser pdf watermark', 'add watermark pdf online easy', 'add text to pdf pages easy', 'no watermark add text to pdf pages', 'make add watermark to pdf online', 'make watermark pdf free online', 'free add text to pdf pages', 'save mark pdf', 'get draft watermark pdf', 'save add text to pdf pages', 'watermark pdf for firefox', 'pdf watermark instant', 'edge add watermark to pdf', 'draft watermark pdf easy', 'add watermark pdf online on android', 'easy add watermark to pdf', 'ipad add watermark pdf online', 'add text to pdf pages for iphone', 'confidential watermark pdf free', 'android pdf watermark', 'free online draft watermark pdf', 'create add watermark pdf online', 'iphone pdf watermark', 'add text to pdf pages instant', 'get add watermark pdf online', 'create mark pdf free', 'draft watermark pdf no upload', 'watermark pdf on browser', 'text watermark pdf for tablet', 'text watermark pdf on firefox', 'convert confidential watermark pdf free', 'watermark pdf free', 'online add watermark pdf online', 'no signup pdf watermark', 'get add text to pdf pages free', 'add watermark to pdf for firefox', 'tablet pdf watermark', 'stamp pdf no account', 'secure draft watermark pdf', 'create text watermark pdf free', 'confidential watermark pdf fast', 'instant watermark pdf', 'without watermark add watermark pdf online', 'no upload mark pdf', 'convert draft watermark pdf free', 'mark pdf for tablet', 'free watermark pdf', 'fast mark pdf', 'no upload add watermark to pdf', 'create stamp pdf free', 'online mark pdf', 'make add text to pdf pages free', 'add watermark pdf online in browser', 'add text to pdf pages on safari', 'no sign up pdf watermark', 'watermark pdf free for phone', 'add watermark pdf online on mobile', 'best stamp pdf', 'pdf watermark fast', 'no upload watermark pdf', 'how to text watermark pdf', 'chrome add watermark pdf online', 'pdf watermark private', 'watermark pdf free on desktop', 'no account watermark pdf', 'turn add watermark pdf online free', 'export add watermark pdf online online', 'watermark pdf free service', 'quick stamp pdf', 'watermark pdf for browser', 'confidential watermark pdf in browser', 'instant mark pdf', 'mobile text watermark pdf', 'watermark pdf free tool', 'text watermark pdf free', 'no signup watermark pdf', 'add text to pdf pages secure', 'watermark pdf free no watermark', 'iphone add watermark pdf online', 'confidential watermark pdf service', 'watermark pdf for chrome', 'confidential watermark pdf for desktop', 'text watermark pdf fast', 'add text to pdf pages no upload', 'watermark pdf on ipad', 'draft watermark pdf on android', 'create add watermark to pdf free', 'turn confidential watermark pdf online', 'how to pdf watermark online', 'get watermark pdf online', 'secure pdf watermark', 'download add text to pdf pages online', 'turn watermark pdf', 'mark pdf on phone', 'download draft watermark pdf free', 'no upload stamp pdf', 'watermark pdf for edge', 'tablet watermark pdf free', 'download text watermark pdf', 'mark pdf on browser', 'mark pdf maker', 'draft watermark pdf for tablet', 'watermark pdf free no signup', 'watermark pdf on tablet', 'text watermark pdf', 'pdf watermark no signup', 'create stamp pdf online', 'export stamp pdf online', 'text watermark pdf on android', 'get draft watermark pdf free', 'easy watermark pdf free', 'chrome text watermark pdf'],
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
    keywords: ['pdf to image easy', 'turn pdf to jpg converter online', 'create convert pdf to jpg', 'safari pdf to jpg', 'convert pdf to images instant', 'pdf page to image fast', 'pdf page to image app', 'export convert pdf to png online', 'pdf to png converter secure', 'without watermark convert pdf to jpg', 'make convert pdf to images free', 'pdf to png for tablet', 'pdf to image on edge', 'chrome pdf to image free', 'firefox convert pdf to png', 'pdf to jpg on tablet', 'fast pdf to images', 'pdf to png converter converter', 'no account save pdf as images', 'phone pdf to png', 'turn convert pdf to png free', 'tablet convert pdf to images', 'convert pdf to png', 'no signup pdf to png online', 'pdf page to image easy', 'save pdf as images on firefox', 'pdf to jpg online tool', 'export pdf pages as images for chrome', 'turn pdf page to image', 'create pdf to png online free', 'download pdf page to image', 'save pdf as images on safari', 'pdf to image free no account', 'save pdf to png converter', 'pdf to png tool', 'save export pdf pages as images', 'pdf page to image for browser', 'turn pdf to png converter free', 'pdf to images website', 'make export pdf pages as images', 'ipad pdf to image', 'export pdf to jpg converter online', 'export pdf to jpg converter', 'pdf to png converter no upload', 'export pdf pages as images for browser', 'pdf to jpg converter on iphone', 'get convert pdf to jpg free', 'save pdf to jpg free', 'how to convert pdf to png', 'make convert pdf to images', 'free pdf to image free', 'iphone save pdf as images', 'pdf to png converter private', 'pdf to jpg on ipad', 'get pdf to png online free', 'get convert pdf to png online', 'how to save pdf as images', 'in browser pdf to png converter', 'safari save pdf as images', 'export pdf pages as images free online', 'free convert pdf to images', 'convert pdf to jpg private', 'pdf page to image quick', 'turn pdf to png converter online', 'iphone convert pdf to png', 'firefox pdf to png', 'convert export pdf pages as images', 'convert pdf to jpg no sign up', 'pdf to images free', 'iphone export pdf pages as images', 'pdf page to image free', 'pdf to image no account', 'download save pdf as images online', 'get convert pdf to images online', 'pdf to jpg on mobile', 'export pdf pages as images on mobile', 'export pdf pages as images no sign up', 'instant convert pdf to images', 'turn convert pdf to images online', 'android save pdf as images', 'pdf to jpg secure', 'create convert pdf to png free', 'pdf to image for mobile', 'without watermark pdf to images', 'pdf to png online for chrome', 'get pdf to jpg online online', 'no sign up pdf to image free', 'online pdf to jpg', 'pdf to jpg on chrome', 'export convert pdf to png free', 'pdf to jpg converter for iphone', 'quick pdf to jpg', 'private pdf to jpg converter', 'save convert pdf to jpg', 'no sign up pdf to png converter', 'pdf to image on desktop', 'pdf to images for ipad', 'quick pdf to png', 'best save pdf as images', 'convert pdf to images easy', 'no sign up convert pdf to images', 'no watermark pdf to png online', 'pdf to jpg online free', 'download pdf to jpg online free', 'export pdf pages as images on desktop', 'turn pdf page to image free', 'phone pdf to jpg', 'pdf to jpg for android', 'browser convert pdf to images', 'pdf to jpg converter online', 'get pdf to jpg converter', 'firefox pdf to image', 'pdf page to image no account', 'pdf to image free on safari', 'pdf to jpg online for safari', 'quick pdf to png converter', 'export pdf to image free free', 'pdf to image free for safari', 'create pdf page to image free', 'pdf page to image website', 'pdf to png converter for safari', 'turn pdf to image free online', 'safari pdf page to image', 'pdf to png fast', 'convert convert pdf to images free', 'convert pdf to images no sign up', 'instant pdf to image', 'make pdf to jpg online free', 'save pdf to png online', 'chrome pdf to jpg', 'android pdf page to image', 'convert pdf to png maker', 'free pdf to png', 'convert pdf to png free', 'turn save pdf as images', 'save pdf to png converter online', 'easy pdf to png converter', 'export pdf pages as images website', 'pdf to jpg on safari', 'save pdf as images', 'convert pdf to png on ipad', 'pdf to images quick', 'free online pdf to image free', 'pdf to png on ipad', 'save pdf as images on iphone', 'convert pdf to jpg on ipad', 'create pdf to jpg free', 'export pdf pages as images for phone', 'pdf to jpg converter tool', 'edge pdf page to image', 'download pdf to jpg converter online', 'pdf to jpg online on ipad', 'fast convert pdf to images', 'download pdf to png free', 'save pdf as images secure', 'convert save pdf as images free', 'private pdf to jpg', 'pdf to images private no upload', 'pdf to images free online', 'export pdf to png online online', 'download pdf to png online free', 'desktop pdf to image free', 'pdf to jpg website', 'turn pdf to image online', 'pdf to image free for phone', 'export pdf to png', 'download convert pdf to png online', 'pdf page to image for ipad', 'ipad convert pdf to png', 'no sign up pdf to images', 'convert pdf to png instant', 'desktop pdf to jpg converter', 'pdf to image free for chrome', 'convert pdf to jpg no signup', 'pdf to jpg converter no upload', 'how to pdf to jpg online online', 'create save pdf as images free', 'ipad pdf to image free', 'save pdf to image free online', 'no upload convert pdf to images', 'pdf to image online', 'get pdf to png converter online', 'create pdf to image free free', 'ipad pdf to png online', 'no watermark pdf to jpg', 'make pdf to image', 'create pdf to jpg converter online', 'convert pdf to png no watermark', 'convert pdf to images on browser', 'pdf to jpg for desktop', 'pdf to png online on tablet', 'how to pdf to jpg', 'no signup pdf to jpg converter', 'pdf to image no sign up', 'pdf to jpg converter converter', 'make save pdf as images free', 'convert pdf to png for edge', 'how to export pdf pages as images online', 'instant pdf to jpg online', 'convert pdf to jpg converter'],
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
    short: 'Arrange Meesho shipping labels 4 per A4 page for easy printing.',
    heading: 'Print Meesho labels 4 per page',
    intro:
      'Upload your Meesho label PDF and get a clean A4 sheet with four labels per page, ready to print and cut.',
    title: 'Meesho Label PDF — 4 Labels Per Page Free',
    description:
      'Arrange Meesho shipping labels 4 per A4 page for easy printing. Free, private and done in your browser — no uploads, no watermarks. No sign-up.',
    keywords: ['meesho label pdf', 'meesho shipping label 4 per page', 'meesho label print sheet', 'meesho label pdf 4 per page', 'print meesho labels a4', 'meesho label sheet maker', 'meesho label pdf free', 'meesho shipping label print', 'meesho label 4 per page', 'meesho label pdf no upload', 'meesho label sheet online', 'meesho label print free', 'meesho label pdf private', 'meesho label pdf browser', 'meesho label pdf no watermark'],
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
    short: 'Arrange Amazon shipping labels 4 per A4 page for easy printing.',
    heading: 'Print Amazon labels 4 per page',
    intro:
      'Upload your Amazon label PDF and get a clean A4 sheet with four labels per page, ready to print and cut.',
    title: 'Amazon Label PDF — 4 Labels Per Page Free',
    description:
      'Arrange Amazon shipping labels 4 per A4 page for easy printing. Free, private and done in your browser — no uploads, no watermarks. No sign-up.',
    keywords: ['amazon label pdf', 'amazon shipping label 4 per page', 'amazon label print sheet', 'amazon label pdf 4 per page', 'print amazon labels a4', 'amazon label sheet maker', 'amazon label pdf free', 'amazon shipping label print', 'amazon label 4 per page', 'amazon label pdf no upload', 'amazon label sheet online', 'amazon label print free', 'amazon label pdf private', 'amazon label pdf browser', 'amazon label pdf no watermark'],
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
    short: 'Arrange Flipkart shipping labels 4 per A4 page for easy printing.',
    heading: 'Print Flipkart labels 4 per page',
    intro:
      'Upload your Flipkart label PDF and get a clean A4 sheet with four labels per page, ready to print and cut.',
    title: 'Flipkart Label PDF — 4 Labels Per Page Free',
    description:
      'Arrange Flipkart shipping labels 4 per A4 page for easy printing. Free, private and done in your browser — no uploads, no watermarks. No sign-up.',
    keywords: ['flipkart label pdf', 'flipkart shipping label 4 per page', 'flipkart label print sheet', 'flipkart label pdf 4 per page', 'print flipkart labels a4', 'flipkart label sheet maker', 'flipkart label pdf free', 'flipkart shipping label print', 'flipkart label 4 per page', 'flipkart label pdf no upload', 'flipkart label sheet online', 'flipkart label print free', 'flipkart label pdf private', 'flipkart label pdf browser', 'flipkart label pdf no watermark'],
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
    short: 'Convert Word DOCX documents into clean, print-ready PDFs.',
    heading: 'Convert Word to PDF',
    intro:
      'Upload a Word .docx file and turn it into a PDF. Headings and paragraphs are kept clean, and nothing leaves your device.',
    title: 'Word to PDF — Convert DOCX to PDF Free',
    description:
      'Convert Word DOCX files to PDF free in your browser. Headings and paragraphs stay clean, with no upload, no sign-up and no watermark. Free and easy.',
    keywords: ['word to pdf', 'docx to pdf', 'convert word to pdf free', 'word to pdf converter', 'docx to pdf online', 'word to pdf no upload', 'word to pdf private', 'word to pdf browser', 'word to pdf no watermark', 'docx to pdf free'],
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
    short: 'Turn PDF files into editable Word documents in your browser.',
    heading: 'Convert PDF to Word',
    intro:
      'Upload a PDF and get an editable Word document. Text is extracted page by page and opens in Word, Google Docs or any editor.',
    title: 'PDF to Word — Free Editable DOC Converter',
    description:
      'Convert PDF files to editable Word documents free in your browser. Text is extracted page by page with no upload, no sign-up and no watermark.',
    keywords: ['pdf to word', 'pdf to doc', 'convert pdf to word free', 'pdf to word converter', 'pdf to docx online', 'pdf to word no upload', 'pdf to word private', 'pdf to word browser', 'pdf to word no watermark', 'editable pdf to word'],
    icon: 'word',
    kind: 'pdf',
    accepts: 'application/pdf',
    steps: [
      'Choose the PDF you want to convert to Word.',
      'Click Convert to Word to extract the text page by page.',
      'Download the .doc file and edit it in Word or Google Docs.',
    ],
    faq: [
      { q: 'Is PDF to Word free?', a: 'Yes. It is free with no account, no watermark and no daily limit.' },
      { q: 'Are my PDFs uploaded?', a: 'No. The PDF is read inside your browser, so nothing is sent to a server.' },
      { q: 'Can I edit scanned PDFs?', a: 'Scanned PDFs have no selectable text. This tool needs a PDF with text and will tell you when none is found.' },
    ],
  },
  {
    slug: 'excel-to-pdf',
    name: 'Excel to PDF',
    navLabel: 'Excel to PDF',
    short: 'Convert Excel XLSX spreadsheets into clean, printable PDF tables.',
    heading: 'Convert Excel to PDF',
    intro:
      'Upload an Excel .xlsx file and get a PDF with every sheet as a landscape table. Column headers repeat on each page.',
    title: 'Excel to PDF — Convert XLSX to PDF Free',
    description:
      'Convert Excel XLSX spreadsheets to PDF free in your browser. Tables keep rows and columns with no upload, no sign-up and no watermark. Easy online.',
    keywords: ['excel to pdf', 'xlsx to pdf', 'convert excel to pdf free', 'excel to pdf converter', 'xlsx to pdf online', 'excel to pdf no upload', 'excel to pdf private', 'excel to pdf browser', 'excel to pdf no watermark', 'spreadsheet to pdf'],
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
    short: 'Turn PDF text and tables into an editable Excel spreadsheet.',
    heading: 'Convert PDF to Excel',
    intro:
      'Upload a PDF and get an editable Excel file. Each page is arranged into rows and columns so you can edit the data.',
    title: 'PDF to Excel — Free XLS Table Converter',
    description:
      'Convert PDF tables to editable Excel spreadsheets free in your browser. Text is arranged row by row with no upload, no sign-up and no watermark.',
    keywords: ['pdf to excel', 'pdf to xls', 'convert pdf to excel free', 'pdf to excel converter', 'pdf to xls online', 'pdf to excel no upload', 'pdf to excel private', 'pdf to excel browser', 'pdf to excel no watermark', 'pdf table to excel'],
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

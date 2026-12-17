export type ToolLink = { slug: string; name: string; short: string };

export const toolLinks: ToolLink[] = [
  { slug: 'images-to-pdf', name: 'Images to PDF', short: 'Combine photos into one PDF.' },
  { slug: 'jpg-to-pdf', name: 'JPG to PDF', short: 'Turn JPG photos into a PDF.' },
  { slug: 'merge-pdf', name: 'Merge PDF', short: 'Join several PDFs into one.' },
  { slug: 'split-pdf', name: 'Split PDF', short: 'Cut a PDF into pages or ranges.' },
  { slug: 'pdf-to-images', name: 'PDF to images', short: 'Export pages as JPG or PNG.' },
  { slug: 'meesho-label-pdf', name: 'Meesho Labels', short: 'Print 4 Meesho labels per page.' },
  { slug: 'amazon-label-pdf', name: 'Amazon Labels', short: 'Print 4 Amazon labels per page.' },
  { slug: 'flipkart-label-pdf', name: 'Flipkart Labels', short: 'Print 4 Flipkart labels per page.' },
];

export type ToolTheme = {
  accent: string;
  soft: string;
  dark: string;
  layout: 0 | 1 | 2;
  eyebrow: string;
};

/** One visual theme per tool: used for the share card and the tab icon. */
export const toolThemes: Record<string, ToolTheme> = {
  'images-to-pdf': {
    accent: '#4338ca',
    soft: '#eeedfb',
    dark: '#1e1b4b',
    layout: 0,
    eyebrow: 'Images to PDF',
  },
  'jpg-to-pdf': {
    accent: '#0f766e',
    soft: '#e6f4f1',
    dark: '#0b3b37',
    layout: 2,
    eyebrow: 'JPG to PDF',
  },
  'merge-pdf': {
    accent: '#b45309',
    soft: '#fdf0e3',
    dark: '#4a2506',
    layout: 1,
    eyebrow: 'Merge PDF',
  },
  'split-pdf': {
    accent: '#be123c',
    soft: '#fde8ee',
    dark: '#4c0519',
    layout: 0,
    eyebrow: 'Split PDF',
  },
  'extract-pages': {
    accent: '#0369a1',
    soft: '#e4f1fb',
    dark: '#082f49',
    layout: 2,
    eyebrow: 'Extract PDF pages',
  },
  'remove-pages': {
    accent: '#b91c1c',
    soft: '#fdeaea',
    dark: '#450a0a',
    layout: 1,
    eyebrow: 'Remove PDF pages',
  },
  'rotate-pdf': {
    accent: '#7c3aed',
    soft: '#f0e9fe',
    dark: '#2e1065',
    layout: 0,
    eyebrow: 'Rotate PDF',
  },
  'page-numbers': {
    accent: '#047857',
    soft: '#e3f6ef',
    dark: '#022c22',
    layout: 2,
    eyebrow: 'Add page numbers',
  },
  watermark: {
    accent: '#c2410c',
    soft: '#fdeee4',
    dark: '#431407',
    layout: 1,
    eyebrow: 'Add watermark',
  },
  'pdf-to-images': {
    accent: '#1d4ed8',
    soft: '#e6edfd',
    dark: '#172554',
    layout: 2,
    eyebrow: 'PDF to images',
  },
};

const fallback: ToolTheme = {
  accent: '#4338ca',
  soft: '#eeedfb',
  dark: '#1e1b4b',
  layout: 0,
  eyebrow: 'PDF tool',
};

export const themeFor = (slug: string): ToolTheme => toolThemes[slug] ?? fallback;

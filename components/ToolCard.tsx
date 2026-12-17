import Icon from './Icon';
import type { Tool } from '@/lib/tools';

const anchors: Record<string, string> = {
  'images-to-pdf': 'Convert images to PDF online',
  'jpg-to-pdf': 'Convert JPG to PDF online',
  'merge-pdf': 'Merge PDF online',
  'split-pdf': 'Split PDF online',
  'extract-pages': 'Extract PDF pages online',
  'remove-pages': 'Remove PDF pages online',
  'rotate-pdf': 'Rotate PDF online',
  'page-numbers': 'Add page numbers to PDF online',
  watermark: 'Add watermark to PDF online',
  'pdf-to-images': 'Convert PDF to images online',
  'meesho-label-pdf': 'Print Meesho labels 4 per page',
  'amazon-label-pdf': 'Print Amazon labels 4 per page',
  'flipkart-label-pdf': 'Print Flipkart labels 4 per page',
  'word-to-pdf': 'Convert Word to PDF online',
  'pdf-to-word': 'Convert PDF to Word online',
  'excel-to-pdf': 'Convert Excel to PDF online',
  'pdf-to-excel': 'Convert PDF to Excel online',
};

export default function ToolCard({ tool }: { tool: Tool }) {
  return (
    <a href={`/tools/${tool.slug}`} className="tool-card">
      <span className={`tool-icon icon-${tool.icon}`} aria-hidden="true">
        <Icon name={tool.icon} size={20} strokeWidth={1.8} />
      </span>
      <div>
        <h3>{anchors[tool.slug] ?? tool.name}</h3>
        <p>{tool.short}</p>
      </div>
      <span className="arrow" aria-hidden="true">
        <Icon name="arrow" size={15} />
      </span>
    </a>
  );
}

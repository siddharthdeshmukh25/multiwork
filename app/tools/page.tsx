import type { Metadata } from 'next';
import Link from 'next/link';
import ToolCard from '@/components/ToolCard';
import BannerAd from '@/components/BannerAd';
import { tools } from '@/lib/tools';

export const metadata: Metadata = {
  title: 'All PDF Tools — Free Online PDF Converters',
  description:
    'All MultiWork PDF tools in one place: convert images to PDF, merge, split, rotate, edit pages, add page numbers or watermarks. Free, in your browser.',
  keywords: ['pdf tools','all pdf tools','free pdf tools online','pdf converter tools','images to pdf','jpg to pdf','merge pdf','split pdf'],
  alternates: { canonical: '/tools' },
};

export default function ToolsIndexPage() {
  const imageTools = tools.filter((tool) => tool.kind === 'image');
  const pdfTools = tools.filter((tool) => tool.kind === 'pdf');

  return (
    <>
      <div className="wrap">
        <div className="crumbs">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>All tools</span>
        </div>

        <header className="tool-head" style={{ paddingTop: 20 }}>
          <h1>All PDF tools</h1>
          <p>
            {tools.length} small tools that each do one job properly. Nothing needs an account and no
            file is uploaded — everything is processed inside your browser.
          </p>
        </header>
      </div>

      <div className="wrap" style={{ paddingBottom: 40 }}>
        <div className="section-head">
          <div>
            <h2>Images and photos</h2>
            <p>
              Turn pictures into documents, or documents into pictures. Use the{' '}
              <Link href="/tools/images-to-pdf">Images to PDF converter</Link> to combine
              JPG, PNG or WebP photos into one file.
            </p>
          </div>
        </div>
        <div className="tool-grid">
          {imageTools.map((tool) => (
            <ToolCard tool={tool} key={tool.slug} />
          ))}
        </div>
      </div>

      <div className="wrap" style={{ paddingBottom: 48 }}>
        <div className="section-head">
          <div>
            <h2>PDF files</h2>
            <p>Join, divide, clean up and stamp existing documents.</p>
          </div>
        </div>
        <div className="tool-grid">
          {pdfTools.map((tool) => (
            <ToolCard tool={tool} key={tool.slug} />
          ))}
        </div>
      </div>

      <div className="wrap">
        <div className="ad-row">
          <BannerAd slot="tools-index" />
        </div>
      </div>

      <div className="wrap">
        <div className="ad-row">
          <BannerAd slot="tools-index-bottom" />
        </div>
      </div>

      <div className="wrap" style={{ paddingBottom: 64 }}>
        <div className="faq">
          <details>
            <summary>Do these tools work offline?</summary>
            <p>
              Once a page has loaded, the processing itself needs no network. Very large documents
              still need the tab to stay open until they finish.
            </p>
          </details>
          <details>
            <summary>Why are there no tools for compressing or editing text?</summary>
            <p>
              Those jobs either need a server to touch the file or are unreliable in a browser. We
              would rather ship a small set that works every time than a long list that half works.
            </p>
          </details>
        </div>
      </div>
    </>
  );
}

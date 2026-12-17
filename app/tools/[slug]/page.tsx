import type { Metadata } from 'next';
import type { ComponentType } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import ToolCard from '@/components/ToolCard';
import AdSlot from '@/components/AdSlot';
import ToolAdLayout from '@/components/ToolAdLayout';
import { SITE_NAME, SITE_URL, relatedTools, toolBySlug, tools } from '@/lib/tools';

import ImagesToPdf from '@/components/tools/ImagesToPdf';
import JpgToPdf from '@/components/tools/JpgToPdf';
import MergePdf from '@/components/tools/MergePdf';
import SplitPdf from '@/components/tools/SplitPdf';
import ExtractPages from '@/components/tools/ExtractPages';
import RemovePages from '@/components/tools/RemovePages';
import RotatePdf from '@/components/tools/RotatePdf';
import PageNumbers from '@/components/tools/PageNumbers';
import Watermark from '@/components/tools/Watermark';
import PdfToImages from '@/components/tools/PdfToImages';
import LabelTool from '@/components/tools/LabelTool';
import WordToPdf from '@/components/tools/WordToPdf';
import PdfToWord from '@/components/tools/PdfToWord';
import ExcelToPdf from '@/components/tools/ExcelToPdf';
import PdfToExcel from '@/components/tools/PdfToExcel';
import ImagesToPdfGuide from '@/components/tools/ImagesToPdfGuide';
import ToolShowcase from '@/components/ToolShowcase';

const components: Record<string, ComponentType> = {
  'images-to-pdf': ImagesToPdf,
  'jpg-to-pdf': JpgToPdf,
  'merge-pdf': MergePdf,
  'split-pdf': SplitPdf,
  'extract-pages': ExtractPages,
  'remove-pages': RemovePages,
  'rotate-pdf': RotatePdf,
  'page-numbers': PageNumbers,
  watermark: Watermark,
  'pdf-to-images': PdfToImages,
  'meesho-label-pdf': () => <LabelTool marketplace="meesho" />,
  'amazon-label-pdf': () => <LabelTool marketplace="amazon" />,
  'flipkart-label-pdf': () => <LabelTool marketplace="flipkart" />,
  'word-to-pdf': WordToPdf,
  'pdf-to-word': PdfToWord,
  'excel-to-pdf': ExcelToPdf,
  'pdf-to-excel': PdfToExcel,
};

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = toolBySlug(slug);
  if (!tool) return { title: 'Tool not found' };

  const favicon = {
    url: `/api/tool-icon/${tool.slug}`,
    type: 'image/png',
    sizes: '64x64',
  };

  return {
    title: tool.title,
    description: tool.description,
    keywords: tool.keywords,
    alternates: { canonical: `/tools/${tool.slug}` },
    icons: { icon: [favicon], apple: [{ ...favicon, sizes: '180x180' }] },
    openGraph: {
      type: 'website',
      url: `${SITE_URL}/tools/${tool.slug}`,
      siteName: SITE_NAME,
      title: tool.title,
      description: tool.description,
    },
    twitter: {
      card: 'summary_large_image',
      title: tool.title,
      description: tool.description,
    },
  };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = toolBySlug(slug);
  const Component = components[slug];
  if (!tool || !Component) notFound();

  const related = relatedTools(tool.slug);
  const isImageGuide = slug === 'images-to-pdf' || slug === 'jpg-to-pdf';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Tools', item: `${SITE_URL}/tools` },
          {
            '@type': 'ListItem',
            position: 3,
            name: tool.name,
            item: `${SITE_URL}/tools/${tool.slug}`,
          },
        ],
      },
      {
        '@type': 'WebApplication',
        name: `${tool.name} — ${SITE_NAME}`,
        url: `${SITE_URL}/tools/${tool.slug}`,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        description: tool.description,
        offers: [
          { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
          { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        ],
        featureList: tool.keywords,
      },
      {
        '@type': 'HowTo',
        name: `How to use ${tool.name}`,
        step: tool.steps.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          text: step,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: tool.faq.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <ToolAdLayout slug={tool.slug}>
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/tools">Tools</Link>
          <span>/</span>
          <span>{tool.name}</span>
        </nav>

        <div className="tool-page">
          <header className="tool-head">
            <h1>{tool.heading}</h1>
            <p>{tool.intro}</p>
          </header>

          <div className="workspace">
            <Component />
          </div>

          <p
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 7,
              marginTop: 14,
              fontSize: 13,
              color: 'var(--ink-3)',
            }}
          >
            <Icon name="lock" size={14} />
            Processed on your device. No upload, no account, no watermark.
          </p>

          <div className="ad-row ad-row-hero">
            <AdSlot slot={`tool-${tool.slug}`} variant="hero" />
          </div>

          {isImageGuide ? (
            <ImagesToPdfGuide slug={slug} />
          ) : (
            <>
              <ToolShowcase tool={tool} />

              <div className="ad-row">
                <AdSlot slot={`tool-${tool.slug}-mid1`} />
              </div>

              <section style={{ marginTop: 44, maxWidth: 760 }}>
                <h2 style={{ fontSize: 21 }}>Common questions</h2>
                <div className="faq" style={{ marginTop: 6 }}>
                  {tool.faq.map((item) => (
                    <details key={item.q}>
                      <summary>{item.q}</summary>
                      <p>{item.a}</p>
                    </details>
                  ))}
                </div>
              </section>

              <section style={{ marginTop: 46 }}>
                <div className="section-head">
                  <div>
                    <h2 style={{ fontSize: 21 }}>Other tools</h2>
                    <p>Most people need more than one of these.</p>
                  </div>
                  <Link href="/tools" className="btn btn-outline">
                    All tools
                  </Link>
                </div>
                <div className="tool-grid">
                  {related.map((item) => (
                    <ToolCard tool={item} key={item.slug} />
                  ))}
                </div>
              </section>

              <div className="ad-row">
                <AdSlot slot={`tool-${tool.slug}-mid2`} />
              </div>
            </>
          )}

          <div className="ad-row ad-row-bottom">
            <AdSlot slot={`tool-${tool.slug}-bottom`} />
          </div>

        </div>
      </div>
      </ToolAdLayout>
    </>
  );
}

import type { Metadata, Viewport } from 'next';
import './globals.css';
import './theme.css';
import './studio.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ServiceWorker from '@/components/ServiceWorker';
import CookieConsent from '@/components/CookieConsent';
import { Analytics } from '@vercel/analytics/next';
import ConsentMode from '@/components/ConsentMode';
import Script from 'next/script';

const SITE = 'https://www.multiwork.in';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: 'Free PDF Tools Online — 100% Private, Instant & No Upload | MultiWork',
    template: '%s | MultiWork',
  },
  description:
    '⚡ 100% Free PDF tools running directly in your browser—zero file uploads, total privacy. Merge, split, compress, edit, and convert images to PDF instantly without sign-up or watermarks. Secure, lightning-fast, and completely unrestricted. Try it now!',
  applicationName: 'MultiWork',
  authors: [{ name: 'MultiWork' }],
  manifest: '/manifest.webmanifest',
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: '/logo-512.png', sizes: '512x512', type: 'image/png' }],
    apple: [{ url: '/logo-512.png', sizes: '512x512' }],
  },
  openGraph: {
    type: 'website',
    url: SITE,
    siteName: 'MultiWork',
    title: 'Free PDF Tools Online — 100% Private, Instant & No Upload | MultiWork',
    description:
      '⚡ 100% Free PDF tools running directly in your browser—zero file uploads, total privacy. Merge, split, compress, edit, and convert images to PDF instantly without sign-up or watermarks.',

  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free PDF Tools Online — 100% Private, Instant & No Upload | MultiWork',
    description:
      '⚡ 100% Free PDF tools running directly in your browser—zero file uploads, total privacy. Merge, split, compress, edit, and convert images to PDF instantly.',
  },
  other: {
    monetag: '527af25891ada7b35123c65f85ce15cc',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#4338ca',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <ServiceWorker />
        <ConsentMode />
        <CookieConsent />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7174268794296112"
          crossOrigin="anonymous"
          strategy="lazyOnload"
        />
        <Analytics />
      </body>
    </html>
  );
}

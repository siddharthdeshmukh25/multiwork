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
    default: 'Free Online PDF & Image Tools — No Upload | MultiWork',
    template: '%s | MultiWork',
  },
  description:
    'Free PDF tools in your browser: merge, split, rotate, number, watermark and convert images to PDF. No uploads, no sign-up, no watermarks. 100% private.',
  applicationName: 'MultiWork',
  authors: [{ name: 'MultiWork' }],
  manifest: '/manifest.webmanifest',
  robots: { index: true, follow: true },
  // Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION to the content value from
  // Google Search Console (Settings -> Ownership verification -> HTML tag).
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
  icons: {
    icon: [{ url: '/logo-512.png', sizes: '512x512', type: 'image/png' }],
    apple: [{ url: '/logo-512.png', sizes: '512x512' }],
  },
  openGraph: {
    type: 'website',
    url: SITE,
    siteName: 'MultiWork',
    title: 'Free Online PDF & Image Tools — No Upload | MultiWork',
    description:
      'Free PDF tools in your browser: merge, split, rotate, number, watermark and convert images to PDF. No uploads, no sign-up, no watermarks. 100% private.',

  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Online PDF & Image Tools — No Upload | MultiWork',
    description:
      'Free PDF tools in your browser: merge, split, rotate, number, watermark and convert images to PDF. No uploads, no sign-up, no watermarks. 100% private.',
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
        <Analytics />
      </body>
    </html>
  );
}

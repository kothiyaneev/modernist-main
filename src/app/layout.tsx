// app/layout.tsx
import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import { AppProviders } from '@/components/providers/AppProviders';
import { PageTransition } from '@/components/providers/PageTransition'; // Assuming PageTransition is fine to import here or move to AppProviders?
// PageTransition wraps children.
// If PageTransition is imported here, it might complain if it's Client component used in Server component without 'use client'?
// No, PageTransition has 'use client'.
import './globals.css';

// ── FONTS ──
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
  preload: true,
  fallback: ['Georgia', 'Times New Roman', 'serif'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
  fallback: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
});

// ── METADATA ──
export const metadata: Metadata = {
  metadataBase: new URL('https://modernist.in'),
  title: { default: 'MODERNIST', template: '%s | MODERNIST' },
  description: 'Modern Everyday Wear — Premium fashion for the contemporary wardrobe.',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'MODERNIST',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'MODERNIST' }],
  },
  manifest: '/manifest.json',
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://api.modernist.in" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body
        className="antialiased"
        style={{ WebkitTapHighlightColor: 'transparent' }}
      >
        <AppProviders>
          {/* PageTransition needs direct import or integration */}
          <PageTransition>
            {children}
          </PageTransition>
        </AppProviders>
      </body>
    </html>
  );
}

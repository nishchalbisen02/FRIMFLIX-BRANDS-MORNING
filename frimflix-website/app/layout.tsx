import type { Metadata } from 'next';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import './globals.css';
import { SmoothScroll } from '@/components/ui/SmoothScroll';
import { CustomCursor } from '@/components/ui/CustomCursor';

export const metadata: Metadata = {
  metadataBase: new URL('https://frimflix.com'),
  title: {
    default: "FRIMFLIX — Building Brands. Sharing Ideas. Shaping Culture.",
    template: '%s — FRIMFLIX',
  },
  description:
    "FRIMFLIX is a brand-first company at the intersection of branding, design, technology, media, marketing, AI, startups, and business. Brand's Morning is its flagship editorial platform.",
  openGraph: {
    title: 'FRIMFLIX — Building Brands. Sharing Ideas. Shaping Culture.',
    description:
      "FRIMFLIX is a brand-first company at the intersection of branding, design, technology, media, marketing, AI, startups, and business.",
    siteName: 'FRIMFLIX',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FRIMFLIX — Building Brands. Sharing Ideas. Shaping Culture.',
    description:
      "FRIMFLIX is a brand-first company at the intersection of branding, design, technology, media, marketing, AI, startups, and business.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-body bg-paper text-ink antialiased">
        <SmoothScroll>{children}</SmoothScroll>
        <CustomCursor />
      </body>
    </html>
  );
}

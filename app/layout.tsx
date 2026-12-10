import './globals.css';
import './site-motion.css';
import { MotionMain } from '@/components/layout/motion-main';
import type { Metadata } from 'next';
import { Manrope, Playfair_Display } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { SmoothScroll } from '@/components/smooth-scroll';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.northpeakgrowth.com'),
  title: {
    default: 'Optivance — SEO & Website Optimization Agency',
    template: '%s | Optivance',
  },
  description:
    'We help businesses grow their online visibility, improve website performance, and turn valuable content into measurable organic growth.',
  openGraph: {
    type: 'website',
    siteName: 'Optivance',
    images: [{ url: 'https://bolt.new/static/og_default.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: [{ url: 'https://bolt.new/static/og_default.png' }],
  },
  alternates: { canonical: '/' },
};

export const viewport = {
  themeColor: '#0F0A0A',
} as const;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${manrope.variable} ${playfair.variable} font-sans`}>
        <ThemeProvider>
          <SmoothScroll>
            <Navbar />
            <MotionMain>{children}</MotionMain>
            <Footer />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}

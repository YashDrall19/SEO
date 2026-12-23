import { siteConfig } from '@/lib/site';
import './globals.css';
import './site-motion.css';
import type { Metadata, Viewport } from 'next';
import { Manrope, Playfair_Display } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { SmoothScroll } from '@/components/smooth-scroll';
import { AppProvider } from '@/components/providers/app-provider';
import { SiteChrome } from '@/components/layout/site-chrome';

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
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.tagline, template: '%s | RankPilot' },
  description: siteConfig.description,
  openGraph: { type: 'website', siteName: siteConfig.name },
};

export const viewport: Viewport = { themeColor: '#0F0A0A' };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${manrope.variable} ${playfair.variable} font-sans`}>
        <ThemeProvider>
          <AppProvider>
            <SmoothScroll>
              <SiteChrome>{children}</SiteChrome>
            </SmoothScroll>
          </AppProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

import { siteConfig } from '@/lib/site';
import type { Metadata } from 'next';
// Globe option: swap the active import below for this one.
import { HomeHero } from '@/components/home/home-hero';
// import { HomeHero } from '@/components/home/gallery-hero';
import { HomeSections } from '@/components/home/home-sections';
import { AuditModal } from '@/components/audit-modal';

export const metadata: Metadata = {
  title: siteConfig.tagline,
  description: siteConfig.description,
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeSections />
      <AuditModal />
    </>
  );
}

import type { Metadata } from 'next';
import { HomeHero } from '@/components/home/home-hero';
import { HomeSections } from '@/components/home/home-sections';

export const metadata: Metadata = {
  title: 'SEO & Website Optimization Agency — Turn Traffic Into Growth',
  description:
    'We help businesses grow their online visibility, improve website performance, and turn valuable content into measurable organic growth. Get your free SEO audit.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeSections />
    </>
  );
}

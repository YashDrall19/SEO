import type { Metadata } from 'next';
import { PageHero, Italic } from '@/components/layout/page-hero';
import { ResourcesClient } from '@/components/resources-client';

export const metadata: Metadata = {
  title: 'Resources — SEO & Website Growth Insights',
  description:
    'Practical guides on SEO, website performance, technical SEO, blog optimization and digital growth.',
  alternates: { canonical: '/resources' },
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title={<>SEO <Italic>Resources</Italic></>}
        description="Explore keyword research, publishing, technical SEO and ways to track organic traffic."
      />
      <section className="bg-base pt-6 md:pt-10">
        <ResourcesClient />
      </section>
    </>
  );
}

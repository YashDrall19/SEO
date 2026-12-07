import type { Metadata } from 'next';
import { PageHero, Italic } from '@/components/layout/page-hero';
import { ResourcesClient } from '@/components/resources-client';

export const metadata: Metadata = {
  title: 'Resources — SEO & Website Growth Insights',
  description:
    'Practical guides on SEO, website performance, technical SEO, blog optimization and digital growth from the Northpeak Growth editorial team.',
  alternates: { canonical: '/resources' },
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title={<>Insights That Help Your Website <Italic>Grow.</Italic></>}
        description="Practical, experience-based guides on SEO, performance, technical health and content — written for the people who actually ship websites."
      />
      <section className="bg-base pt-6 md:pt-10">
        <ResourcesClient />
      </section>
    </>
  );
}

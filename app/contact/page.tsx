import type { Metadata } from 'next';
import { PageHero, Italic } from '@/components/layout/page-hero';
import { ContactPageClient } from '@/components/contact-page-client';

export const metadata: Metadata = {
  title: 'Contact RankPilot',
  description:
    'Contact RankPilot about SEO tools, publishing, plan options or a free SEO audit.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Contact <Italic>RankPilot</Italic></>}
        description="Ask about a plan, request a free trial or get a free SEO audit."
      />
      <section className="bg-base pt-4 md:pt-8">
        <ContactPageClient />
      </section>
    </>
  );
}

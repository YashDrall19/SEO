import type { Metadata } from 'next';
import { PageHero, Italic } from '@/components/layout/page-hero';
import { ContactPageClient } from '@/components/contact-page-client';

export const metadata: Metadata = {
  title: 'Contact — Start Your Website Growth Conversation',
  description:
    'Get in touch about SEO optimization, website performance, content optimization or technical SEO. Request a free website audit or send us a message.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let&apos;s Talk About Your Website&apos;s <Italic>Growth.</Italic></>}
        description="Ask a question, describe a problem, or request your free website audit. We reply to every message within one business day."
      />
      <section className="bg-base pt-4 md:pt-8">
        <ContactPageClient />
      </section>
    </>
  );
}

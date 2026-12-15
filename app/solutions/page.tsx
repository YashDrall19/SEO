import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHero, Italic } from '@/components/layout/page-hero';
import { StaggerGroup, StaggerItem } from '@/components/motion-primitives';
import { servicePages, workflow } from '@/lib/services';
import { siteConfig } from '@/lib/site';
import { FaqAccordion } from '@/components/faq-accordion';
import { homeFaqs } from '@/lib/content';
import { CTAButton } from '@/components/ui/cta-button';

export const metadata = {
  title: 'SEO Tools and Publishing',
  description: siteConfig.description,
  alternates: { canonical: '/solutions' },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero eyebrow="Solutions" title={<>Your Complete <Italic>SEO Growth Platform.</Italic></>}
        description={siteConfig.description}>
        <CTAButton href="/pricing">Compare Plans</CTAButton>
      </PageHero>
      <StaggerGroup className="mx-auto grid max-w-7xl gap-6 px-5 pb-20 md:grid-cols-2 md:px-8 lg:grid-cols-6">
        {servicePages.map(({ name, slug, description, icon: Icon }, i) => (
          <StaggerItem key={slug} className={i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}>
            <Link href={`/solutions/${slug}`} className="motion-card block h-full rounded-2xl border border-hair bg-card p-8">
              <Icon aria-hidden className="mb-5 h-8 w-8 text-accent" />
              <h2 className="flex items-center justify-between gap-3 text-xl font-bold">{name}<ArrowRight size={18} aria-hidden /></h2>
              <p className="mt-3 leading-relaxed text-muted">{description}</p>
            </Link>
          </StaggerItem>
        ))}
      </StaggerGroup>
      <section className="bg-base-2 px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold">How <Italic>RankPilot</Italic> Works</h2>
          <StaggerGroup className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {workflow.map(({ title, description, icon: Icon }) => (
              <StaggerItem key={title}>
                <div className="motion-card h-full rounded-2xl border border-hair bg-card p-7">
                  <Icon aria-hidden className="text-accent" />
                  <h3 className="mt-4 text-xl font-bold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-5 py-20">
        <h2 className="mb-8 text-3xl font-bold">RankPilot FAQ</h2>
        <FaqAccordion items={homeFaqs} />
      </section>
    </>
  );
}

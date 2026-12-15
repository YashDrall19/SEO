import { PageHero, Italic } from '@/components/layout/page-hero';
import { PricingPlans } from '@/components/pricing-plans';
import { StaggerGroup, Reveal } from '@/components/motion-primitives';
import { FaqAccordion } from '@/components/faq-accordion';
import { homeFaqs } from '@/lib/content';

export const metadata = {
  title: 'Pricing | Free, Pro and Enterprise',
  description: 'Compare RankPilot plans, SEO tools, credits and support options.',
  alternates: { canonical: '/pricing' },
};

export default function PricingPage() {
  return (
    <>
      <PageHero eyebrow="Pricing" title={<>Flexible Pricing for <Italic>Every Growth Stage</Italic></>}
        description="Start free, upgrade anytime." />
      <section className="mx-auto max-w-6xl px-5 pb-20 md:px-8">
        <StaggerGroup className="grid gap-6 md:grid-cols-3">
          <PricingPlans />
        </StaggerGroup>
      </section>
      <section className="bg-base-2 px-5 py-20">
        <Reveal className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-3xl font-bold">Plans and support</h2>
          <FaqAccordion items={homeFaqs.filter(item => /free|plan/i.test(item.question))} />
        </Reveal>
      </section>
    </>
  );
}

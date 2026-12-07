import type { Metadata } from 'next';
import { PageHero, Italic } from '@/components/layout/page-hero';
import { PricingPlans } from '@/components/pricing-plans';
import { AuditCTA } from '@/components/audit-cta';
import { Reveal } from '@/components/motion-primitives';

export const metadata: Metadata = {
  title: 'Pricing — SEO & Website Optimization Plans',
  description:
    'Transparent monthly and annual plans for SEO optimization, website performance, content optimization and technical SEO. Compare Starter, Growth and Premium plans.',
  alternates: { canonical: '/pricing' },
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={<>Invest in Better Performance. <Italic>Grow With Confidence.</Italic></>}
        description="Simple plans that scale with your website. Every tier includes real optimization work, transparent reporting, and a clear roadmap — never a black box."
      />
      <PricingPlans />
      <section className="bg-base-2 py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <Reveal>
            <div className="rounded-2xl border border-hair bg-card p-8 md:p-12">
              <h2 className="text-2xl font-extrabold tracking-tight text-primary md:text-3xl">
                Not sure which plan fits? <em className="font-display italic text-accent">Start with the audit.</em>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
                Request a free audit first — we will show you the biggest opportunities on your website,
                then recommend the plan that matches the work.
              </p>
              <div className="mt-8">
                <AuditCTA compact />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

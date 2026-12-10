'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Minus, ArrowRight } from 'lucide-react';
import { CTAButton } from '@/components/ui/cta-button';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/motion-primitives';
import { SectionHeading } from '@/components/layout/page-hero';
import { FaqAccordion } from '@/components/faq-accordion';
import { plans, comparisonTable, pricingFaqs, type ComparisonRow } from '@/lib/pricing';

function Cell({ value }: { value: string | boolean }) {
  if (typeof value === 'string') {
    return <span className="text-sm text-muted">{value}</span>;
  }
  return value ? (
    <Check className="mx-auto h-4 w-4 text-accent" aria-label="Included" />
  ) : (
    <Minus className="mx-auto h-4 w-4 text-muted/50" aria-label="Not included" />
  );
}

function HeaderCell({ children }: { children: React.ReactNode }) {
  return (
    <th scope="col" className="px-4 py-4 text-center text-xs font-bold uppercase tracking-[0.14em] text-muted">
      {children}
    </th>
  );
}

function Row({ row }: { row: ComparisonRow }) {
  return (
    <tr className="border-t border-hair">
      <th scope="row" className="px-4 py-4 text-left text-sm font-semibold text-primary">
        {row.feature}
      </th>
      <td className="px-4 py-4 text-center"><Cell value={row.starter} /></td>
      <td className="px-4 py-4 text-center"><Cell value={row.growth} /></td>
      <td className="px-4 py-4 text-center"><Cell value={row.premium} /></td>
    </tr>
  );
}

export function PricingPlans() {
  const [annual, setAnnual] = useState(false);

  return (
    <>
      <section className="bg-base py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal className="flex flex-col items-center">
            <div className="inline-flex rounded-full border border-hair bg-card p-1">
              {(['Monthly', 'Annual'] as const).map((label) => {
                const isAnnual = label === 'Annual';
                const active = annual === isAnnual;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setAnnual(isAnnual)}
                    aria-pressed={active}
                    className={`relative rounded-full px-6 py-2 text-sm font-semibold transition-colors duration-300 ${
                      active ? 'text-[#F8FAFC]' : 'text-muted hover:text-primary'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="billing-pill"
                        className="absolute inset-0 rounded-full bg-accent"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative">
                      {label}
                      {isAnnual && <span className="ml-2 text-xs font-bold opacity-80">Save 10%</span>}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <StaggerGroup className="mt-12 grid gap-6 lg:grid-cols-3">
            {plans.map((plan) => {
              const price = annual ? plan.annual : plan.monthly;
              return (
                <StaggerItem key={plan.id}>
                  <div
                    className={`motion-card relative flex h-full flex-col rounded-2xl border p-8 transition-all duration-500 ease-out hover:-translate-y-1.5 ${
                      plan.recommended
                        ? 'border-accent/60 bg-card shadow-[0_0_40px_-12px_var(--accent)]'
                        : 'border-hair bg-card hover:border-accent/50'
                    }`}
                  >
                    {plan.recommended && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-xs font-bold text-[#F8FAFC]">
                        Recommended
                      </span>
                    )}
                    <h2 className="text-lg font-bold text-primary">{plan.name}</h2>
                    <p className="mt-1 min-h-[48px] text-sm leading-relaxed text-muted">{plan.description}</p>
                    <p className="mt-5 flex items-baseline gap-2">
                      <span className="text-5xl font-extrabold tracking-tight text-primary">${price}</span>
                      <span className="text-sm text-muted">/month{annual ? ', billed annually' : ''}</span>
                    </p>
                    <ul className="mt-7 flex-1 space-y-2.5">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-muted">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 rounded-lg border border-hair bg-base px-4 py-3 text-xs leading-relaxed text-muted">
                      <span className="font-semibold text-primary">Support: </span>{plan.support}
                    </p>
                    <CTAButton href="/contact" variant={plan.recommended ? 'primary' : 'outline'} className="mt-6 w-full" withArrow={false}>
                      Get Started
                    </CTAButton>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
          <Reveal>
            <p className="mt-8 text-center text-xs text-muted">
              Placeholder prices for demonstration — configure your rates in one central configuration file.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-base-2 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Compare Plans"
              title={<>Every Feature, <em className="font-display italic text-accent">Side by Side.</em></>}
              align="center"
            />
          </Reveal>
          <Reveal delay={0.1} className="mt-12 overflow-x-auto rounded-2xl border border-hair bg-card">
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr className="border-b border-hair bg-base">
                  <th scope="col" className="px-4 py-4 text-left text-xs font-bold uppercase tracking-[0.14em] text-muted">Feature</th>
                  <HeaderCell>Starter</HeaderCell>
                  <HeaderCell>Growth</HeaderCell>
                  <HeaderCell>Premium</HeaderCell>
                </tr>
              </thead>
              <tbody>
                {comparisonTable.map((row) => <Row key={row.feature} row={row} />)}
              </tbody>
            </table>
          </Reveal>
          <Reveal>
            <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-hair bg-card p-8 text-center md:flex-row md:justify-between md:text-left">
              <div>
                <h3 className="text-xl font-bold text-primary">Need something bigger?</h3>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">
                  Multi-brand portfolios, enterprise sites, migrations and custom scope are priced individually.
                  Tell us about your setup and we will build a plan around it.
                </p>
              </div>
              <CTAButton href="/contact" variant="primary" className="shrink-0">
                Request a Custom Plan
                <ArrowRight className="h-4 w-4" />
              </CTAButton>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-base py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Pricing FAQ"
              title={<>Questions About <em className="font-display italic text-accent">Our Plans.</em></>}
              align="center"
            />
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <FaqAccordion items={pricingFaqs} />
          </Reveal>
        </div>
      </section>
    </>
  );
}

'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/motion-primitives';
import { CTAButton } from '@/components/ui/cta-button';
import { FaqAccordion } from '@/components/faq-accordion';
import { SectionHeading, Italic } from '@/components/layout/page-hero';
import { servicesNav, type ServicePageData } from '@/lib/services';
import { AlertTriangle, Compass, Layers, ClipboardCheck, LineChart, Smile } from 'lucide-react';

const icons = [AlertTriangle, Compass, Layers, ClipboardCheck, LineChart, Smile];

export function ServicePageClient({ service }: { service: ServicePageData }) {
  const others = servicesNav.filter((s) => s.slug !== service.slug);

  return (
    <>
      {/* Hero */}
      <section className="motion-hero relative overflow-hidden bg-base pb-20 pt-32 md:pb-24 md:pt-44">
        <div aria-hidden className="glow-spot pointer-events-none absolute -top-40 right-[-160px] h-[480px] w-[640px] rounded-full" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-accent">
              Solutions · {service.name}
            </p>
            <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight text-primary md:text-6xl">
              {service.heroTitle} <em className="font-display italic text-accent">{service.heroHighlight}</em>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{service.heroDescription}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <CTAButton href="/contact" size="lg">Request a Consultation</CTAButton>
              <CTAButton href="/solutions" variant="outline" size="lg" withArrow={false}>All Solutions</CTAButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What it is / Why */}
      <section className="border-y border-hair bg-base-2 py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-xl font-bold text-primary">What it is</h2>
            <p className="mt-3 leading-relaxed text-muted">{service.whatItIs}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-xl font-bold text-primary">Why businesses need it</h2>
            <p className="mt-3 leading-relaxed text-muted">{service.whyNeeded}</p>
          </Reveal>
        </div>
      </section>

      {/* Problems */}
      <section className="bg-base py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Problems We Solve"
              title={<>Sounds Familiar? <em className="font-display italic text-accent">We Fix These.</em></>}
            />
          </Reveal>
          <StaggerGroup className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {service.problems.map((p, i) => {
              const Icon = icons[i % icons.length];
              return (
                <StaggerItem key={p}>
                  <div className="motion-card flex h-full items-start gap-4 rounded-xl border border-hair bg-card p-6">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/12 text-accent">
                      <Icon className="h-4 w-4" />
                    </span>
                    <p className="text-sm leading-relaxed text-muted">{p}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-base-2 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Our Approach"
              title={<>How We <em className="font-display italic text-accent">Work.</em></>}
            />
          </Reveal>
          <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-2">
            {service.approach.map((a, i) => (
              <StaggerItem key={a.title}>
                <div className="motion-card h-full rounded-2xl border border-hair bg-card p-8">
                  <span className="font-display text-3xl italic text-accent/50">0{i + 1}</span>
                  <h3 className="mt-3 text-lg font-bold text-primary">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{a.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Features */}
      <section className="bg-base py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="What's Included"
              title={<>Detailed Service <em className="font-display italic text-accent">Features.</em></>}
            />
          </Reveal>
          <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {service.features.map((f) => (
              <StaggerItem key={f.title}>
                <div className="motion-card h-full rounded-2xl border border-hair bg-card p-7 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-accent/50">
                  <CheckCircle2 className="h-5 w-5 text-accent" />
                  <h3 className="mt-4 font-bold text-primary">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Process + Benefits */}
      <section className="border-y border-hair bg-base-2 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-2">
          <div>
            <Reveal>
              <SectionHeading eyebrow="Process" title={<>Our <em className="font-display italic text-accent">Sequence.</em></>} />
            </Reveal>
            <div className="mt-10 space-y-0">
              {service.process.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.05}>
                  <div className="flex gap-5 border-l border-hair pb-8 pl-6 last:pb-0" style={{ borderLeft: '1px solid var(--border)' }}>
                    <span className="relative -left-[31px] top-0 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hair bg-card text-xs font-bold text-accent">
                      {i + 1}
                    </span>
                    <div className="-ml-2">
                      <h3 className="font-bold text-primary">{p.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{p.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <div>
            <Reveal>
              <SectionHeading eyebrow="Benefits" title={<>What You <em className="font-display italic text-accent">Gain.</em></>} />
            </Reveal>
            <div className="mt-10 space-y-3">
              {service.benefits.map((b, i) => (
                <Reveal key={b} delay={i * 0.05}>
                  <div className="motion-card flex items-start gap-3 rounded-xl border border-hair bg-card p-5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <p className="text-sm font-medium leading-relaxed text-primary">{b}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case study placeholder */}
      <section className="bg-base py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <Reveal>
            <div className="motion-card rounded-2xl border border-hair bg-card p-8 md:p-10">
              <span className="inline-flex rounded-full border border-hair px-3 py-1 text-xs font-semibold text-muted">
                Sample Case Study · {service.caseStudy.industry}
              </span>
              <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-primary md:text-3xl">What This Looks Like in Practice</h2>
              <div className="mt-6 space-y-4">
                <p className="leading-relaxed text-muted"><span className="font-semibold text-primary">Challenge — </span>{service.caseStudy.challenge}</p>
                <p className="leading-relaxed text-muted"><span className="font-semibold text-primary">Strategy — </span>{service.caseStudy.strategy}</p>
                <p className="leading-relaxed text-muted"><span className="font-semibold text-primary">Result — </span>{service.caseStudy.result}</p>
              </div>
              <p className="mt-5 text-xs text-muted">Demo content with placeholder metrics — not a verified client outcome.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-base-2 py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <Reveal>
            <SectionHeading eyebrow="FAQ" title={<><em className="font-display italic text-accent">{service.shortName}</em> Questions.</>} align="center" />
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <FaqAccordion items={service.faqs} />
          </Reveal>
        </div>
      </section>

      {/* CTA + other services */}
      <section className="bg-base py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <div className="rounded-2xl bg-accent p-10 text-center md:p-14">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#F8FAFC] md:text-4xl">
                Ready to fix your <em className="font-display italic">{service.name.toLowerCase()}?</em>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[#F8FAFC]/85">
                Start with a free audit — we will show you exactly where your website stands and what to fix first.
              </p>
              <div className="mt-8 flex justify-center">
                <a
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-md bg-[#F8FAFC] px-8 py-4 text-base font-semibold text-[#0F0A0A] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Get Your Free Audit
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </Reveal>
          <div className="mt-14">
            <p className="text-center text-xs font-bold uppercase tracking-[0.22em] text-muted">Explore other solutions</p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  href={`/solutions/${o.slug}`}
                  className="rounded-full border border-hair px-5 py-2.5 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  {o.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

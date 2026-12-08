'use client';

import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useRef, useState } from 'react';
import { Search, Gauge, PenLine, Wrench, ArrowRight } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/motion-primitives';
import { SectionHeading } from '@/components/layout/page-hero';
import { ServiceMarquee } from '@/components/service-marquee';
import { Counter } from '@/components/counter';
import { FaqAccordion } from '@/components/faq-accordion';
import { TestimonialCarousel } from '@/components/testimonial-carousel';
import { CTAButton } from '@/components/ui/cta-button';
import { stats } from '@/lib/site';
import { caseStudies, testimonials, homeFaqs } from '@/lib/content';
import { plans } from '@/lib/pricing';
import Link from 'next/link';

const marqueeItems = [
  'SEO Strategy', 'Website Optimization', 'Technical SEO', 'Content Marketing',
  'Blog Optimization', 'Organic Growth', 'Performance Optimization', 'Digital Strategy',
];

const trustLogos = ['VERTEX', 'Brightline', 'NORDIK', 'Alta&Co', 'MERIDIAN', 'Kitehouse'];

const serviceCards = [
  {
    icon: Search,
    title: 'SEO Optimization',
    description: 'Make your website impossible for the right customers to miss in search results.',
    points: ['Keyword strategy', 'On-page SEO', 'Metadata optimization', 'Internal linking'],
    href: '/solutions/seo-optimization',
  },
  {
    icon: Gauge,
    title: 'Website Optimization',
    description: 'A faster, smoother website that ranks better and converts more visitors.',
    points: ['Speed optimization', 'Core Web Vitals', 'Image optimization', 'Mobile experience'],
    href: '/solutions/website-optimization',
  },
  {
    icon: PenLine,
    title: 'Blog & Content Optimization',
    description: 'Turn the articles you already have into a reliable source of organic traffic.',
    points: ['Blog SEO', 'Content audits', 'Keyword mapping', 'Content refreshes'],
    href: '/solutions/blog-optimization',
  },
  {
    icon: Wrench,
    title: 'Technical SEO',
    description: 'Fix the invisible foundation that decides whether your SEO can succeed at all.',
    points: ['Crawlability & indexing', 'Sitemap optimization', 'Schema markup', 'Technical audits'],
    href: '/solutions/technical-seo',
  },
];

const benefits = [
  {
    title: 'Data-Driven Recommendations',
    description: 'Every suggestion is backed by evidence — rankings, analytics, and user data — never guesswork or gut feeling.',
  },
  {
    title: 'Continuous Optimization',
    description: 'Search changes monthly. Our programs keep your website ahead of shifts, not reacting to them after traffic is lost.',
  },
  {
    title: 'Transparent Reporting',
    description: 'You always know what we did, what moved, and what comes next. No black boxes, no vanity metrics.',
  },
  {
    title: 'Dedicated Expert Support',
    description: 'Direct access to the specialist actually working on your website — not a rotating cast of account managers.',
  },
];

const processSteps = [
  { num: '01', title: 'Discover', description: 'Understand your business, goals and existing website.' },
  { num: '02', title: 'Audit', description: 'Analyze SEO, content, website performance and technical issues.' },
  { num: '03', title: 'Strategize', description: 'Create a prioritized optimization roadmap.' },
  { num: '04', title: 'Optimize', description: 'Implement improvements and refine your website.' },
  { num: '05', title: 'Monitor & Grow', description: 'Track performance, report progress and continuously improve.' },
];

export function HomeSections() {
  return (
    <>
      <TrustStrip />
      <ServiceMarquee items={marqueeItems} />
      <Introduction />
      <CoreSolutions />
      <WhyChooseUs />
      <Process />
      <Statistics />
      <CaseStudiesSection />
      <Testimonials />
      <PricingPreview />
      <FAQ />
      <FinalCTA />
    </>
  );
}

function TrustStrip() {
  return (
    <section className="border-y border-hair bg-base-2 py-10">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <p className="text-center text-sm font-medium text-muted">
            Helping ambitious businesses build a stronger digital presence.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-12 gap-y-5 opacity-60">
            {trustLogos.map((logo) => (
              <span key={logo} className="text-lg font-extrabold tracking-wide text-muted" aria-label={`${logo} wordmark`}>
                {logo}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Introduction() {
  return (
    <section className="bg-base py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
        <Reveal>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-accent">Our Philosophy</p>
          <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-primary md:text-5xl">
            Better Visibility. Faster Websites.{' '}
            <em className="font-display italic text-accent">Smarter Growth.</em>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
            SEO, performance and content optimization are not separate services — they are one
            system. Search visibility brings the right visitors, website performance keeps them
            engaged, and optimized content turns their attention into measurable growth.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            When all three work together, every page on your website does more work for your
            business. That is the philosophy behind everything we build for our clients.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative overflow-hidden rounded-2xl border border-hair bg-card p-8 md:p-10">
            <div aria-hidden className="glow-spot pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full" />
            <div className="relative flex flex-col items-center gap-6">
              {[serviceCards[0], serviceCards[1], serviceCards[2]].map((s, i) => (
                <div key={s.title} className="w-full">
                  <div className="flex items-center gap-4 rounded-xl border border-hair bg-base-2 px-5 py-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/12 text-accent">
                      <s.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-primary">{s.title}</p>
                      <p className="text-sm text-muted">{s.points[0]} · {s.points[1]}</p>
                    </div>
                  </div>
                  {i < 2 && (
                    <div className="mx-auto h-5 w-px bg-accent/40" aria-hidden />
                  )}
                </div>
              ))}
              <div className="w-full rounded-xl bg-accent px-5 py-4 text-center">
                <p className="font-bold text-[#F8FAFC]">Measurable Organic Growth</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CoreSolutions() {
  return (
    <section className="bg-base-2 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Core Solutions"
            title={<>Everything Your Website Needs to <em className="font-display italic text-accent">Grow.</em></>}
            description="Four focused disciplines, one coordinated program. Each service strengthens the others."
          />
        </Reveal>
        <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2">
          {serviceCards.map((card) => (
            <StaggerItem key={card.title}>
              <Link
                href={card.href}
                className="group block h-full rounded-2xl border border-hair bg-card p-8 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-xl"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/12 text-accent transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <card.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-xl font-bold text-primary">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{card.description}</p>
                <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2">
                  {card.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-[13px] text-muted">
                      <span className="h-1 w-1 rounded-full bg-accent" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  Explore service
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="bg-base py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose Us"
            title={<>Optimization That Goes Beyond <em className="font-display italic text-accent">Rankings.</em></>}
            description="Rankings are a means, not the goal. Everything we do ladders up to real business outcomes."
          />
        </Reveal>
        <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <StaggerItem key={b.title}>
              <div className="group h-full rounded-2xl border border-hair bg-card p-7 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-accent/50">
                <span className="font-display text-4xl italic text-accent/50">0{i + 1}</span>
                <h3 className="mt-4 font-bold text-primary">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{b.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

function Process() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const markerRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [activeStep, setActiveStep] = useState(0);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start center', 'end center'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    const linePosition = 8 + (timeline.clientHeight - 16) * progress;
    const timelineTop = timeline.getBoundingClientRect().top;
    const reachedStep = markerRefs.current.reduce((lastReached, marker, index) => {
      if (!marker) return lastReached;
      const markerCenter = marker.getBoundingClientRect().top - timelineTop + marker.offsetHeight / 2;
      return markerCenter <= linePosition ? index : lastReached;
    }, 0);

    setActiveStep((current) => (current === reachedStep ? current : reachedStep));
  });

  return (
    <section className="bg-base-2 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Our Process"
            title={<>A Clear Path to <em className="font-display italic text-accent">Better Performance.</em></>}
            description="A proven sequence that removes guesswork and keeps every month of work moving in the same direction."
          />
        </Reveal>
        <div className="relative mt-14">
          <div aria-hidden className="absolute left-[19px] top-2 h-[calc(100%-16px)] w-px bg-hair md:left-1/2" />
          <motion.div
            aria-hidden
            className="absolute left-[19px] top-2 h-[calc(100%-16px)] w-px origin-top bg-accent shadow-[0_0_10px_2px_var(--accent)] md:left-1/2"
            style={{ scaleY: scrollYProgress }}
          />
          <div ref={timelineRef} className="space-y-10">
            {processSteps.map((step, i) => (
              <Reveal key={step.num} delay={i * 0.05}>
                <div className={`relative flex gap-6 md:w-1/2 ${i % 2 === 1 ? 'md:ml-auto md:pl-14' : 'md:pr-14 md:text-right'}`}>
                  <span
                    ref={(marker) => {
                      markerRefs.current[i] = marker;
                    }}
                    className={`absolute top-1 flex h-10 w-10 items-center justify-center rounded-full border text-xs font-bold transition-all duration-500 ease-out ${
                      i <= activeStep
                        ? 'border-accent bg-accent text-[#F8FAFC] shadow-[0_0_24px_-4px_var(--accent)]'
                        : 'border-hair bg-card text-accent'
                    } ${
                      i % 2 === 1 ? 'left-[-21px] md:-left-5' : 'md:-right-5 md:left-auto'
                    } left-0`}
                    style={i % 2 === 1 ? {} : { right: undefined }}
                  >
                    {step.num}
                  </span>
                  <div className="ml-14 md:ml-0">
                    <h3 className={`text-lg font-bold transition-colors duration-500 ${i <= activeStep ? 'text-accent' : 'text-primary'}`}>
                      {step.title}
                    </h3>
                    <p className={`mt-1 text-sm leading-relaxed transition-colors duration-500 ${i <= activeStep ? 'text-primary' : 'text-muted'}`}>
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Statistics() {
  return (
    <section className="border-y border-hair bg-base py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <StaggerGroup className="grid grid-cols-2 gap-10 lg:grid-cols-4">
          {stats.map((s) => (
            <StaggerItem key={s.label} className="text-center">
              <p className="text-4xl font-extrabold tracking-tight text-primary md:text-5xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
        <Reveal>
          <p className="mt-10 text-center text-xs text-muted">
            Illustrative placeholder figures — replace with your own business metrics.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function CaseStudiesSection() {
  return (
    <section className="bg-base py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Case Studies"
            title={<>Real Problems. <em className="font-display italic text-accent">Smarter Solutions.</em></>}
            description="Representative example projects with placeholder metrics. Replace with your verified client results."
          />
        </Reveal>
        <StaggerGroup className="mt-12 grid gap-6 lg:grid-cols-3">
          {caseStudies.map((cs) => (
            <StaggerItem key={cs.title}>
              <div className="group flex h-full flex-col rounded-2xl border border-hair bg-card p-8 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-accent/50">
                <span className="inline-flex w-fit rounded-full border border-hair px-3 py-1 text-xs font-semibold text-muted">
                  {cs.industry}
                </span>
                <h3 className="mt-4 text-lg font-bold leading-snug text-primary">{cs.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted"><span className="font-semibold text-primary">Challenge — </span>{cs.challenge}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted"><span className="font-semibold text-primary">Strategy — </span>{cs.strategy}</p>
                <ul className="mt-4 space-y-1.5">
                  {cs.improvements.map((imp) => (
                    <li key={imp} className="flex items-center gap-2 text-sm font-medium text-accent">
                      <span className="h-1 w-1 rounded-full bg-accent" aria-hidden />
                      {imp}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-accent">
                  View case study
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-base-2 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Testimonials"
            title={<>Growth Stories From <em className="font-display italic text-accent">Our Clients.</em></>}
            description="Placeholder testimonials shown for demonstration — replace with verified client feedback."
            align="center"
          />
        </Reveal>
        <Reveal delay={0.1} className="mt-12">
          <TestimonialCarousel items={testimonials} />
        </Reveal>
      </div>
    </section>
  );
}

function PricingPreview() {
  return (
    <section className="bg-base py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Pricing"
            title={<>Choose the Support Your Business <em className="font-display italic text-accent">Needs.</em></>}
            description="Placeholder pricing shown — configure your rates in one central file."
            align="center"
          />
        </Reveal>
        <StaggerGroup className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <StaggerItem key={plan.id}>
              <div
                className={`relative flex h-full flex-col rounded-2xl border p-8 transition-all duration-500 ease-out hover:-translate-y-1.5 ${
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
                <h3 className="text-lg font-bold text-primary">{plan.name}</h3>
                <p className="mt-1 min-h-[40px] text-sm text-muted">{plan.description}</p>
                <p className="mt-4">
                  <span className="text-4xl font-extrabold text-primary">${plan.monthly}</span>
                  <span className="text-sm text-muted">/month</span>
                </p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {plan.features.slice(0, 5).map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-muted">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
                <CTAButton href="/pricing" variant={plan.recommended ? 'primary' : 'outline'} className="mt-8 w-full" withArrow={false}>
                  View Plan
                </CTAButton>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
        <Reveal>
          <div className="mt-10 text-center">
            <CTAButton href="/pricing" variant="outline">Compare All Plans</CTAButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="bg-base-2 py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title={<>Questions, <em className="font-display italic text-accent">Answered.</em></>}
            align="center"
          />
        </Reveal>
        <Reveal delay={0.1} className="mt-12">
          <FaqAccordion items={homeFaqs} />
        </Reveal>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-accent py-20 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#F8FAFC]/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
        <Reveal>
          <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-[#F8FAFC] md:text-5xl">
            Your Website Has More Potential. <em className="font-display italic">Let&apos;s Unlock It.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#F8FAFC]/85 md:text-lg">
            Get a clearer picture of what&apos;s holding your website back and discover the
            opportunities waiting to be explored.
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-md bg-[#F8FAFC] px-8 py-4 text-base font-semibold text-[#0F0A0A] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              Get Your Free Website Audit
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import { PageHero, SectionHeading, Italic } from '@/components/layout/page-hero';
import { CTAButton } from '@/components/ui/cta-button';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/motion-primitives';

export const metadata: Metadata = {
  title: 'About — Our Approach to SEO & Website Growth',
  description:
    'Learn about our mission, approach and core values. We help businesses build a stronger digital future through SEO, performance and content optimization.',
  alternates: { canonical: '/about' },
};

const values = [
  {
    title: 'Evidence Over Opinion',
    description: 'Recommendations rooted in data — rankings, analytics and real user behavior — never trends or guesswork.',
  },
  {
    title: 'Transparency by Default',
    description: 'You see what we did, why we did it, and what it changed. Reports written for humans, not to fill a page count.',
  },
  {
    title: 'Long-Term Thinking',
    description: 'Optimization compounds. We build strategies that keep paying in year two, not just quick wins that fade.',
  },
  {
    title: 'Craft in the Details',
    description: 'Metadata, markup, milliseconds — the small things that separate a good website from a great one.',
  },
];

const approach = [
  {
    num: '01',
    title: 'Understand the business first',
    description: 'Your goals, your market, your customers. Optimization only matters when it is aimed at business outcomes.',
  },
  {
    num: '02',
    title: 'Diagnose before prescribing',
    description: 'A full audit of SEO, performance, content and technical health — so effort goes where the return is proven.',
  },
  {
    num: '03',
    title: 'Prioritize ruthlessly',
    description: 'A ranked roadmap ordered by impact. The highest-leverage fixes happen first, not the easiest ones.',
  },
  {
    num: '04',
    title: 'Improve, measure, repeat',
    description: 'Continuous optimization with transparent reporting. Every month builds on the last.',
  },
];

const team = [
  { name: 'Team Member Placeholder', role: 'SEO Strategy Lead' },
  { name: 'Team Member Placeholder', role: 'Technical SEO Specialist' },
  { name: 'Team Member Placeholder', role: 'Content Optimization Lead' },
  { name: 'Team Member Placeholder', role: 'Performance Engineer' },
];

const reasons = [
  'A coordinated program across SEO, performance and content — not disconnected tasks',
  'Senior specialists working directly on your website, not junior hand-off chains',
  'Clear, jargon-free reporting you can actually use in business decisions',
  'A partner invested in your growth, because our plans only work when yours do',
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={<>Helping Businesses Build a <Italic>Stronger Digital Future.</Italic></>}
        description="We are a digital growth agency focused on one thing: making websites work harder. Through SEO, performance and content optimization, we turn existing websites into durable sources of organic growth."
      />

      <section className="bg-base py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <StaggerGroup className="grid gap-6 md:grid-cols-2">
            <StaggerItem>
              <div className="motion-card h-full rounded-2xl border border-hair bg-card p-8 md:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">Our Mission</p>
                <h2 className="mt-4 text-2xl font-extrabold leading-snug tracking-tight text-primary md:text-3xl">
                  Make every page on the web work harder for the business behind it.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
                  Most websites sit on untapped potential: pages that almost rank, load times that quietly
                  cost customers, content nobody finds. Our mission is to close that gap — methodically,
                  measurably, and with total transparency.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="motion-card h-full rounded-2xl border border-hair bg-card p-8 md:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">Our Vision</p>
                <h2 className="mt-4 text-2xl font-extrabold leading-snug tracking-tight text-primary md:text-3xl">
                  A web where great businesses are also the visible ones.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
                  Search should reward quality, but only if the quality is legible to search engines and
                  fast enough for real people. We exist to make sure the businesses we work with are
                  both — and stay that way as the web evolves.
                </p>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      <section className="bg-base-2 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Our Approach"
              title={<>A Discipline, Not a <em className="font-display italic text-accent">Checklist.</em></>}
              description="The same four-step discipline runs through everything we do, from a one-page audit to a full optimization program."
            />
          </Reveal>
          <div className="mt-14 space-y-0">
            {approach.map((a, i) => (
              <Reveal key={a.num} delay={i * 0.04}>
                <div className="flex flex-col gap-3 border-t border-hair py-8 last:border-b md:flex-row md:items-center md:gap-12">
                  <span className="font-display text-4xl italic text-accent/60 md:w-24">{a.num}</span>
                  <h3 className="text-xl font-bold text-primary md:w-1/3">{a.title}</h3>
                  <p className="text-sm leading-relaxed text-muted md:flex-1 md:text-base">{a.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-base py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Core Values"
              title={<>How We <em className="font-display italic text-accent">Work.</em></>}
            />
          </Reveal>
          <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2">
            {values.map((v) => (
              <StaggerItem key={v.title}>
                <div className="motion-card h-full rounded-2xl border border-hair bg-card p-8 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-accent/50">
                  <h3 className="text-lg font-bold text-primary">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{v.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="bg-base-2 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Our Team"
              title={<>The People Behind the <em className="font-display italic text-accent">Results.</em></>}
              description="Placeholder team entries — replace with your real specialists."
            />
          </Reveal>
          <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <StaggerItem key={i}>
                <div className="motion-card rounded-2xl border border-hair bg-card p-8 text-center transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-accent/50">
                  <span aria-hidden className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/12 font-display text-2xl italic text-accent">
                    {String.fromCharCode(65 + i)}
                  </span>
                  <h3 className="mt-5 font-bold text-primary">{m.name}</h3>
                  <p className="mt-1 text-sm text-muted">{m.role}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="bg-base py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="Why Businesses Choose Us"
              title={<>A Partner, Not a <em className="font-display italic text-accent">Vendor.</em></>}
            />
            <ul className="mt-8 space-y-4">
              {reasons.map((r) => (
                <li key={r} className="flex items-start gap-3 text-sm leading-relaxed text-muted md:text-base">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />
                  {r}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="motion-card rounded-2xl border border-hair bg-card p-8 text-center md:p-12">
              <h3 className="text-2xl font-extrabold tracking-tight text-primary md:text-3xl">
                Ready to build a stronger <em className="font-display italic text-accent">digital future?</em>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Start with a free website audit and see exactly where the opportunities are.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <CTAButton href="/contact" variant="primary">Get in Touch</CTAButton>
                <CTAButton href="/pricing" variant="outline">View Our Plans</CTAButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

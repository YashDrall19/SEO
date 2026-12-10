import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Search, Gauge, PenLine, Wrench, LifeBuoy } from 'lucide-react';
import { PageHero, SectionHeading, Italic } from '@/components/layout/page-hero';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/motion-primitives';
import { ServiceMarquee } from '@/components/service-marquee';
import { FaqAccordion } from '@/components/faq-accordion';
import { AuditCTA } from '@/components/audit-cta';
import { CTAButton } from '@/components/ui/cta-button';
import { servicesNav } from '@/lib/services';
import { solutionsFaqs } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Solutions — SEO, Performance, Content & Technical Optimization',
  description:
    'Explore our complete optimization services: search engine optimization, website performance, blog and content optimization, technical SEO, and ongoing support.',
  alternates: { canonical: '/solutions' },
};

const iconMap: Record<string, React.ElementType> = {
  Search,
  Gauge,
  PenLine,
  Wrench,
  LifeBuoy,
};

const sections = [
  {
    icon: 'Search',
    name: 'Search Engine Optimization',
    href: '/solutions/seo-optimization',
    what: 'A complete SEO program: keyword strategy, on-page optimization, metadata, and internal linking that build durable search visibility.',
    why: 'Customers search before they buy. If your pages are not visible for those searches, competitors collect the demand you helped create.',
    solves: ['Invisible pages', 'Weak rankings', 'No keyword direction', 'Stagnant traffic'],
    included: ['Keyword strategy & mapping', 'On-page SEO', 'Metadata optimization', 'Internal linking architecture', 'Search visibility monitoring'],
    benefits: ['More qualified organic traffic', 'Higher click-through rates', 'Compounding visibility'],
  },
  {
    icon: 'Gauge',
    name: 'Website Performance Optimization',
    href: '/solutions/website-optimization',
    what: 'Speed, stability, and usability improvements that make your website feel instant on every device.',
    why: 'Slow websites leak visitors and rank worse. Every second of load time quietly taxes every marketing channel you run.',
    solves: ['Slow load times', 'Failing Core Web Vitals', 'Heavy images & scripts', 'Poor mobile experience'],
    included: ['Speed optimization', 'Core Web Vitals remediation', 'Image optimization', 'Mobile experience tuning', 'UX recommendations'],
    benefits: ['Lower bounce rates', 'Better conversions', 'Durable ranking advantage'],
  },
  {
    icon: 'PenLine',
    name: 'Blog & Content Optimization',
    href: '/solutions/blog-optimization',
    what: 'Systematic improvement of your existing articles — structure, keywords, links, and freshness — until they perform.',
    why: 'Content is expensive and most of it underperforms. Optimizing what exists is the fastest, cheapest growth lever most sites ignore.',
    solves: ['Unread blog posts', 'Keyword cannibalization', 'Outdated content', 'Content that never converts'],
    included: ['Content audits', 'Keyword mapping', 'Content structure rework', 'Internal linking', 'Scheduled refreshes'],
    benefits: ['More traffic from existing content', 'Content that feeds conversions', 'Stronger topical authority'],
  },
  {
    icon: 'Wrench',
    name: 'Technical SEO',
    href: '/solutions/technical-seo',
    what: 'Crawlability, indexation, sitemaps, structured data, and site-wide error resolution — the foundation of search visibility.',
    why: 'Technical problems silently erase ranking potential. A single noindex tag or broken sitemap can undo months of work.',
    solves: ['Unindexed pages', 'Broken sitemaps', 'Missing schema', 'Redirect chains & 404s'],
    included: ['Technical audits', 'Crawlability fixes', 'Sitemap optimization', 'Schema markup', 'Broken link repair'],
    benefits: ['Confident indexation', 'Rich result eligibility', 'A stable SEO foundation'],
  },
  {
    icon: 'LifeBuoy',
    name: 'Ongoing Optimization & Support',
    href: '/pricing',
    what: 'A continuous program of monitoring, reporting, and improvement that keeps your website ahead of search changes.',
    why: 'Search shifts monthly. One-time projects decay; ongoing optimization compounds and protects everything you have built.',
    solves: ['Traffic plateaus', 'Regressive performance', 'No in-house expertise', 'Untracked opportunities'],
    included: ['Continuous monitoring', 'Regular optimization cycles', 'Transparent reporting', 'Priority support', 'Strategy calls'],
    benefits: ['Consistent growth', 'Early problem detection', 'Peace of mind'],
  },
];

const comparison = [
  { aspect: 'Best for', values: ['Growing visibility', 'Faster site experience', 'Underperforming blogs', 'Hidden technical issues', 'Long-term peace of mind'] },
  { aspect: 'Typical first results', values: ['4–8 weeks', '1–3 weeks', '3–6 weeks', '2–4 weeks', 'Continuous'] },
  { aspect: 'Engagement model', values: ['Plan or project', 'Plan or project', 'Plan', 'Audit or plan', 'Monthly / annual plan'] },
];

const workflow = [
  { title: 'Audit', description: 'Every engagement starts with a full technical, content, and performance audit.' },
  { title: 'Prioritize', description: 'Findings are ranked by impact and effort, forming a shared roadmap.' },
  { title: 'Implement', description: 'Improvements ship in focused cycles, with nothing left unexplained.' },
  { title: 'Report & Refine', description: 'Results are measured monthly and the roadmap adapts to what the data shows.' },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Solutions"
        title={<>Everything Your Website Needs to <Italic>Perform Better.</Italic></>}
        description="Search visibility, website performance, content, and technical health — four disciplines that work as one system. Explore each in detail, or let us recommend the right starting point for your website."
      >
        <div className="flex flex-wrap gap-4">
          <CTAButton href="/contact" size="lg">Request a Consultation</CTAButton>
          <CTAButton href="#services" variant="outline" size="lg" withArrow={false}>Browse Services</CTAButton>
        </div>
      </PageHero>

      <ServiceMarquee items={['SEO Strategy', 'Website Optimization', 'Technical SEO', 'Content Marketing', 'Blog Optimization', 'Organic Growth']} />

      <section id="services" className="bg-base py-20 md:py-28">
        <div className="mx-auto max-w-7xl space-y-20 px-5 md:px-8">
          {sections.map((s, i) => {
            const Icon = iconMap[s.icon];
            return (
              <Reveal key={s.name}>
                <article className={`grid items-start gap-10 lg:grid-cols-2 ${i % 2 === 1 ? 'lg:[direction:rtl]' : ''}`}>
                  <div className="lg:[direction:ltr]">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/12 text-accent">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-primary md:text-3xl">{s.name}</h2>
                    <p className="mt-4 leading-relaxed text-muted">{s.what}</p>
                    <p className="mt-3 leading-relaxed text-muted">{s.why}</p>
                    <div className="mt-6">
                      <p className="text-xs font-bold uppercase tracking-wider text-primary">Problems it solves</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {s.solves.map((p) => (
                          <li key={p} className="rounded-full border border-hair px-3 py-1 text-xs font-medium text-muted">{p}</li>
                        ))}
                      </ul>
                    </div>
                    <Link
                      href={s.href}
                      className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent"
                    >
                      Explore {s.name}
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                  <div className="motion-card rounded-2xl border border-hair bg-card p-8 lg:[direction:ltr]">
                    <p className="text-xs font-bold uppercase tracking-wider text-accent">What&apos;s included</p>
                    <ul className="mt-4 space-y-2.5">
                      {s.included.map((inc) => (
                        <li key={inc} className="flex items-start gap-2.5 text-sm text-muted">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                          {inc}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 border-t border-hair pt-6">
                      <p className="text-xs font-bold uppercase tracking-wider text-accent">Business benefits</p>
                      <ul className="mt-3 space-y-1.5">
                        {s.benefits.map((b) => (
                          <li key={b} className="text-sm font-medium text-primary">{b}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="bg-base-2 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Compare"
              title={<>Which Service Does Your Website <em className="font-display italic text-accent">Need?</em></>}
              description="A quick comparison of how the services differ — and where each one delivers its first results."
            />
          </Reveal>
          <Reveal delay={0.1} className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[720px] border-separate border-spacing-0 text-left">
              <thead>
                <tr>
                  <th className="border-b border-hair pb-4 pr-6 text-sm font-bold uppercase tracking-wider text-muted">Aspect</th>
                  {['SEO', 'Performance', 'Content', 'Technical', 'Ongoing'].map((h) => (
                    <th key={h} className="border-b border-hair pb-4 pr-6 text-sm font-bold text-primary">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.aspect}>
                    <td className="border-b border-hair py-4 pr-6 text-sm font-semibold text-primary">{row.aspect}</td>
                    {row.values.map((v, i) => (
                      <td key={i} className="border-b border-hair py-4 pr-6 text-sm text-muted">{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="bg-base py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Workflow"
              title={<>How an Engagement <em className="font-display italic text-accent">Runs.</em></>}
            />
          </Reveal>
          <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {workflow.map((w, i) => (
              <StaggerItem key={w.title}>
                <div className="motion-card h-full rounded-2xl border border-hair bg-card p-7">
                  <span className="font-display text-4xl italic text-accent/50">0{i + 1}</span>
                  <h3 className="mt-4 font-bold text-primary">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{w.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="bg-base-2 py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <Reveal>
            <SectionHeading eyebrow="FAQ" title={<>Solutions <em className="font-display italic text-accent">Questions.</em></>} align="center" />
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <FaqAccordion items={solutionsFaqs} />
          </Reveal>
        </div>
      </section>

      <section className="bg-base py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <Reveal>
            <AuditCTA />
          </Reveal>
        </div>
      </section>
    </>
  );
}

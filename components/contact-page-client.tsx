'use client';

import { Mail } from 'lucide-react';
import { Reveal } from '@/components/motion-primitives';
import { siteConfig } from '@/lib/site';
import { AuditForm } from '@/components/audit-form';

export function ContactPageClient() {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-24 md:px-8 lg:grid-cols-[1fr_2fr]">
      <Reveal>
        <Mail aria-hidden className="motion-medallion mb-4 text-accent" />
        <h2 className="text-2xl font-bold">Email RankPilot</h2>
        <a className="mt-3 inline-block font-semibold text-[var(--accent-ink)]" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        <p className="mt-5 leading-relaxed text-muted">For a free SEO audit, include your website URL and the pages you want to improve.</p>
      </Reveal>
      <Reveal delay={0.12}>
        <div className="motion-form rounded-2xl border border-hair bg-card p-6 md:p-10">
          <p className="mb-6 text-sm text-muted">Complete both stages to request your free SEO audit.</p>
          <AuditForm />
        </div>
      </Reveal>
    </div>
  );
}

'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HeroVisual } from './hero-visual';
import { AuditCTA } from '@/components/audit-cta';

const ease = [0.22, 1, 0.36, 1] as const;

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-base pb-20 pt-32 md:pb-28 md:pt-44">
      <div
        aria-hidden
        className="glow-spot pointer-events-none absolute -top-52 right-[-200px] h-[640px] w-[840px] rounded-full"
      />
      <div
        aria-hidden
        className="glow-spot pointer-events-none absolute bottom-[-300px] left-[-200px] h-[560px] w-[640px] rounded-full opacity-70"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 md:px-8 lg:grid-cols-2">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-hair px-4 py-1.5 text-xs font-semibold text-muted"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            SEO & Website Optimization Agency
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="text-4xl font-extrabold leading-[1.08] tracking-tight text-primary md:text-6xl"
          >
            Turn Your Website Into Your{' '}
            <em className="font-display italic text-accent">Strongest Growth Engine.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            We help businesses grow their online visibility, improve website performance, and turn
            valuable content into measurable organic growth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#free-audit"
              className="group inline-flex items-center gap-2 rounded-md bg-accent px-7 py-3.5 text-base font-semibold text-[#F8FAFC] shadow-[0_8px_24px_-8px_var(--accent)] transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
            >
              Get Your Free SEO Audit
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="/solutions"
              className="inline-flex items-center gap-2 rounded-md border border-hair px-7 py-3.5 text-base font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              Explore Our Solutions
            </a>
          </motion.div>
        </div>

        <div className="pb-6 lg:pb-0">
          <HeroVisual />
        </div>
      </div>

      <div id="free-audit" className="relative mx-auto mt-20 max-w-4xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease }}
        >
          <AuditCTA />
        </motion.div>
      </div>
    </section>
  );
}

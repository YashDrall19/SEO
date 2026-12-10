'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HeroVisual } from './hero-visual';

import styles from './hero-visual.module.css';

const ease = [0.22, 1, 0.36, 1] as const;

export function HomeHero() {
  return (
    <section className={`${styles.hero} relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-44`}>
      <div className="relative mx-auto max-w-7xl px-5 text-center md:px-8">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className={`${styles.eyebrow} mb-4 rounded-full border border-hair px-4 py-2 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em]`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
            SEO & Website Optimization Agency
          </motion.div>

          <div className="mb-10">
            <HeroVisual />
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mx-auto max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-primary md:text-6xl"
          >
            Turn Your Website Into Your{' '}
            <em className="font-display font-normal italic text-accent">Strongest Growth Engine.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease }}
            className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted"
          >
            We help businesses grow their online visibility, improve website performance, and turn
            valuable content into measurable organic growth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-md bg-accent px-7 py-3.5 text-base font-semibold text-[#20140d] shadow-[0_8px_24px_-8px_var(--accent)] transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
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
      </div>
    </section>
  );
}

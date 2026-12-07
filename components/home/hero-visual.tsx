'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Gauge, Search, Eye, MousePointerClick } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1] as const;

const chartPoints = [12, 18, 15, 24, 30, 28, 40, 48, 46, 58, 66, 78];
const chartW = 320;
const chartH = 120;
const path = chartPoints
  .map((p, i) => `${i === 0 ? 'M' : 'L'} ${(i / (chartPoints.length - 1)) * chartW} ${chartH - (p / 90) * chartH}`)
  .join(' ');

export function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1, delay: 0.35, ease }}
      className="relative mx-auto w-full max-w-[520px]"
    >
      <motion.div
        aria-hidden
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="relative rounded-2xl border border-hair bg-card p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Organic Traffic</p>
            <p className="mt-1 text-3xl font-extrabold text-primary">
              48,290 <span className="text-sm font-bold text-emerald-400">+18.4%</span>
            </p>
          </div>
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
            <TrendingUp className="h-5 w-5" />
          </span>
        </div>
        <svg viewBox={`0 0 ${chartW} ${chartH + 8}`} className="mt-5 w-full" role="img" aria-label="Organic traffic growth chart">
          <defs>
            <linearGradient id="heroFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d={`${path} L ${chartW} ${chartH} L 0 ${chartH} Z`}
            fill="url(#heroFill)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, delay: 1 }}
          />
          <motion.path
            d={path}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, delay: 0.7, ease }}
          />
        </svg>
        <div className="mt-4 flex items-center justify-between text-xs text-muted">
          <span>Jan</span><span>Apr</span><span>Aug</span><span>Dec</span>
        </div>
      </motion.div>

      <motion.div
        aria-hidden
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="absolute -left-4 -top-8 rounded-xl border border-hair bg-card px-5 py-4 shadow-xl md:-left-14"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
            <Gauge className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Performance</p>
            <p className="text-lg font-extrabold text-primary">98<span className="text-xs text-muted">/100</span></p>
          </div>
        </div>
      </motion.div>

      <motion.div
        aria-hidden
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
        className="absolute -bottom-8 -right-3 rounded-xl border border-hair bg-card px-5 py-4 shadow-xl md:-right-12"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-2/20 text-accent-2">
            <Search className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">SEO Health</p>
            <p className="text-lg font-extrabold text-primary">A+</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        aria-hidden
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute -bottom-6 left-6 rounded-xl border border-hair bg-card px-5 py-4 shadow-xl md:left-2"
      >
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2">
            <Eye className="h-3.5 w-3.5 text-accent" />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Impressions</p>
              <p className="text-sm font-bold text-primary">1.2M</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <MousePointerClick className="h-3.5 w-3.5 text-accent-2" />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Keywords</p>
              <p className="text-sm font-bold text-primary">312</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

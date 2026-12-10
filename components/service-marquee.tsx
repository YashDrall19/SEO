'use client';

import { motion } from 'framer-motion';

interface MarqueeProps {
  items: string[];
}

export function ServiceMarquee({ items }: MarqueeProps) {
  const row = [...items, ...items];
  return (
    <div
      className="relative w-full overflow-hidden border-y border-hair bg-base-2 py-5 marquee-paused"
    >
      <div className="flex w-max animate-marquee items-center gap-0">
        {row.map((item, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className="px-6 text-sm font-semibold uppercase tracking-[0.18em] text-primary md:text-base">
              {item}
            </span>
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent-2" />
          </span>
        ))}
      </div>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-24"
        style={{ background: 'linear-gradient(to right, var(--background-secondary), transparent)' }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-24"
        style={{ background: 'linear-gradient(to left, var(--background-secondary), transparent)' }}
      />
    </div>
  );
}

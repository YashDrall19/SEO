'use client';

import { motion } from 'framer-motion';

interface MarqueeProps {
  items: string[];
  dark?: boolean;
}

export function ServiceMarquee({ items, dark = true }: MarqueeProps) {
  const row = [...items, ...items];
  return (
    <div
      className={`relative w-full overflow-hidden border-y border-hair py-5 marquee-paused ${
        dark ? 'bg-[#1F1A17]' : 'bg-[#0F0A0A]'
      }`}
    >
      <div className="flex w-max animate-marquee items-center gap-0">
        {row.map((item, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className="px-6 text-sm font-semibold uppercase tracking-[0.18em] text-[#F8FAFC]/90 md:text-base">
              {item}
            </span>
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#FBBF24]" />
          </span>
        ))}
      </div>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-24"
        style={{ background: 'linear-gradient(to right, rgba(15,10,10,0.25), transparent)' }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-24"
        style={{ background: 'linear-gradient(to left, rgba(15,10,10,0.25), transparent)' }}
      />
    </div>
  );
}

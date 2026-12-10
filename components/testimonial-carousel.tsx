'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { DepthScene } from './home/depth-scene';
import style from './home/benefit-cards.module.css';
import type { Testimonial } from '@/lib/content';

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i + dir + items.length) % items.length),
    [items.length]
  );

  useEffect(() => {
    if (paused) return;
    timer.current = setInterval(() => go(1), 6500);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, go]);

  const current = items[index];

  return (
    <div
      className="mx-auto max-w-3xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <DepthScene>
      <div className={`${style.card} ${style.quote}`}>
        <Quote aria-hidden className="mx-auto mb-4 h-8 w-8 text-accent" />
        <AnimatePresence mode="wait">
          <motion.figure
            key={index}
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -32 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <blockquote className="text-lg leading-relaxed text-primary md:text-xl">
              “{current.quote}”
            </blockquote>
            <figcaption className="mt-8">
              <p className="font-bold text-primary">{current.name}</p>
              <p className="mt-0.5 text-sm text-muted">
                {current.role} · {current.industry}
              </p>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      </DepthScene>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          aria-label="Previous testimonial"
          onClick={() => go(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-hair text-muted transition-colors hover:border-accent hover:text-accent"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="flex gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
              className="group relative h-2 w-2"
            >
              <span
                className={`absolute inset-0 rounded-full transition-all duration-300 ${
                  i === index ? 'bg-accent' : 'bg-muted/30 group-hover:bg-muted/60'
                }`}
              />
            </button>
          ))}
        </div>
        <button
          aria-label="Next testimonial"
          onClick={() => go(1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-hair text-muted transition-colors hover:border-accent hover:text-accent"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

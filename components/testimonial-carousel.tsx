'use client';

import { type CSSProperties, useCallback, useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { DepthScene } from './home/depth-scene';
import style from './home/benefit-cards.module.css';
import type { Testimonial } from '@/lib/content';

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [order, setOrder] = useState(() => items.map((_, i) => i));
  const [liftingIndex, setLiftingIndex] = useState<number | null>(null);
  const index = order[0] ?? 0;

  useEffect(() => {
    setOrder(items.map((_, i) => i));
    setLiftingIndex(null);
  }, [items]);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const moving = liftingIndex !== null;

  const select = useCallback((next: number) => {
    if (moving || next === index) return;
    if (!reduced) setLiftingIndex(index);
    setOrder(previous => [
      next,
      ...previous.filter(i => i !== index && i !== next),
      index,
    ]);
  }, [index, moving, reduced]);

  useEffect(() => {
    if (paused || reduced || moving || items.length < 2) return;
    const timer = window.setTimeout(() => select((index + 1) % items.length), 4000);
    return () => window.clearTimeout(timer);
  }, [paused, reduced, moving, index, items.length, select]);

  useEffect(() => {
    if (reduced) setLiftingIndex(null);
  }, [reduced]);

  return (
    <div
      className="mx-auto max-w-3xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onTouchCancel={() => setPaused(false)}
    >
      <DepthScene>
        <div className={style.deck}>
          {items.map((item, i) => {
            const lifting = i === liftingIndex;
            const depth = order.indexOf(i);
            return (
              <div
                key={i}
                className={lifting ? style.lifting : style.layer}
                style={{
                  zIndex: items.length - depth,
                  '--stack-offset': `${depth * 5}px`,
                  '--stack-scale': 1 - depth * 0.018,
                } as CSSProperties}
                aria-hidden={i !== index}
                onAnimationEnd={event => {
                  if (lifting && event.target === event.currentTarget) setLiftingIndex(null);
                }}
              >
                <figure className={`${style.card} ${style.quote} text-center`}>
                  <Quote aria-hidden className="mx-auto mb-4 h-8 w-8 text-accent" />
                  <blockquote className="text-lg leading-relaxed text-primary md:text-xl">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-8">
                    <p className="font-bold text-primary">{item.name}</p>
                    <p className="mt-0.5 text-sm text-muted">
                      {item.role} · {item.industry}
                    </p>
                  </figcaption>
                </figure>
              </div>
            );
          })}
        </div>
      </DepthScene>

      <div className="mt-9 flex items-center justify-center gap-4">
        <button
          aria-label="Previous testimonial"
          onClick={() => select((index + items.length - 1) % items.length)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-hair text-muted transition-colors hover:border-accent hover:text-accent"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="flex gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to testimonial ${i + 1}`}
              aria-current={i === index ? true : undefined}
              onClick={() => select(i)}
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
          onClick={() => select((index + 1) % items.length)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-hair text-muted transition-colors hover:border-accent hover:text-accent"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

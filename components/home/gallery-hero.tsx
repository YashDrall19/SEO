'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useReducedMotion } from 'framer-motion';
import { servicePages } from '@/lib/services';
import { siteConfig } from '@/lib/site';
import { FeatureArt } from './feature-art';
import styles from './gallery-hero.module.css';

const count = servicePages.length;
const middle = Math.floor(count / 2);

export function HomeHero() {
  const [current, setCurrent] = useState(middle);
  const [interacting, setInteracting] = useState(false);
  const [visible, setVisible] = useState(false);
  const section = useRef<HTMLElement>(null);
  const cards = useRef<(HTMLAnchorElement | null)[]>([]);
  const touch = useRef<[number, number] | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (section.current) observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || interacting || !visible) return;
    const timer = window.setTimeout(() => setCurrent((current + 1) % count), 5000);
    return () => window.clearTimeout(timer);
  }, [current, interacting, reduced, visible]);

  function move(direction: number) {
    setCurrent(index => (index + direction + count) % count);
  }

  return (
    <section ref={section} className={styles.hero} data-visible={visible} aria-labelledby="hero-title">
      <div className={styles.intro}>
        <p className={styles.eyebrow}>Research. Create. Optimize. Publish. Track. Grow.</p>
        <h1 id="hero-title">Your Complete <em>SEO Growth Platform.</em></h1>
        <p className={styles.description}>{siteConfig.description}</p>
        <div className={styles.actions}>
          <Link href="/contact">Get Your Free SEO Audit <ArrowRight size={17} /></Link>
          <Link href="/solutions">Explore Our Solutions</Link>
        </div>
      </div>
      <div className={styles.gallery} role="region" aria-label="RankPilot features" aria-roledescription="carousel"
        onMouseEnter={() => setInteracting(true)}
        onMouseLeave={event => {
          if (!event.currentTarget.contains(document.activeElement)) setInteracting(false);
        }}
        onFocus={() => setInteracting(true)}
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false);
        }}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            const next = (current + (event.key === 'ArrowRight' ? 1 : -1) + count) % count;
            setCurrent(next);
            if (event.target instanceof HTMLAnchorElement) cards.current[next]?.focus({ preventScroll: true });
          }
        }}>
        <div className={styles.deck}
          onTouchStart={event => {
            const point = event.touches[0];
            touch.current = [point.clientX, point.clientY];
            setInteracting(true);
          }}
          onTouchCancel={() => { touch.current = null; setInteracting(false); }}
          onTouchEnd={event => {
            if (!touch.current) return;
            const point = event.changedTouches[0];
            const dx = point.clientX - touch.current[0];
            const dy = point.clientY - touch.current[1];
            if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
            touch.current = null;
            setInteracting(false);
          }}>
          {servicePages.map(({ name, description, slug }, index) => {
            const slot = (index - current + middle + count) % count - middle;
            return (
              <Link key={slug} className={styles.card} data-slot={slot} href={`/solutions/${slug}`}
                ref={element => { cards.current[index] = element; }}
                tabIndex={slot === 0 ? 0 : -1}
                onClick={event => {
                  if (slot !== 0) {
                    event.preventDefault();
                    setCurrent(index);
                  }
                }}>
                <FeatureArt slug={slug} />
                <div className={styles.caption}>
                  <h2>{name} <ArrowUpRight aria-hidden size={18} /></h2>
                  <p>{description}</p>
                </div>
              </Link>
            );
          })}
        </div>
        <div className={styles.controls}>
          <button aria-label="Previous feature" onClick={() => move(-1)}><ArrowLeft size={18} /></button>
          {servicePages.map(({ slug, name }, index) => (
            <button key={slug} className={styles.dot} aria-label={name} aria-current={current === index ? 'true' : undefined}
              onClick={() => setCurrent(index)} />
          ))}
          <button aria-label="Next feature" onClick={() => move(1)}><ArrowRight size={18} /></button>
        </div>
      </div>
    </section>
  );
}

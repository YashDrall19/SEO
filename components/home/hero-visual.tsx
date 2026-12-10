'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Gauge, PenLine, Search, Wrench } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import s from './hero-visual.module.css';

const services = [
  { name: 'SEO Optimization', slug: 'seo-optimization', icon: Search, copy: 'Improve search visibility and attract relevant organic traffic.' },
  { name: 'Website Performance', slug: 'website-performance-optimization', icon: Gauge, copy: 'Build faster, smoother experiences that keep visitors engaged.' },
  { name: 'Technical SEO', slug: 'technical-seo', icon: Wrench, copy: 'Resolve crawlability, indexing and technical performance issues.' },
  { name: 'Blog & Content Optimization', slug: 'blog-and-content-optimization', icon: PenLine, copy: 'Turn useful content into measurable organic growth.' },
];

const connectors = [
  'M180 100 Q330 100 500 245',
  'M180 390 Q330 390 500 245',
  'M820 100 Q670 100 500 245',
  'M820 390 Q670 390 500 245',
];

export function HeroVisual() {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const phone = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const current = selected ?? active;
  useEffect(() => {
    if (reduced || selected !== null) return;
    const timer = window.setInterval(() => setActive(i => (i + 1) % services.length), 2400);
    return () => window.clearInterval(timer);
  }, [reduced, selected]);

  function side(start: number) {
    return <div className={s.side}>{services.slice(start, start + 2).map((item, offset) => (
      <Link className={s.service} key={item.slug} href={`/solutions/${item.slug}`}
        onPointerEnter={() => setSelected(start + offset)} onPointerLeave={() => setSelected(null)}
        onFocus={() => setSelected(start + offset)} onBlur={() => setSelected(null)}>
        <span className={s.symbol}><item.icon aria-hidden /></span>
        <h3>{item.name}</h3><p>{item.copy}</p>
      </Link>
    ))}</div>;
  }
  return (
    <div>
      <div className={s.stage}
        onPointerMove={event => {
          if (reduced || event.pointerType !== 'mouse') return;
          const box = event.currentTarget.getBoundingClientRect();
          phone.current?.style.setProperty('--ry', `${((event.clientX - box.left) / box.width - .5) * 24}deg`);
          phone.current?.style.setProperty('--rx', `${(.5 - (event.clientY - box.top) / box.height) * 20}deg`);
        }}
        onPointerLeave={() => {
          phone.current?.style.removeProperty('--rx');
          phone.current?.style.removeProperty('--ry');
        }}>
        <svg className={s.connections} aria-hidden viewBox="0 0 1000 490" preserveAspectRatio="none">
          {connectors.map((d, index) => (
            <g key={d} data-lit={selected === index}>
              <path className={s.hitArea} d={d} />
              <path className={s.dashes} d={d} />
            </g>
          ))}
        </svg>
        {Array.from({length: 16}, (_, i) => <i aria-hidden key={i} className={s.particle} style={{
          left: `${25 + i * 17 % 50}%`, top: `${12 + i * 31 % 76}%`, animationDelay: `${-i * .41}s`,
        }} />)}
        {side(0)}
        <div className={s.center} aria-hidden="true">
          <div className={s.orbit} />
          <div className={s.float}><div ref={phone} className={s.phone}><div className={s.screen}>
            <div className={s.notch} />
            <div className={s['phone-top']}><span>✦</span> ORGANIC TRAFFIC</div>
            <div className={s['phone-copy']}><strong>48,290</strong><em>+18.4%</em></div>
            <div className={s.sculpture}>
              <div className={s.halo} /><div className={s.bars}><i/><i/><i/><i/></div>
              <svg className={s.arrow} viewBox="0 0 180 120"><path d="M12 104 Q65 95 100 56 L155 12 M124 12H155V43" fill="none" stroke="#ffb875" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <div className={s['phone-bottom']}>{services[current].name}
              <div className={s.dots}>{services.map((item,i) => <i key={item.slug} className={i === current ? s.active : undefined} />)}</div>
            </div>
            <div className={s.homebar} />
          </div></div></div>
        </div>
        {side(2)}
      </div>
    </div>
  );
}

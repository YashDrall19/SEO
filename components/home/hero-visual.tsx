'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useReducedMotion } from 'framer-motion';
import { useTheme } from 'next-themes';
import type { COBEOptions } from 'cobe';
import { servicePages } from '@/lib/services';
import styles from './hero-visual.module.css';

type Palette = Pick<COBEOptions, 'dark' | 'diffuse' | 'mapBrightness' | 'mapBaseBrightness' | 'baseColor' | 'markerColor' | 'glowColor'>;

const palettes: Record<'light' | 'dark', Palette> = {
  light: {
    dark: 0, diffuse: .48, mapBrightness: 1.65, mapBaseBrightness: .045,
    baseColor: [.91, .88, .84], markerColor: [.98, .45, .09], glowColor: [.5, .42, .36],
  },
  dark: {
    dark: 1, diffuse: 1.9, mapBrightness: 5.2, mapBaseBrightness: .08,
    baseColor: [1, .57, .25], markerColor: [1, .91, .63], glowColor: [.9, .36, .09],
  },
};

function Globe({ active }: { active: number | null }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const reduced = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const palette = useRef(palettes.dark);

  useEffect(() => {
    palette.current = resolvedTheme === 'light' ? palettes.light : palettes.dark;
  }, [resolvedTheme]);

  useEffect(() => {
    const element = canvas.current;
    if (!element || !(element.getContext('webgl2') || element.getContext('webgl'))) return;
    let disposed = false;
    let globe: ReturnType<typeof import('cobe').default> | undefined;
    let angle = 3.9;
    let tilt = 0;
    let turn = 0;
    let last = performance.now();
    const ratio = Math.min(window.devicePixelRatio, 2);
    let size = element.clientWidth * ratio;
    const resize = new ResizeObserver(() => {
      size = element.clientWidth * ratio;
      globe?.resize();
    });
    const visibility = new IntersectionObserver(([entry]) => {
      globe?.toggle(entry.isIntersecting);
    });
    resize.observe(element);

    import('cobe').then(({ default: createGlobe }) => {
      if (disposed) return;
      globe = createGlobe(element, {
        devicePixelRatio: ratio, width: size, height: size,
        phi: angle, theta: .23, mapSamples: 22000,
        ...palette.current,
        markers: [
          { location: [37.77, -122.42], size: .05 },
          { location: [51.51, -.13], size: .05 },
          { location: [19.08, 72.88], size: .055 },
          { location: [1.35, 103.82], size: .045 },
          { location: [-23.55, -46.63], size: .05 },
        ],
        onRender(state) {
          Object.assign(state, palette.current);
          const now = performance.now();
          if (!reduced) {
            angle += Math.min(now - last, 50) * .00019;
            turn += (pointer.current.x - turn) * .06;
            tilt += (pointer.current.y - tilt) * .06;
          }
          last = now;
          state.phi = angle + turn;
          state.theta = .23 + tilt;
          state.width = size;
          state.height = size;
        },
      });
      visibility.observe(element);
    });

    return () => {
      disposed = true;
      visibility.disconnect();
      resize.disconnect();
      globe?.destroy();
    };
  }, [reduced]);

  return (
    <div className={styles.space} aria-hidden="true"
      onPointerMove={event => {
        if (event.pointerType !== 'mouse' || reduced) return;
        const rect = event.currentTarget.getBoundingClientRect();
        pointer.current = {
          x: (event.clientX - rect.left) / rect.width - .5,
          y: ((event.clientY - rect.top) / rect.height - .5) * .5,
        };
      }}
      onPointerLeave={() => { pointer.current = { x: 0, y: 0 }; }}
    >
      <div className={styles.planet}>
        <canvas ref={canvas} />
      </div>
      <div className={styles.orbit}><i /></div>
      <div className={styles.orbit}><i /></div>
      {servicePages.map(({ slug, icon: Icon }, index) => (
        <span key={slug} className={styles.node} data-active={active === index}>
          <Icon strokeWidth={1.7} />
        </span>
      ))}
    </div>
  );
}

export function HeroVisual({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <>
      <div className={styles.intro}>
        <div className={styles.copy}>{children}</div>
        <Globe active={active} />
      </div>
      <nav className={styles.features} aria-label="RankPilot features">
        {servicePages.map(({ slug, icon: Icon, name, description }, index) => (
          <Link key={slug} href={`/solutions/${slug}`} className={styles.feature}
            onPointerEnter={() => setActive(index)} onPointerLeave={() => setActive(null)}
            onFocus={() => setActive(index)} onBlur={() => setActive(null)}>
            <Icon aria-hidden size={24} strokeWidth={1.7} />
            <strong>{name}</strong>
            <span>{description}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}

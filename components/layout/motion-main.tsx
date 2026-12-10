'use client';

import type { ReactNode, PointerEvent } from 'react';

function lightCard(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse' || !(event.target instanceof Element)) return;
  const card = event.target.closest<HTMLElement>('.motion-card');
  if (!card || !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
  const bounds = card.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  card.style.setProperty('--light-x', `${x * 100}%`);
  card.style.setProperty('--light-y', `${y * 100}%`);
  card.style.setProperty('--pitch', `${(0.5 - y) * 6}deg`);
  card.style.setProperty('--yaw', `${(x - 0.5) * 8}deg`);
}

export function MotionMain({ children }: { children: ReactNode }) {
  return <main onPointerMove={lightCard}>{children}</main>;
}

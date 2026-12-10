'use client';

import type { ReactNode } from 'react';
import style from './benefit-cards.module.css';

export function DepthScene({ children }: { children: ReactNode }) {
  return (
    <div className={style.scene}
    onPointerMove={event => {
      if (event.pointerType !== 'mouse') return;
      const scene = event.currentTarget;
      const rect = scene.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      scene.style.setProperty('--pitch', `${(0.5 - y) * 9}deg`);
      scene.style.setProperty('--yaw', `${(x - 0.5) * 12}deg`);
      scene.style.setProperty('--light-x', `${x * 100}%`);
      scene.style.setProperty('--light-y', `${y * 100}%`);
    }}>
      {children}
    </div>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { API_BASE_URL } from '@/lib/api';

function getOrCreateId(storage: Storage, key: string): string {
  const existing = storage.getItem(key);
  if (existing) return existing;
  const created =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  storage.setItem(key, created);
  return created;
}

export function VisitorTracker() {
  const pathname = usePathname();
  const lastBeatAtRef = useRef<number>(Date.now());
  const sessionKeyRef = useRef<string>('');
  const pathRef = useRef<string>(pathname || '/');

  useEffect(() => {
    pathRef.current = pathname || '/';
  }, [pathname]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (/^\/(admin|dashboard|login|verify-email|reset-password)(\/|$)/.test(pathname || '')) {
      sessionKeyRef.current = '';
      return;
    }
    lastBeatAtRef.current = Date.now();
    const visitorId = getOrCreateId(window.localStorage, 'rankpilot_visitor_id');
    const sessionKey = getOrCreateId(window.sessionStorage, 'rankpilot_session_key');
    sessionKeyRef.current = sessionKey;

    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    fetch(`${API_BASE_URL}/analytics/public/telemetry/visit/`, {
      method: 'POST',
      credentials: 'omit',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        visitor_id: visitorId,
        session_key: sessionKey,
        path: pathname || '/',
        title: document.title || '',
        referrer: document.referrer ? new URL(document.referrer).origin : '',
        timezone_name: tz,
      }),
      keepalive: true,
    }).catch(() => {});
  }, [pathname]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const flushElapsed = () => {
      const sessionKey = sessionKeyRef.current;
      if (!sessionKey) return;
      const now = Date.now();
      const elapsedSeconds = Math.floor((now - lastBeatAtRef.current) / 1000);
      if (elapsedSeconds < 1) return;
      lastBeatAtRef.current = now;

      const payload = JSON.stringify({
        session_key: sessionKey,
        path: pathRef.current,
        elapsed_seconds: Math.min(elapsedSeconds, 3600),
      });

      fetch(`${API_BASE_URL}/analytics/public/telemetry/heartbeat/`, {
        method: 'POST',
        credentials: 'omit',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    };

    const interval = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        flushElapsed();
      } else {
        lastBeatAtRef.current = Date.now();
      }
    }, 15000);

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        flushElapsed();
      } else {
        lastBeatAtRef.current = Date.now();
      }
    };

    const onBeforeUnload = () => flushElapsed();

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('beforeunload', onBeforeUnload);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('beforeunload', onBeforeUnload);
    };
  }, []);

  return null;
}

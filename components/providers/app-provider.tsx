'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { Provider } from 'react-redux';
import { Toaster } from 'sonner';
import { store } from '@/store';
import { resetClientSession } from '@/lib/api';
import { hydrateAuth, sessionEnded } from '@/store/slices/authSlice';
import { VisitorTracker } from './visitor-tracker';

function AuthHydrator() {
  const needsAuth = /^\/(admin|dashboard|login)(\/|$)/.test(usePathname());
  const started = useRef(false);
  useEffect(() => {
    // Remove credentials from earlier browser builds without reading their values.
    try { localStorage.removeItem('rankpilot_auth_tokens'); } catch {}
    const endSession = () => {
      resetClientSession();
      store.dispatch(sessionEnded());
    };
    window.addEventListener('rankpilot:session-ended', endSession);
    const channel = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel('rankpilot:auth');
    if (channel) channel.onmessage = () => {
      endSession();
      if (needsAuth) window.location.reload();
    };
    if (needsAuth && !started.current) store.dispatch(hydrateAuth());
    started.current = needsAuth;
    return () => {
      channel?.close();
      window.removeEventListener('rankpilot:session-ended', endSession);
    };
  }, [needsAuth]);
  return null;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <AuthHydrator />
      <VisitorTracker />
      {children}
      <Toaster richColors position="top-right" />
    </Provider>
  );
}

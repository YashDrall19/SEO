'use client';

import { usePathname } from 'next/navigation';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { MotionMain } from '@/components/layout/motion-main';

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '';
  const isAppShell =
    pathname.startsWith('/admin') ||
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/login');

  if (isAppShell) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      <MotionMain>{children}</MotionMain>
      <Footer />
    </>
  );
}

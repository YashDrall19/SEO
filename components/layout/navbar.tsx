'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, TrendingUp } from 'lucide-react';
import { navLinks } from '@/lib/site';
import { ThemeToggle } from '@/components/theme-toggle';
import { CTAButton } from '@/components/ui/cta-button';

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-[color:var(--background-secondary)]/90 backdrop-blur-md border-b border-hair'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-[72px] md:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Northpeak Growth home">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-white">
            <TrendingUp className="h-5 w-5" />
          </span>
          <span className="text-[17px] font-extrabold tracking-tight text-primary">
            Northpeak<span className="text-accent">.</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href} className="relative">
              <Link
                href={link.href}
                className={`text-sm font-medium transition-colors duration-300 ${
                  isActive(link.href) ? 'text-primary' : 'text-muted hover:text-primary'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px bg-accent transition-all duration-300 ${
                    isActive(link.href) ? 'w-full' : 'w-0'
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <CTAButton href="/contact">Get Free SEO Audit</CTAButton>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle />
          <button
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hair text-primary"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-hair bg-[color:var(--background-secondary)] lg:hidden"
          >
            <ul className="space-y-1 px-5 py-4">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    href={link.href}
                    className={`block rounded-md px-3 py-2.5 text-base font-medium transition-colors ${
                      isActive(link.href)
                        ? 'bg-accent/10 text-accent'
                        : 'text-muted hover:text-primary'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
              <li className="pt-3">
                <CTAButton href="/contact" size="lg" className="w-full">
                  Get Free SEO Audit
                </CTAButton>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

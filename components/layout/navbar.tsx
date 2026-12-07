'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Circle } from 'lucide-react';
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
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 md:pt-4">
      <nav
        className={`mx-auto max-w-[1380px] rounded-[2rem] border px-3 transition-colors duration-300 sm:px-5 md:rounded-full md:px-6 ${
          scrolled || open
            ? 'border-hair bg-base-2/95 shadow-lg shadow-black/10 backdrop-blur-md'
            : 'border-hair bg-base/80 backdrop-blur-sm'
        }`}
      >
        <div className="flex h-14 items-center justify-between gap-3 md:h-[84px]">
          <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Optivance home">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-[#E0E7FF] shadow-[0_6px_20px_-8px_var(--accent)] md:h-11 md:w-11">
              <Circle className="h-5 w-5 fill-current md:h-6 md:w-6" />
            </span>
            <span className="font-display text-[19px] font-semibold tracking-tight text-primary sm:text-[21px]">
              Optivance
            </span>
          </Link>

          <ul className="hidden items-center gap-7 lg:flex xl:gap-10">
            {navLinks.map((link) => (
              <li key={link.href} className="relative">
                <Link
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isActive(link.href) ? 'text-primary' : 'text-muted hover:text-primary'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-2 left-0 h-px bg-accent transition-all duration-200 ${
                      isActive(link.href) ? 'w-full' : 'w-0'
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle />
            <CTAButton href="/contact" withArrow={false} className="rounded-full px-6">
              Connect with us
            </CTAButton>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hair text-primary transition-colors hover:border-accent hover:text-accent"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden lg:hidden"
            >
              <ul className="space-y-1 border-t border-hair px-1 pb-3 pt-3">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * index }}
                  >
                    <Link
                      href={link.href}
                      className={`block rounded-xl px-3 py-2.5 text-base font-medium transition-colors ${
                        isActive(link.href)
                          ? 'bg-accent/10 text-accent'
                          : 'text-muted hover:bg-accent/10 hover:text-primary'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
                <li className="pt-2">
                  <CTAButton href="/contact" size="lg" withArrow={false} className="w-full rounded-full">
                    Connect with us
                  </CTAButton>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}

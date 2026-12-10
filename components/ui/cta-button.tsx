'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface CTAButtonProps {
  href: string;
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
  withArrow?: boolean;
}

export function CTAButton({
  href,
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  withArrow = true,
}: CTAButtonProps) {
  const base =
    'motion-cta group inline-flex items-center justify-center gap-2 font-semibold transition-all duration-300 rounded-md whitespace-nowrap';
  const sizes = size === 'lg' ? 'px-7 py-3.5 text-base' : 'px-5 py-2.5 text-sm';
  const variants = {
    primary:
      'bg-accent text-[#F8FAFC] hover:opacity-90 hover:-translate-y-0.5 shadow-[0_8px_24px_-8px_var(--accent)]',
    outline:
      'border border-hair text-primary hover:border-accent hover:text-accent bg-transparent hover:-translate-y-0.5',
    ghost: 'text-primary hover:text-accent',
  };

  return (
    <Link href={href} className={`${base} ${sizes} ${variants[variant]} ${className}`}>
      {children}
      {withArrow && (
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </Link>
  );
}

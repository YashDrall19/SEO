'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { AuditForm } from '@/components/audit-form';

export function AuditModal() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), 5000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!submitted) return;
    const closeTimer = window.setTimeout(() => {
      setOpen(false);
      setSubmitted(false);
    }, 2600);
    return () => window.clearTimeout(closeTimer);
  }, [submitted]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/70 px-4 py-10 sm:py-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="audit-modal-title"
            initial={{ opacity: 0, y: -90 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -90 }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            className="relative w-full max-w-lg rounded-2xl border border-hair bg-card p-6 shadow-2xl md:p-8"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close SEO audit form"
              className="absolute right-4 top-4 rounded-full border border-hair p-2 text-muted transition-colors hover:text-primary"
            >
              <X className="h-4 w-4" />
            </button>
            {!submitted && (
              <>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">Free SEO audit</p>
                <h2 id="audit-modal-title" className="mt-2 pr-10 text-2xl font-bold text-primary">
                  Tell us about your business
                </h2>
                <p className="mt-2 text-sm text-muted">Complete the two short steps to request your audit.</p>
              </>
            )}
            <div className={submitted ? 'mt-2' : 'mt-6'}>
              <AuditForm onSubmitted={() => setSubmitted(true)} />
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

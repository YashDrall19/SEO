'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface AuditCTAProps {
  compact?: boolean;
  className?: string;
}

const goals = ['Grow organic traffic', 'Improve website speed', 'Rank for better keywords', 'Optimize my blog content', 'Fix technical SEO issues'];

export function AuditCTA({ compact = false, className = '' }: AuditCTAProps) {
  const [url, setUrl] = useState('');
  const [email, setEmail] = useState('');
  const [goal, setGoal] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle');
  const [error, setError] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!url.trim()) return setError('Please enter your website URL.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError('Please enter a valid business email.');
    setStatus('loading');
    // Submission placeholder — connect to a backend or audit service here.
    setTimeout(() => setStatus('done'), 1200);
  };

  if (status === 'done') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className={`surface flex flex-col items-center gap-3 rounded-xl px-6 py-10 text-center ${className}`}
      >
        <CheckCircle2 className="h-10 w-10 text-accent" />
        <h3 className="text-xl font-bold text-primary">Request received</h3>
        <p className="max-w-md text-sm text-muted">
          Thank you — this is a demonstration form, so no automated scan has been run. In the live
          version, your audit report would arrive at your inbox within one business day.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className={`motion-form surface rounded-xl p-6 md:p-8 ${className}`}
      noValidate
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
          <ShieldCheck className="h-5 w-5" />
        </span>
        <div>
          <h3 className="font-bold text-primary">Get Your Free SEO Audit</h3>
          <p className="text-sm text-muted">
            {compact ? 'A quick look at your biggest opportunities.' : 'See exactly what is holding your website back.'}
          </p>
        </div>
      </div>

      <div className={`grid gap-3 ${compact ? '' : 'md:grid-cols-3'}`}>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="yourwebsite.com"
          aria-label="Website URL"
          className="h-11 rounded-md border border-hair bg-base px-4 text-sm text-primary placeholder:text-muted/70 outline-none transition-colors focus:border-accent"
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Business email"
          aria-label="Business email"
          className="h-11 rounded-md border border-hair bg-base px-4 text-sm text-primary placeholder:text-muted/70 outline-none transition-colors focus:border-accent"
        />
        <select
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          aria-label="Primary goal"
          className="h-11 rounded-md border border-hair bg-base px-4 text-sm text-primary outline-none transition-colors focus:border-accent"
        >
          <option value="" disabled>Primary goal</option>
          {goals.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>

      {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-accent px-6 text-sm font-semibold text-[#F8FAFC] transition-all duration-300 hover:opacity-90 disabled:opacity-60 sm:w-auto"
      >
        {status === 'loading' && <Loader2 className="h-4 w-4 animate-spin" />}
        {status === 'loading' ? 'Analyzing…' : 'Analyze My Website'}
      </button>
      <p className="mt-3 text-xs text-muted">
        Demonstration form — no automated scan is performed and no data is sent.
      </p>
    </form>
  );
}

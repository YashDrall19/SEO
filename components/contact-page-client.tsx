'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, Mail, ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/motion-primitives';
import { siteConfig } from '@/lib/site';
import { rankPilotPlans } from '@/lib/pricing';
import { servicePages } from '@/lib/services';

const serviceOptions = [
  'Free SEO Audit',
  'Free Trial',
  ...servicePages.map(item => item.name.replace(/\.$/, '')),
  'Plans and support',
  'Something else',
];

interface FormState {
  name: string;
  email: string;
  company: string;
  website: string;
  phone: string;
  service: string;
  plan: string;
  message: string;
}

const initialForm: FormState = {
  name: '', email: '', company: '', website: '', phone: '', service: '', plan: '', message: '',
};

const inputClass =
  'h-11 w-full rounded-md border border-hair bg-base px-4 text-sm text-primary placeholder:text-muted/70 outline-none transition-colors focus:border-accent';

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});


  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid business email.';
    if (!form.company.trim()) next.company = 'Please enter your company or website name.';
    if (!form.service) next.service = 'Please choose a topic.';
    if (!form.message.trim()) next.message = 'Please tell us a little about your project.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const subject = encodeURIComponent(`RankPilot — ${form.service}`);
    const body = [
      form.message,
      '',
      form.name,
      form.company,
      form.email,
      form.website,
      form.phone,
      form.plan && `Plan: ${form.plan}`,
    ].join('\n');
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
  };

  const field = (key: keyof FormState, label: string, required: boolean, node: React.ReactNode) => (
    <div>
      <label htmlFor={`contact-${key}`} className="mb-1.5 block text-sm font-medium text-primary">
        {label} {required && <span className="text-accent" aria-hidden>*</span>}
      </label>
      {node}
      <AnimatePresence>
        {errors[key] && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
          >
            <AlertCircle className="h-3.5 w-3.5" /> {errors[key]}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="motion-form rounded-2xl border border-hair bg-card p-6 md:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        {field('name', 'Full Name', true,
          <input id="contact-name" type="text" value={form.name} onChange={set('name')} placeholder="Jane Smith" className={inputClass} />
        )}
        {field('email', 'Business Email', true,
          <input id="contact-email" type="email" value={form.email} onChange={set('email')} placeholder="jane@company.com" className={inputClass} />
        )}
        {field('company', 'Company / Website Name', true,
          <input id="contact-company" type="text" value={form.company} onChange={set('company')} placeholder="Acme Inc." className={inputClass} />
        )}
        {field('website', 'Website URL', false,
          <input id="contact-website" type="text" value={form.website} onChange={set('website')} placeholder="https://acme.com" className={inputClass} />
        )}
        {field('phone', 'Phone Number', false,
          <input id="contact-phone" type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" className={inputClass} />
        )}
        {field('service', 'Topic', true,
          <select id="contact-service" value={form.service} onChange={set('service')} className={`${inputClass} ${form.service ? '' : 'text-muted/70'}`}>
            <option value="" disabled>Choose a topic</option>
            {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        )}
        {field('plan', 'Plan (optional)', false,
          <select id="contact-plan" value={form.plan} onChange={set('plan')} className={`${inputClass} ${form.plan ? '' : 'text-muted/70'}`}>
            <option value="" disabled>Choose a plan</option>
            {rankPilotPlans.map(({ name }) => <option key={name} value={name}>{name}</option>)}
          </select>
        )}
      </div>
      <div className="mt-5">
        {field('message', 'Message', true,
          <textarea id="contact-message" value={form.message} onChange={set('message')} rows={5} placeholder="Tell us about your website and your goals…" className={`${inputClass} h-auto py-3`} />
        )}
      </div>

      <button type="submit" className="mt-6 inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-semibold text-[#20140d]">
        Open email draft <ArrowRight className="h-4 w-4" />
      </button>
      <p className="mt-3 text-sm text-muted">Review and send your message in your email app.</p>
    </form>
  );
}

export function ContactPageClient() {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-24 md:px-8 lg:grid-cols-[1fr_2fr]">
      <Reveal>
        <Mail aria-hidden className="motion-medallion mb-4 text-accent" />
        <h2 className="text-2xl font-bold">Email RankPilot</h2>
        <a className="mt-3 inline-block font-semibold text-[var(--accent-ink)]" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        <p className="mt-5 leading-relaxed text-muted">For a free SEO audit, include your website URL and the pages you want to improve.</p>
      </Reveal>
      <Reveal delay={0.12}><ContactForm /></Reveal>
    </div>
  );
}

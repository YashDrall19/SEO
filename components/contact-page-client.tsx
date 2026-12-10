'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, CheckCircle2, AlertCircle, Mail, Phone, MapPin, Clock, ArrowRight } from 'lucide-react';
import { AuditCTA } from '@/components/audit-cta';
import { Reveal } from '@/components/motion-primitives';
import { siteConfig } from '@/lib/site';

const serviceOptions = [
  'SEO Optimization',
  'Website Optimization',
  'Blog & Content Optimization',
  'Technical SEO',
  'Full Optimization Program',
  'Something Else',
];

const budgetOptions = ['< $500 / month', '$500 – $1,000 / month', '$1,000 – $2,000 / month', '$2,000+ / month', 'Not sure yet'];

interface FormState {
  name: string;
  email: string;
  company: string;
  website: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
}

const initialForm: FormState = {
  name: '', email: '', company: '', website: '', phone: '', service: '', budget: '', message: '',
};

const inputClass =
  'h-11 w-full rounded-md border border-hair bg-base px-4 text-sm text-primary placeholder:text-muted/70 outline-none transition-colors focus:border-accent';

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid business email.';
    if (!form.company.trim()) next.company = 'Please enter your company or website name.';
    if (!form.service) next.service = 'Please select the service you need.';
    if (!form.message.trim()) next.message = 'Please tell us a little about your project.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('loading');
    // Submission placeholder — connect to a backend or form service here.
    setTimeout(() => {
      setStatus('done');
      setForm(initialForm);
    }, 1200);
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

  if (status === 'done') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="surface flex h-full flex-col items-center justify-center gap-4 rounded-2xl border border-hair bg-card p-10 text-center"
      >
        <CheckCircle2 className="h-12 w-12 text-accent" />
        <h2 className="text-2xl font-extrabold text-primary">Message received</h2>
        <p className="max-w-md text-sm leading-relaxed text-muted">
          Thank you for reaching out. This is a demonstration form — no message has been sent to a
          backend yet. In the live version, we would reply within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-2 text-sm font-semibold text-accent underline-offset-4 hover:underline"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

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
          <input id="contact-phone" type="tel" value={form.phone} onChange={set('phone')} placeholder="+1 (555) 000-0000" className={inputClass} />
        )}
        {field('service', 'Service Required', true,
          <select id="contact-service" value={form.service} onChange={set('service')} className={`${inputClass} ${form.service ? '' : 'text-muted/70'}`}>
            <option value="" disabled>Select a service</option>
            {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        )}
        {field('budget', 'Monthly Budget (optional)', false,
          <select id="contact-budget" value={form.budget} onChange={set('budget')} className={`${inputClass} ${form.budget ? '' : 'text-muted/70'}`}>
            <option value="" disabled>Select a range</option>
            {budgetOptions.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        )}
      </div>
      <div className="mt-5">
        {field('message', 'Message', true,
          <textarea id="contact-message" value={form.message} onChange={set('message')} rows={5} placeholder="Tell us about your website and your goals…" className={`${inputClass} h-auto py-3`} />
        )}
      </div>

      <AnimatePresence>
        {status === 'error' && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4 flex items-center gap-2 text-sm text-red-400">
            <AlertCircle className="h-4 w-4" /> Something went wrong. Please try again.
          </motion.p>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-accent px-8 text-sm font-semibold text-[#F8FAFC] transition-all duration-300 hover:opacity-90 disabled:opacity-60 sm:w-auto"
      >
        {status === 'loading' && <Loader2 className="h-4 w-4 animate-spin" />}
        {status === 'loading' ? 'Sending…' : 'Send Message'}
        {status !== 'loading' && <ArrowRight className="h-4 w-4" />}
      </button>
      <p className="mt-3 text-xs text-muted">
        Demonstration form — submissions are not sent to a backend yet.
      </p>
    </form>
  );
}

export function ContactPageClient() {
  const contactItems = [
    { icon: Mail, label: 'Email', value: siteConfig.email },
    { icon: Phone, label: 'Phone', value: siteConfig.phone },
    { icon: MapPin, label: 'Location', value: siteConfig.location },
    { icon: Clock, label: 'Business Hours', value: siteConfig.hours },
  ];

  return (
    <div className="mx-auto grid max-w-7xl gap-14 px-5 pb-24 md:px-8 lg:grid-cols-[1fr_1.2fr]">
      <Reveal className="lg:sticky lg:top-24 lg:self-start">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">Contact</p>
          <h2 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-primary md:text-4xl">
            Tell us where your website is <em className="font-display italic text-accent">today.</em>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted">
            Whether you have a specific problem or just a feeling that your website should be doing
            more, we would love to hear about it. Every conversation starts with understanding —
            never a sales script.
          </p>

          <dl className="mt-10 space-y-5">
            {contactItems.map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <span className="motion-medallion flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/12 text-accent">
                  <item.icon className="h-5 w-5" />
                </span>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.14em] text-muted">{item.label}</dt>
                  <dd className="text-sm font-medium text-primary">{item.value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-10 border-t border-hair pt-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Follow Us</p>
            <div className="mt-3 flex gap-5">
              {siteConfig.socials.map((s) => (
                <a key={s.label} href={s.href} className="text-sm font-semibold text-accent underline-offset-4 hover:underline">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.12}>
        <div className="space-y-8">
          <ContactForm />
          <div className="rounded-2xl border border-hair bg-card p-8">
            <h3 className="text-xl font-bold text-primary">
              Prefer to start with <em className="font-display italic text-accent">a free audit?</em>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Enter your website below and we will map your biggest SEO and performance opportunities.
            </p>
            <div className="mt-6">
              <AuditCTA compact />
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

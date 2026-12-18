'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { industryOptions, subIndustries } from '@/lib/industries';
import { CountryCodeSelect } from '@/components/country-code-select';

type AuditFormData = {
  name: string;
  mobile: string;
  countryName: string;
  countryCode: string;
  email: string;
  website: string;
  designation: string;
  industry: string;
  subIndustry: string;
  subIndustryOther: string;
};

type AuditFormProps = {
  onSubmitted?: () => void;
};

const initialData: AuditFormData = {
  name: '',
  mobile: '',
  countryName: 'India',
  countryCode: '+91',
  email: '',
  website: '',
  designation: '',
  industry: '',
  subIndustry: '',
  subIndustryOther: '',
};

const inputClass =
  'h-11 w-full rounded-md border border-hair bg-base px-4 text-sm text-primary placeholder:text-muted/70 outline-none transition-colors focus:border-accent';

export function AuditForm({ onSubmitted }: AuditFormProps) {
  const [form, setForm] = useState<AuditFormData>(initialData);
  const [step, setStep] = useState<1 | 2>(1);
  const [errors, setErrors] = useState<Partial<Record<keyof AuditFormData, string>>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const availableSubIndustries = useMemo(
    () => (
      form.industry
        ? [...(subIndustries[form.industry as keyof typeof subIndustries] ?? []), 'Other']
        : []
    ),
    [form.industry],
  );

  const set = (key: keyof AuditFormData) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const value = event.target.value;
      setForm((current) => {
        if (key === 'industry') {
          return { ...current, industry: value, subIndustry: '', subIndustryOther: '' };
        }
        return { ...current, [key]: value };
      });
      setErrors((current) => ({ ...current, [key]: undefined }));
      setSubmitError('');
    };

  const validateStageOne = () => {
    const next: Partial<Record<keyof AuditFormData, string>> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[\d\s()-]{7,20}$/.test(form.mobile.trim())) next.mobile = 'Please enter a valid mobile number.';
    if (!form.countryName || !form.countryCode) next.mobile = 'Please select a country code.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Please enter a valid email address.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const validateStageTwo = () => {
    const next: Partial<Record<keyof AuditFormData, string>> = {};
    try {
      const url = new URL(form.website);
      if (!['http:', 'https:'].includes(url.protocol)) throw new Error();
    } catch {
      next.website = 'Please enter a valid website URL.';
    }
    if (!industryOptions.includes(form.industry as (typeof industryOptions)[number])) {
      next.industry = 'Please choose an industry from the list.';
    }
    if (!form.subIndustry) next.subIndustry = 'Please choose a sub industry.';
    if (!availableSubIndustries.includes(form.subIndustry)) {
      next.subIndustry = 'Please choose a sub industry from the list.';
    }
    if (form.subIndustry === 'Other' && !form.subIndustryOther.trim()) next.subIndustryOther = 'Please enter your sub industry.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goToStageTwo = (event: React.FormEvent) => {
    event.preventDefault();
    if (validateStageOne()) setStep(2);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validateStageTwo()) return;

    setSubmitting(true);
    setSubmitError('');
    const subIndustry = form.subIndustry === 'Other' ? form.subIndustryOther.trim() : form.subIndustry;

    try {
      const response = await fetch('/api/seo-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          mobile: form.mobile.trim(),
          countryName: form.countryName,
          countryCode: form.countryCode,
          email: form.email.trim(),
          website: form.website.trim(),
          designation: form.designation.trim(),
          industry: form.industry,
          subIndustry,
        }),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(result?.error || 'We could not submit your audit request. Please try again.');
      }

      setSubmitted(true);
      onSubmitted?.();
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'We could not submit your audit request.');
    } finally {
      setSubmitting(false);
    }
  };

  const field = (key: keyof AuditFormData, label: string, required: boolean, node: React.ReactNode) => (
    <div>
      <label htmlFor={`audit-${key}`} className="mb-1.5 block text-sm font-medium text-primary">
        {label} {required && <span className="text-accent" aria-hidden>*</span>}
      </label>
      {node}
      <AnimatePresence>
        {errors[key] && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 flex items-center gap-1 text-xs text-red-400"
          >
            <AlertCircle className="h-3.5 w-3.5" /> {errors[key]}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );

  if (submitted) {
    return (
      <div className="py-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-accent" />
        <h3 className="mt-4 text-xl font-bold text-primary">Audit request received</h3>
        <p className="mt-2 text-sm text-muted">We’ll review your website and get back to you shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={step === 1 ? goToStageTwo : submit} noValidate>
      <AnimatePresence mode="wait" initial={false}>
        {step === 1 ? (
          <motion.div
            key="stage-one"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25 }}
            className="grid gap-5"
          >
            {field('name', 'Name', true,
              <input id="audit-name" type="text" value={form.name} onChange={set('name')} autoComplete="name" placeholder="Your name" className={inputClass} />,
            )}
            {field('mobile', 'Mobile number', true,
              <div className="flex items-start gap-2">
                <CountryCodeSelect
                  countryName={form.countryName}
                  dialCode={form.countryCode}
                  onChange={(countryName, countryCode) => {
                    setForm((current) => ({ ...current, countryName, countryCode }));
                    setErrors((current) => ({ ...current, mobile: undefined }));
                  }}
                />
                <input id="audit-mobile" type="tel" value={form.mobile} onChange={set('mobile')} autoComplete="tel" placeholder="98765 43210" className={inputClass} />
              </div>,
            )}
            {field('email', 'Email id', true,
              <input id="audit-email" type="email" value={form.email} onChange={set('email')} autoComplete="email" placeholder="you@company.com" className={inputClass} />,
            )}
            <button type="submit" className="mt-1 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-accent px-6 font-semibold text-[#20140d]">
              Continue <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="stage-two"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.25 }}
            className="grid gap-5"
          >
            {field('website', 'Website URL', true,
              <input id="audit-website" type="url" value={form.website} onChange={set('website')} autoComplete="url" placeholder="https://example.com" className={inputClass} />,
            )}
            {field('designation', 'Designation', false,
              <input id="audit-designation" type="text" value={form.designation} onChange={set('designation')} placeholder="e.g. Marketing Manager" className={inputClass} />,
            )}
            {field('industry', 'Industry', true,
              <input
                id="audit-industry"
                type="text"
                list="audit-industry-options"
                value={form.industry}
                onChange={set('industry')}
                autoComplete="off"
                placeholder="Search or select industry"
                className={inputClass}
              />,
            )}
            <datalist id="audit-industry-options">
              {industryOptions.map((industry) => <option key={industry} value={industry} />)}
            </datalist>
            {field('subIndustry', 'Sub industry', true,
              <input
                id="audit-subIndustry"
                type="text"
                list="audit-sub-industry-options"
                value={form.subIndustry}
                onChange={set('subIndustry')}
                disabled={!form.industry}
                autoComplete="off"
                placeholder={form.industry ? 'Search or select sub industry' : 'Choose an industry first'}
                className={`${inputClass} disabled:cursor-not-allowed disabled:opacity-60`}
              />,
            )}
            <datalist id="audit-sub-industry-options">
              {availableSubIndustries.map((subIndustry) => <option key={subIndustry} value={subIndustry} />)}
            </datalist>
            {form.subIndustry === 'Other' && field('subIndustryOther', 'Other sub industry', true,
              <input id="audit-subIndustryOther" type="text" value={form.subIndustryOther} onChange={set('subIndustryOther')} placeholder="Enter your sub industry" className={inputClass} />,
            )}
            {submitError && (
              <p role="alert" className="flex items-center gap-2 text-sm text-red-400">
                <AlertCircle className="h-4 w-4" /> {submitError}
              </p>
            )}
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setStep(1)} className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-hair px-5 font-semibold text-primary">
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <button type="submit" disabled={submitting} className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-accent px-6 font-semibold text-[#20140d] disabled:cursor-not-allowed disabled:opacity-60">
                {submitting ? 'Submitting…' : 'Submit audit request'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}

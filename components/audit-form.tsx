'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { industryOptions, subIndustries } from '@/lib/industries';
import { CountryCodeSelect } from '@/components/country-code-select';
import { useAppDispatch } from '@/store/hooks';
import { submitEnquiry } from '@/store/slices/publicSlice';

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
  const dispatch = useAppDispatch();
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
      await dispatch(
        submitEnquiry({
          name: form.name.trim(),
          mobile: form.mobile.trim(),
          country_name: form.countryName,
          country_code: form.countryCode,
          email: form.email.trim(),
          website: form.website.trim(),
          designation: form.designation.trim(),
          industry: form.industry,
          sub_industry: subIndustry,
          source: 'audit_form',
        }),
      ).unwrap();

      setSubmitted(true);
      onSubmitted?.();
    } catch (error) {
      setSubmitError(typeof error === 'string' ? error : 'We could not submit your audit request.');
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
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="py-6 text-center"
      >
        <div className="relative mx-auto flex h-16 w-16 items-center justify-center">
          <motion.span
            initial={{ scale: 0.6, opacity: 0.7 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
            className="absolute inset-0 rounded-full bg-accent/30"
          />
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.05 }}
            className="relative flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 text-accent"
          >
            <CheckCircle2 className="h-9 w-9" />
          </motion.div>
        </div>
        <motion.h3
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-5 text-xl font-bold text-primary"
        >
          Audit request received
        </motion.h3>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted"
        >
          Thank you. Our team has received your website details.
        </motion.p>
        {onSubmitted && (
          <div className="mx-auto mt-6 h-1 w-44 overflow-hidden rounded-full bg-base-2">
            <motion.div
              initial={{ width: '100%' }}
              animate={{ width: '0%' }}
              transition={{ duration: 2.5, ease: 'linear' }}
              className="h-full bg-accent"
            />
          </div>
        )}
      </motion.div>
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
            <p className="text-xs leading-relaxed text-muted">
              We send the public page URL to Google for this audit. Your contact details stay out of the Google requests.
            </p>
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

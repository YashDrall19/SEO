'use client';

import { useState } from 'react';
import { Check, Edit2, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useAppDispatch } from '@/store/hooks';
import { createAdminPlan, deleteAdminPlan, updateAdminPlan } from '@/store/slices/adminSlice';
import type { PublicPricingPlan } from '@/store/slices/publicSlice';
import { ConfirmActionDialog } from '@/components/ui/confirm-action-dialog';

const inputClass =
  'h-10 w-full rounded-md border border-hair bg-base px-3 text-sm text-primary outline-none focus:border-accent';

type PendingPlanAction =
  | { type: 'edit'; id: string; payload: Omit<PublicPricingPlan, 'id'> }
  | { type: 'delete'; plan: PublicPricingPlan }
  | null;

export function AdminPlansTab({ items }: { items: PublicPricingPlan[] }) {
  const dispatch = useAppDispatch();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [priceDisplay, setPriceDisplay] = useState('');
  const [monthlyPriceUsd, setMonthlyPriceUsd] = useState('');
  const [billingPeriod, setBillingPeriod] = useState('month');
  const [ctaLabel, setCtaLabel] = useState('Get Started');
  const [creditsIncluded, setCreditsIncluded] = useState(50);
  const [featuresText, setFeaturesText] = useState('');
  const [isPopular, setIsPopular] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [displayOrder, setDisplayOrder] = useState(1);

  const [pendingAction, setPendingAction] = useState<PendingPlanAction>(null);
  const [confirming, setConfirming] = useState(false);

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setSlug('');
    setPriceDisplay('');
    setMonthlyPriceUsd('');
    setBillingPeriod('month');
    setCtaLabel('Get Started');
    setCreditsIncluded(50);
    setFeaturesText('');
    setIsPopular(false);
    setIsActive(true);
    setDisplayOrder(items.length + 1);
  };

  const startEdit = (p: PublicPricingPlan) => {
    setEditingId(p.id);
    setName(p.name);
    setSlug(p.slug);
    setPriceDisplay(p.price_display);
    setMonthlyPriceUsd(p.monthly_price_usd ?? '');
    setBillingPeriod(p.billing_period);
    setCtaLabel(p.cta_label);
    setCreditsIncluded(p.credits_included);
    setFeaturesText((p.features || []).join('\n'));
    setIsPopular(p.is_popular);
    setIsActive(p.is_active);
    setDisplayOrder(p.display_order);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const features = featuresText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const computedSlug =
      slug.trim() || name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

    const payload = {
      name: name.trim(),
      slug: computedSlug,
      price_display: priceDisplay.trim(),
      monthly_price_usd: monthlyPriceUsd.trim() ? monthlyPriceUsd.trim() : null,
      billing_period: billingPeriod.trim() || 'month',
      description: '',
      features,
      cta_label: ctaLabel.trim() || 'Get Started',
      cta_href: '/contact',
      credits_included: creditsIncluded,
      is_popular: isPopular,
      is_active: isActive,
      display_order: displayOrder,
    };

    if (editingId) {
      setPendingAction({ type: 'edit', id: editingId, payload });
      return;
    }

    try {
      await dispatch(createAdminPlan(payload)).unwrap();
      toast.success('Pricing plan created.');
      resetForm();
    } catch {
      toast.error('Unable to save pricing plan.');
    }
  };

  const executePendingAction = async () => {
    if (!pendingAction) return;
    setConfirming(true);
    try {
      if (pendingAction.type === 'edit') {
        await dispatch(updateAdminPlan({ id: pendingAction.id, data: pendingAction.payload })).unwrap();
        toast.success('Pricing plan updated.');
        resetForm();
      } else {
        await dispatch(deleteAdminPlan(pendingAction.plan.id)).unwrap();
        if (editingId === pendingAction.plan.id) resetForm();
        toast.success('Pricing plan deleted.');
      }
      setPendingAction(null);
    } catch {
      toast.error(
        pendingAction.type === 'edit'
          ? 'Unable to update pricing plan.'
          : 'Unable to delete pricing plan.',
      );
    } finally {
      setConfirming(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight text-primary">Plans &amp; Pricing Management</h2>
        <p className="text-sm text-muted">
          Manage subscription tiers, prices, credits, and feature bullets displayed on the Pricing page.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-2xl border border-hair bg-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-primary">{editingId ? 'Edit Plan' : 'Create Pricing Plan'}</h3>
          {editingId && (
            <button type="button" onClick={resetForm} className="text-xs font-semibold text-accent hover:underline">
              Cancel edit
            </button>
          )}
        </div>

        <div className="grid gap-3 md:grid-cols-4">
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Plan name (e.g. Pro)" className={inputClass} />
          <input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="Slug (e.g. pro)" className={inputClass} />
          <input required value={priceDisplay} onChange={(e) => setPriceDisplay(e.target.value)} placeholder="Display price (e.g. $29)" className={inputClass} />
          <input value={monthlyPriceUsd} onChange={(e) => setMonthlyPriceUsd(e.target.value)} placeholder="Numeric USD (e.g. 29.00)" className={inputClass} />
        </div>

        <div className="grid gap-3 md:grid-cols-4">
          <input value={billingPeriod} onChange={(e) => setBillingPeriod(e.target.value)} placeholder="Period (month / custom)" className={inputClass} />
          <input value={ctaLabel} onChange={(e) => setCtaLabel(e.target.value)} placeholder="CTA button label" className={inputClass} />
          <input
            type="number"
            min={0}
            value={creditsIncluded}
            onChange={(e) => setCreditsIncluded(Number(e.target.value))}
            placeholder="Credits"
            className={inputClass}
          />
          <input
            type="number"
            min={0}
            value={displayOrder}
            onChange={(e) => setDisplayOrder(Number(e.target.value))}
            placeholder="Order"
            className={inputClass}
          />
        </div>

        <textarea
          rows={3}
          value={featuresText}
          onChange={(e) => setFeaturesText(e.target.value)}
          placeholder="One feature per line (e.g. Advanced SEO features)"
          className="w-full rounded-md border border-hair bg-base p-3 text-sm text-primary outline-none focus:border-accent"
        />

        <div className="flex flex-wrap items-center gap-5">
          <label className="flex items-center gap-2 text-xs font-medium text-primary">
            <input type="checkbox" checked={isPopular} onChange={(e) => setIsPopular(e.target.checked)} className="accent-orange-500" />
            Mark as Most Popular
          </label>
          <label className="flex items-center gap-2 text-xs font-medium text-primary">
            <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} className="accent-orange-500" />
            Active on pricing page
          </label>
          <button
            type="submit"
            className="ml-auto inline-flex h-10 items-center gap-1.5 rounded-md bg-accent px-5 text-xs font-semibold text-[#F8FAFC]"
          >
            <Plus className="h-4 w-4" />
            {editingId ? 'Save Plan' : 'Add Plan'}
          </button>
        </div>
      </form>

      <div className="grid gap-5 md:grid-cols-3">
        {items.map((plan) => (
          <article
            key={plan.id}
            className={`relative flex flex-col rounded-2xl border bg-card p-6 ${
              plan.is_popular ? 'border-accent' : 'border-hair'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-primary">{plan.name}</h3>
              <span className="rounded-full bg-base-2 px-2.5 py-0.5 text-[11px] font-semibold text-muted">
                {plan.is_active ? 'Active' : 'Hidden'} · #{plan.display_order}
              </span>
            </div>
            <p className="mt-2 text-3xl font-extrabold text-primary">
              {plan.price_display}
              {plan.billing_period !== 'custom' && (
                <span className="text-sm font-medium text-muted"> / {plan.billing_period}</span>
              )}
            </p>
            <p className="mt-1 text-xs text-accent">{plan.credits_included} credits included</p>
            <ul className="my-5 flex-1 space-y-2">
              {(plan.features || []).map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-muted">
                  <Check className="h-4 w-4 shrink-0 text-accent" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between border-t border-hair pt-3">
              <span className="text-xs text-muted">CTA: {plan.cta_label}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(plan)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-hair text-muted hover:border-accent hover:text-accent"
                  aria-label="Edit plan"
                >
                  <Edit2 className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setPendingAction({ type: 'delete', plan })}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-hair text-muted hover:border-red-500 hover:text-red-400"
                  aria-label="Delete plan"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <ConfirmActionDialog
        open={pendingAction !== null}
        onOpenChange={(open) => {
          if (!open) setPendingAction(null);
        }}
        title={pendingAction?.type === 'delete' ? 'Delete Pricing Plan' : 'Save Plan Changes'}
        description={
          pendingAction?.type === 'delete'
            ? `Are you sure you want to permanently delete the "${pendingAction.plan.name}" plan? This action cannot be undone.`
            : `Are you sure you want to save the updated pricing and features for "${pendingAction?.payload.name || ''}"?`
        }
        confirmLabel={pendingAction?.type === 'delete' ? 'Yes, Delete' : 'Yes, Save Plan'}
        destructive={pendingAction?.type === 'delete'}
        loading={confirming}
        onConfirm={executePendingAction}
      />
    </div>
  );
}

'use client';

import { useEffect } from 'react';
import { Check } from 'lucide-react';
import { rankPilotPlans } from '@/lib/pricing';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchPublicPlans } from '@/store/slices/publicSlice';
import { StaggerItem } from './motion-primitives';
import { CTAButton } from './ui/cta-button';

export function PricingPlans() {
  const dispatch = useAppDispatch();
  const { plans, plansLoaded } = useAppSelector((state) => state.publicContent);

  useEffect(() => {
    if (!plansLoaded) {
      dispatch(fetchPublicPlans());
    }
  }, [dispatch, plansLoaded]);

  const items =
    plans.length > 0
      ? plans.map((p) => ({
          name: p.name,
          price: p.price_display,
          features: p.features,
          action: p.cta_label,
          href: p.cta_href || '/contact',
          popular: p.is_popular,
          billingPeriod: p.billing_period,
        }))
      : rankPilotPlans.map((p) => ({
          ...p,
          href: '/contact',
          popular: p.name === 'Pro',
          billingPeriod: p.name === 'Enterprise' ? 'custom' : 'month',
        }));

  return (
    <>
      {items.map((plan) => (
        <StaggerItem key={plan.name}>
          <article
            className={`relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card px-5 pb-5 pt-10 shadow-md ${
              plan.popular ? 'border-accent' : 'border-hair'
            }`}
          >
            {plan.popular && (
              <span className="absolute inset-x-0 top-0 bg-accent py-1 text-center text-xs font-bold text-[#20140d]">
                Most Popular
              </span>
            )}
            <h3 className="font-bold text-primary">{plan.name}</h3>
            <p className="mt-2 text-3xl font-extrabold text-primary">
              {plan.price}
              {plan.billingPeriod !== 'custom' && (
                <span className="text-sm font-medium text-muted"> / {plan.billingPeriod}</span>
              )}
            </p>
            <ul className="my-6 flex-1 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-muted">
                  <Check size={16} aria-hidden className="shrink-0 text-accent" />
                  {feature}
                </li>
              ))}
            </ul>
            <CTAButton href={plan.href} variant={plan.popular ? 'primary' : 'outline'} withArrow={false}>
              {plan.action}
            </CTAButton>
          </article>
        </StaggerItem>
      ))}
    </>
  );
}

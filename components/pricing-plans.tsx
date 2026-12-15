import { Check } from 'lucide-react';
import { rankPilotPlans } from '@/lib/pricing';
import { StaggerItem } from './motion-primitives';
import { CTAButton } from './ui/cta-button';

export function PricingPlans() {
  return (
    <>
      {rankPilotPlans.map(plan => {
        const popular = plan.name === 'Pro';
        return (
          <StaggerItem key={plan.name}>
            <article className={`relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card px-5 pb-5 pt-10 shadow-md ${popular ? 'border-accent' : 'border-hair'}`}>
              {popular && <span className="absolute inset-x-0 top-0 bg-accent py-1 text-center text-xs font-bold text-[#20140d]">Most Popular</span>}
              <h3 className="font-bold text-primary">{plan.name}</h3>
              <p className="mt-2 text-3xl font-extrabold text-primary">
                {plan.price}{plan.name !== 'Enterprise' && <span className="text-sm font-medium text-muted"> / month</span>}
              </p>
              <ul className="my-6 flex-1 space-y-3">
                {plan.features.map(feature => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted">
                    <Check size={16} aria-hidden className="shrink-0 text-accent" />{feature}
                  </li>
                ))}
              </ul>
              <CTAButton href="/contact" variant={popular ? 'primary' : 'outline'} withArrow={false}>{plan.action}</CTAButton>
            </article>
          </StaggerItem>
        );
      })}
    </>
  );
}

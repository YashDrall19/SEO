import { CTAButton } from './ui/cta-button';

export function AuditCTA({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  return (
    <div className={`surface rounded-xl ${compact ? 'p-5' : 'p-8'} ${className}`}>
      <CTAButton href="/contact">Get Your Free SEO Audit</CTAButton>
    </div>
  );
}

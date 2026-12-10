import { cn } from '@/lib/utils';

interface PageHeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}

export function PageHero({ eyebrow, title, description, children, className }: PageHeroProps) {
  return (
    <section className={`motion-hero relative overflow-hidden bg-base pb-16 pt-32 md:pb-24 md:pt-44 ${className || ''}`}>
      <div
        aria-hidden
        className="glow-spot pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full"
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        {eyebrow && (
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-accent">{eyebrow}</p>
        )}
        <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight text-primary md:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{description}</p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-accent">{eyebrow}</p>
      )}
      <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-primary md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">{description}</p>
      )}
    </div>
  );
}

export function Italic({ children }: { children: React.ReactNode }) {
  return <em className="font-display italic text-accent">{children}</em>;
}

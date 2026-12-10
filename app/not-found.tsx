import Link from 'next/link';
import { CTAButton } from '@/components/ui/cta-button';

export default function NotFound() {
  return (
    <section className="motion-hero relative flex min-h-[70vh] items-center overflow-hidden bg-base">
      <div aria-hidden className="glow-spot pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[680px] -translate-x-1/2 rounded-full" />
      <div className="relative mx-auto max-w-2xl px-5 text-center md:px-8">
        <p className="font-display text-7xl italic text-accent md:text-8xl">404</p>
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-primary md:text-5xl">
          This page took a <em className="font-display italic text-accent">wrong turn.</em>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-muted">
          The page you are looking for does not exist or has moved. Let&apos;s get you back on track.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <CTAButton href="/" variant="primary">Back to Home</CTAButton>
          <CTAButton href="/solutions" variant="outline">Explore Solutions</CTAButton>
        </div>
        <p className="mt-8 text-sm text-muted">
          Or read our latest insights in the <Link href="/resources" className="font-semibold text-accent underline-offset-4 hover:underline">resources hub</Link>.
        </p>
      </div>
    </section>
  );
}

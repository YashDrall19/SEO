import Link from 'next/link';
import { PageHero, Italic } from './layout/page-hero';
import { StaggerGroup, StaggerItem } from './motion-primitives';
import { CTAButton } from './ui/cta-button';
import { servicePages, type getServicePage } from '@/lib/services';

type Solution = NonNullable<ReturnType<typeof getServicePage>>;

export function ServicePageClient({ service }: { service: Solution }) {
  return (
    <>
      <PageHero eyebrow="RankPilot Solutions" title={<Italic>{service.name}</Italic>} description={service.description}>
        <div className="flex flex-wrap gap-4">
          <CTAButton href="/pricing">Compare Plans</CTAButton>
          <CTAButton href="/contact" variant="outline">Contact Us</CTAButton>
        </div>
      </PageHero>
      <section className="bg-base-2 px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold">How RankPilot Works</h2>
          <StaggerGroup className={`mt-10 grid gap-6 md:grid-cols-2 ${service.steps.length === 3 ? 'lg:grid-cols-3' : ''}`}>
            {service.steps.map(({ title, description, icon: Icon }) => (
              <StaggerItem key={title}>
                <div className="motion-card h-full rounded-2xl border border-hair bg-card p-8">
                  <Icon className="text-accent" aria-hidden />
                  <h3 className="mt-5 text-xl font-bold">{title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
      <nav aria-label="Other solutions" className="mx-auto flex max-w-6xl flex-wrap justify-center gap-4 px-5 py-16">
        {servicePages.filter(item => item.slug !== service.slug).map(item => (
          <Link key={item.slug} href={`/solutions/${item.slug}`} className="rounded-full border border-hair px-5 py-3 text-sm font-semibold hover:text-accent">
            {item.name}
          </Link>
        ))}
      </nav>
    </>
  );
}

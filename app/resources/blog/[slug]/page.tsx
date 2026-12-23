import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { CTAButton } from '@/components/ui/cta-button';
import { Reveal } from '@/components/motion-primitives';
import { blogPosts, getPostBySlug, getRelatedPosts } from '@/lib/blog';
import { solutions } from '@/lib/services';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug((await params).slug);
  if (!post) return { title: 'Article Not Found' };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/resources/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image, alt: post.imageAlt }],
    },
  };
}

const relevantService: Record<string, string> = {
  'SEO Guides': 'advanced-seo-tools',
  'Website Performance': 'website-optimization',
  'Technical SEO': 'technical-seo',
  'Blog Optimization': 'blog-optimization',
  'Content Strategy': 'blog-optimization',
  'Digital Growth': 'track-and-improve',
};

export default async function BlogArticlePage({ params }: Props) {
  const post = getPostBySlug((await params).slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug);
  const service = solutions.find((s) => s.slug === relevantService[post.category]) ?? solutions[0];
  const tocId = (i: number) => `section-${i}`;

  return (
    <article className="motion-article bg-base pb-24">
      <header className="motion-hero relative overflow-hidden border-b border-hair bg-base-2 pb-14 pt-32 md:pb-20 md:pt-44">
        <div aria-hidden className="glow-spot pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full" />
        <div className="relative mx-auto max-w-4xl px-5 md:px-8">
          <Link href="/resources" className="text-sm font-semibold text-accent underline-offset-4 hover:underline">
            ← All resources
          </Link>
          <p className="mt-6">
            <span className="rounded-full border border-hair px-3 py-1 text-xs font-semibold text-accent">{post.category}</span>
          </p>
          <h1 className="mt-5 text-3xl font-extrabold leading-[1.15] tracking-tight text-primary md:text-5xl">
            {post.title}
          </h1>
        </div>
      </header>

      <div className="relative mx-auto mt-12 max-w-4xl px-5 md:px-8">
        <Reveal>
          <div className="relative aspect-[16/8] overflow-hidden rounded-2xl border border-hair">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[240px_1fr]">
          <aside className="order-2 lg:order-1">
            <nav aria-label="Table of contents" className="sticky top-32 rounded-2xl border border-hair bg-card p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">Table of Contents</p>
              <ol className="mt-4 space-y-3">
                {post.body.map((section, i) => (
                  <li key={section.heading}>
                    <a href={`#${tocId(i)}`} className="text-sm leading-snug text-muted transition-colors hover:text-accent">
                      {i + 1}. {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="order-1 lg:order-2">
            {post.body.map((section, i) => (
              <section key={section.heading} id={tocId(i)} className="scroll-mt-32 pb-10">
                <h2 className="text-2xl font-extrabold tracking-tight text-primary md:text-3xl">
                  {section.heading}
                </h2>
                {section.content.map((para, j) => (
                  <p key={j} className="mt-4 text-base leading-[1.75] text-muted">
                    {para}
                  </p>
                ))}
              </section>
            ))}

            <div className="motion-card rounded-2xl border border-accent/40 bg-card p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Related solution</p>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-primary">
                {service.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{service.description}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <CTAButton href={`/solutions/${service.slug}`} variant="primary">
                  Explore solution
                </CTAButton>
                <CTAButton href="/contact" variant="outline">Talk to Us</CTAButton>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-16 border-t border-hair pt-14">
          <h2 className="text-2xl font-extrabold tracking-tight text-primary md:text-3xl">
            Related <em className="font-display italic text-accent">Articles.</em>
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/resources/blog/${r.slug}`}
                className="motion-card group flex h-full flex-col rounded-2xl border border-hair bg-card p-6 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-accent/50"
              >
                <span className="w-fit rounded-full border border-hair px-3 py-1 text-xs font-semibold text-accent">{r.category}</span>
                <h3 className="mt-4 font-bold leading-snug text-primary">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{r.excerpt}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-accent">
                  Read article
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}

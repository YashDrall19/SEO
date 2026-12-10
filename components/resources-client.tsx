'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, CalendarDays, Clock } from 'lucide-react';
import { Reveal } from '@/components/motion-primitives';
import { blogPosts, blogCategories, type BlogPost } from '@/lib/blog';

const PAGE_SIZE = 6;

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/resources/blog/${post.slug}`}
      className="motion-card group flex h-full flex-col overflow-hidden rounded-2xl border border-hair bg-card transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-xl"
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
          <span className="rounded-full border border-hair px-3 py-1 font-semibold text-accent">{post.category}</span>
          <span className="inline-flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" />{post.date}</span>
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{post.readingTime}</span>
        </div>
        <h3 className="mt-4 text-lg font-bold leading-snug text-primary">{post.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{post.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-accent">
          Read article
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export function ResourcesClient() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogPosts.filter((p) => {
      const inCategory = category === 'All' || p.category === category;
      const inQuery = !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
      return inCategory && inQuery;
    });
  }, [category, query]);

  const shown = filtered.slice(0, visible);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
      <Reveal>
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {blogCategories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => { setCategory(c); setVisible(PAGE_SIZE); }}
                aria-pressed={category === c}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                  category === c
                    ? 'border-accent bg-accent text-[#F8FAFC]'
                    : 'border-hair text-muted hover:border-accent/50 hover:text-primary'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setVisible(PAGE_SIZE); }}
              placeholder="Search articles…"
              aria-label="Search articles"
              className="h-11 w-full rounded-md border border-hair bg-card pl-10 pr-4 text-sm text-primary placeholder:text-muted/70 outline-none transition-colors focus:border-accent"
            />
          </div>
        </div>
      </Reveal>

      {shown.length > 0 ? (
        <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((post) => (
              <motion.div
                key={post.slug}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4 }}
              >
                <BlogCard post={post} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="mt-16 rounded-2xl border border-hair bg-card p-12 text-center">
          <p className="font-semibold text-primary">No articles found</p>
          <p className="mt-2 text-sm text-muted">Try a different category or search term.</p>
        </div>
      )}

      {filtered.length > visible && (
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
            className="inline-flex h-12 items-center gap-2 rounded-md border border-hair bg-card px-8 text-sm font-semibold text-primary transition-all duration-300 hover:border-accent/50 hover:text-accent"
          >
            Load More Articles
            <span className="text-xs text-muted">({filtered.length - visible} remaining)</span>
          </button>
        </div>
      )}
    </div>
  );
}

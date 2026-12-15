import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site';
import { solutions } from '@/lib/services';
import { blogPosts } from '@/lib/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const staticRoutes = ['', '/solutions', '/resources', '/pricing', '/about', '/contact'].map((route) => ({
    url: `${base}${route}`,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const serviceRoutes = solutions.map((s) => ({
    url: `${base}/solutions/${s.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const blogRoutes = blogPosts.map((p) => ({
    url: `${base}/resources/blog/${p.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}

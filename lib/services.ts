import { Radar, Search, Send, ShieldCheck, TrendingUp, Gauge, PenLine, Wrench, FileText, Settings, LineChart, RefreshCw } from 'lucide-react';

export const serviceCards = [
  {
    icon: Search,
    title: 'SEO Optimization',
    description: 'Make your website impossible for the right customers to miss in search results.',
    points: ['Keyword strategy', 'On-page SEO', 'Metadata optimization', 'Internal linking'],
    href: '/solutions/seo-optimization',
  },
  {
    icon: Gauge,
    title: 'Website Optimization',
    description: 'A faster, smoother website that ranks better and converts more visitors.',
    points: ['Speed optimization', 'Core Web Vitals', 'Image optimization', 'Mobile experience'],
    href: '/solutions/website-optimization',
  },
  {
    icon: PenLine,
    title: 'Blog & Content Optimization',
    description: 'Turn the articles you already have into a reliable source of organic traffic.',
    points: ['Blog SEO', 'Content audits', 'Keyword mapping', 'Content refreshes'],
    href: '/solutions/blog-optimization',
  },
  {
    icon: Wrench,
    title: 'Technical SEO',
    description: 'Fix the invisible foundation that decides whether your SEO can succeed at all.',
    points: ['Crawlability & indexing', 'Sitemap optimization', 'Schema markup', 'Technical audits'],
    href: '/solutions/technical-seo',
  },
];

export const workflow = [
  {
    title: 'Research',
    icon: Search,
    description: 'Discover the keywords your audience uses and the questions behind each search. Compare those topics with your existing pages to find gaps worth covering.',
  },
  {
    title: 'Create',
    icon: FileText,
    description: 'Turn your research into articles, product descriptions, and website copy. Build each draft around a specific reader question and answer it with clear examples in your brand’s voice.',
  },
  {
    title: 'Optimize',
    icon: Settings,
    description: 'Refine page titles, organize headings, and add internal links to related content. Help readers find the next useful page and search engines understand how your topics connect.',
  },
  {
    title: 'Publish',
    icon: Send,
    description: 'Publish finished content to WordPress, Shopify, PHP sites, and other platforms. Check the layout, links, and search preview so each page is ready for readers.',
  },
  {
    title: 'Track',
    icon: LineChart,
    description: 'Follow keyword rankings and organic traffic over time. See which pages attract more visitors, which are losing visibility, and where a change in rankings affects clicks.',
  },
  {
    title: 'Improve',
    icon: RefreshCw,
    description: 'Use performance data to decide what to update first. Refresh outdated answers, expand promising topics, and compare results after each change to see what helped.',
  },
];

export const servicePages = [
  { name: 'Brand Intelligence', slug: 'brand-intelligence', icon: Radar, description: 'Research your audience, track competitors and understand market trends.' },
  { name: 'Advanced SEO Tools', slug: 'advanced-seo-tools', icon: Search, description: 'Keyword research, content optimization, technical SEO and backlink analysis.' },
  { name: 'Trusted & Authentic.', slug: 'trusted-content', icon: ShieldCheck, description: 'Create evidence-based content with human review for quality and accuracy.' },
  { name: 'Publish Anywhere.', slug: 'publish-anywhere', icon: Send, description: 'WordPress, Shopify, Laravel, PHP and more platforms.' },
  { name: 'Track & Improve.', slug: 'track-and-improve', icon: TrendingUp, description: 'Monitor rankings, analyze performance and get insights.' },
];

// Keep existing service URLs available alongside the five platform features.
export const solutions = [
  ...servicePages.map(service => ({ ...service, name: service.name.replace(/\.$/, '') })),
  ...serviceCards.map(card => ({
    slug: card.href.split('/').pop()!,
    name: card.title,
    description: card.points.join(' · '),
    icon: card.icon,
  })),
];

const steps: Record<string, string[]> = {
  'brand-intelligence': ['Research', 'Track'],
  'advanced-seo-tools': ['Research', 'Optimize', 'Improve'],
  'trusted-content': ['Research', 'Create', 'Optimize'],
  'publish-anywhere': ['Create', 'Publish'],
  'track-and-improve': ['Track', 'Improve'],
  'seo-optimization': ['Research', 'Optimize', 'Track'],
  'website-optimization': ['Optimize', 'Track', 'Improve'],
  'blog-optimization': ['Research', 'Create', 'Improve'],
  'technical-seo': ['Optimize', 'Publish', 'Track'],
};

export function getServicePage(slug: string) {
  const solution = solutions.find(item => item.slug === slug);
  if (!solution) return undefined;
  return { ...solution, steps: workflow.filter(step => steps[slug].includes(step.title)) };
}

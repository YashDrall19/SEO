export interface ServicePageData {
  slug: string;
  name: string;
  shortName: string;
  icon: string;
  tagline: string;
  heroTitle: string;
  heroHighlight: string;
  heroDescription: string;
  whatItIs: string;
  whyNeeded: string;
  problems: string[];
  approach: { title: string; description: string }[];
  features: { title: string; description: string }[];
  process: { title: string; description: string }[];
  benefits: string[];
  caseStudy: { industry: string; challenge: string; strategy: string; result: string };
  faqs: { question: string; answer: string }[];
}

export const servicesNav = [
  { slug: 'seo-optimization', name: 'SEO Optimization' },
  { slug: 'website-optimization', name: 'Website Optimization' },
  { slug: 'blog-optimization', name: 'Blog Optimization' },
  { slug: 'technical-seo', name: 'Technical SEO' },
];

export const servicePages: ServicePageData[] = [
  {
    slug: 'seo-optimization',
    name: 'SEO Optimization',
    shortName: 'SEO',
    icon: 'Search',
    tagline: 'Be found by the right people at the right moment.',
    heroTitle: 'Search Visibility, Built to',
    heroHighlight: 'Compound Over Time.',
    heroDescription:
      'Our SEO optimization service covers every lever that decides whether your website ranks: keyword strategy, on-page structure, metadata, and internal linking. The result is durable organic visibility that keeps working long after the campaign ends.',
    whatItIs:
      'SEO optimization is the systematic practice of aligning your website with how search engines evaluate quality and how customers actually search. It spans keyword research, on-page optimization, metadata, internal linking, and continuous visibility monitoring.',
    whyNeeded:
      'Most websites lose traffic not because their product is weak, but because search engines cannot understand, trust, or surface their pages. Without deliberate SEO, even a beautifully designed site stays invisible to buyers actively looking for what it offers.',
    problems: [
      'Ranking on page two or below for commercially valuable keywords',
      'Pages with missing, duplicated, or weakly written titles and descriptions',
      'No clear keyword strategy — content created without search demand behind it',
      'Important pages getting no internal links, so they never build authority',
      'Traffic that plateaus or drops after algorithm updates',
    ],
    approach: [
      {
        title: 'Research before tactics',
        description:
          'We map real search demand to your pages, so every optimization decision is anchored to how customers search and what a ranking is worth to your business.',
      },
      {
        title: 'Page-level precision',
        description:
          'Each target page gets a keyword, a search intent, a title, a description, and a structure — optimized as one coherent unit rather than scattered tweaks.',
      },
      {
        title: 'Authority through architecture',
        description:
          'Internal linking distributes authority from strong pages to the pages that need it, turning individual articles and landing pages into a connected system.',
      },
      {
        title: 'Measure and compound',
        description:
          'We track rankings, impressions, and organic conversions monthly, then reinvest effort in the pages with the largest gaps between potential and performance.',
      },
    ],
    features: [
      {
        title: 'Keyword Strategy',
        description:
          'A prioritized map of search terms your customers use, ranked by intent, difficulty, and business value.',
      },
      {
        title: 'On-Page SEO',
        description:
          'Headings, content structure, and keyword placement refined so every page clearly signals what it ranks for.',
      },
      {
        title: 'Meta Title & Description Optimization',
        description:
          'Compelling, click-worthy metadata written for both search engines and the humans scanning results.',
      },
      {
        title: 'Internal Linking',
        description:
          'A deliberate linking architecture that guides crawlers and passes authority to the pages that matter most.',
      },
      {
        title: 'Search Visibility Improvements',
        description:
          'Continuous monitoring of rankings and impressions, with refinements as search behavior shifts.',
      },
      {
        title: 'Competitor Gap Analysis',
        description:
          'We identify the keywords competitors rank for that you don’t — the fastest route to new visibility.',
      },
    ],
    process: [
      { title: 'Keyword & Market Research', description: 'We map search demand, intent, and competitive difficulty across your market.' },
      { title: 'On-Page Optimization', description: 'Titles, descriptions, headings, and content are refined page by page.' },
      { title: 'Internal Link Architecture', description: 'We connect your content into a structure that builds and distributes authority.' },
      { title: 'Monitor & Refine', description: 'Rankings, click-through rates, and conversions are reviewed monthly and acted on.' },
    ],
    benefits: [
      'Steady growth in qualified organic traffic without rising ad spend',
      'Higher click-through rates from better, more persuasive metadata',
      'Rankings that compound as your content library matures',
      'Visibility for commercial keywords, not just informational ones',
    ],
    caseStudy: {
      industry: 'B2B SaaS (sample data)',
      challenge: 'A project management tool ranked only for its brand name and had no visibility for category keywords.',
      strategy: 'A keyword map of 40 commercial terms, full metadata rewrite, and a new internal linking structure from blog content to product pages.',
      result: 'Within two quarters, demo placeholder metrics showed category keywords moving into top-10 positions and organic demo requests up sharply.',
    },
    faqs: [
      {
        question: 'How long until we see ranking improvements?',
        answer:
          'Metadata and on-page fixes often show impact within weeks. Meaningful movement for competitive keywords typically takes three to six months of consistent work.',
      },
      {
        question: 'Do you guarantee first-page rankings?',
        answer:
          'No ethical agency can. We commit to a transparent process, prioritized targets, and measurable progress — and we show you exactly what changed and why.',
      },
      {
        question: 'Will you work within our existing content?',
        answer:
          'Absolutely. Improving pages you already have is usually the highest-ROI starting point, before any new content is created.',
      },
    ],
  },
  {
    slug: 'website-optimization',
    name: 'Website Optimization',
    shortName: 'Performance',
    icon: 'Gauge',
    tagline: 'A faster website is a better website — for users and for rankings.',
    heroTitle: 'Speed and Experience That',
    heroHighlight: 'Convert Visitors.',
    heroDescription:
      'Website optimization focuses on what your visitors feel: how fast the page loads, how smoothly it responds, and how effortlessly it works on mobile. Faster sites rank better, bounce less, and convert more.',
    whatItIs:
      'Website optimization improves the speed, stability, and usability of your site — Core Web Vitals, image delivery, code efficiency, and the small experience details that decide whether visitors stay.',
    whyNeeded:
      'Every extra second of load time costs visitors, and Google uses page experience as a ranking signal. A slow site silently taxes every marketing effort you make — ads, email, and SEO all perform worse on a slow website.',
    problems: [
      'Pages that take several seconds to become usable on mobile',
      'Failing Core Web Vitals — LCP, CLS, or INP in the red',
      'Unoptimized images and heavy scripts slowing every page down',
      'Layout shifts that make mobile browsing frustrating',
      'Visitors bouncing before the page even finishes loading',
    ],
    approach: [
      {
        title: 'Diagnose what is slow',
        description:
          'We profile your real pages — not synthetic averages — to find exactly which scripts, images, and styles are costing milliseconds.',
      },
      {
        title: 'Fix the critical path',
        description:
          'Largest improvements first: image delivery, render-blocking resources, and the elements that dominate your Core Web Vitals scores.',
      },
      {
        title: 'Stabilize the experience',
        description:
          'We eliminate layout shifts and interaction delays so the page feels instant and stays visually still as it loads.',
      },
      {
        title: 'Guard the gains',
        description:
          'Performance budgets and periodic rechecks keep your site fast as content and features are added over time.',
      },
    ],
    features: [
      {
        title: 'Website Speed Optimization',
        description:
          'Server, caching, and code-level improvements that cut load times across every template on your site.',
      },
      {
        title: 'Core Web Vitals',
        description:
          'We get LCP, INP, and CLS into the green — the metrics Google actually uses to judge page experience.',
      },
      {
        title: 'Image Optimization',
        description:
          'Modern formats, correct sizing, and lazy loading so images stop being the heaviest thing on your pages.',
      },
      {
        title: 'Technical Improvements',
        description:
          'Script management, caching strategy, and asset delivery tuned for the fastest possible first paint.',
      },
      {
        title: 'Mobile Experience',
        description:
          'Touch targets, viewport behavior, and responsive layouts refined for the majority of your traffic.',
      },
      {
        title: 'UX Recommendations',
        description:
          'Practical, prioritized suggestions for the friction points that quietly cost you conversions.',
      },
    ],
    process: [
      { title: 'Performance Audit', description: 'Full profiling of your key pages across devices and connection speeds.' },
      { title: 'Prioritized Fixes', description: 'Improvements ordered by impact, starting with what visitors feel first.' },
      { title: 'Vitals Tuning', description: 'Iterative work until Core Web Vitals are consistently in the green.' },
      { title: 'Ongoing Checks', description: 'Regular re-testing to catch regressions before they cost you traffic.' },
    ],
    benefits: [
      'Lower bounce rates — visitors see your content before they leave',
      'Better conversion rates on every channel that sends traffic',
      'Green Core Web Vitals as a durable ranking advantage',
      'A mobile experience that finally matches your desktop one',
    ],
    caseStudy: {
      industry: 'E-commerce (sample data)',
      challenge: 'An online store’s product pages took over four seconds to load on mobile, with heavy hero images and layout shifts.',
      strategy: 'Image pipeline rework, script deferral, and Core Web Vitals remediation across the top ten page templates.',
      result: 'Placeholder metrics showed mobile load time cut by more than half and a measurable drop in bounce rate.',
    },
    faqs: [
      {
        question: 'Will optimization changes affect our site’s design?',
        answer:
          'No. Performance work improves how the site is delivered, not how it looks. We preserve your design and brand while making it dramatically faster.',
      },
      {
        question: 'Can you optimize a site built on any platform?',
        answer:
          'We work across custom builds, headless setups, and the major CMS platforms. The audit identifies what is possible on your specific stack.',
      },
      {
        question: 'How do we maintain the speed afterward?',
        answer:
          'With ongoing monitoring and periodic rechecks — part of our support plans — so new content and features don’t silently undo the gains.',
      },
    ],
  },
  {
    slug: 'blog-optimization',
    name: 'Blog & Content Optimization',
    shortName: 'Content',
    icon: 'PenLine',
    tagline: 'Turn the content you already have into a growth channel.',
    heroTitle: 'Content That Works as Hard as',
    heroHighlight: 'You Do.',
    heroDescription:
      'Most business blogs are full of articles that almost rank, almost convert, and almost help. Blog optimization fixes that: we audit what you have, map it to real search demand, and refresh it until it performs.',
    whatItIs:
      'Blog and content optimization is the practice of improving your existing articles — structure, keywords, metadata, internal links, and freshness — so they attract search traffic and support your business goals, instead of sitting unread.',
    whyNeeded:
      'Content is expensive to create and most of it underperforms by default. Optimizing an existing article that nearly ranks is almost always cheaper and faster than writing a new one — yet it is the most neglected growth lever in most content programs.',
    problems: [
      'Dozens or hundreds of articles generating little or no traffic',
      'Posts targeting the same keywords, competing against each other',
      'Outdated content with broken links and stale information',
      'Great articles with no internal links pointing to product pages',
      'No idea which posts are worth updating and which to retire',
    ],
    approach: [
      {
        title: 'Audit everything, rank the wins',
        description:
          'We inventory every article and grade it by traffic, rankings, and business relevance — so effort goes where the return is proven.',
      },
      {
        title: 'Map content to intent',
        description:
          'Each article gets one primary keyword and one search intent, ending the internal competition that splits your rankings.',
      },
      {
        title: 'Refresh and restructure',
        description:
          'Updated information, clearer headings, better metadata, and scannable structure — built for how people actually read online.',
      },
      {
        title: 'Connect content to conversion',
        description:
          'Strategic internal links turn readers into leads by guiding them from educational posts to your service pages.',
      },
    ],
    features: [
      {
        title: 'Blog SEO',
        description:
          'Article-level optimization — keywords, headings, metadata — so posts rank for the terms they deserve.',
      },
      {
        title: 'Content Audits',
        description:
          'A full inventory of your content library with a clear keep, refresh, merge, or retire verdict for each piece.',
      },
      {
        title: 'Keyword Mapping',
        description:
          'One intent per article, a clean topical structure, and no more pages cannibalizing each other.',
      },
      {
        title: 'Content Structure',
        description:
          'Readable, scannable, well-formatted articles that hold attention and satisfy search intent.',
      },
      {
        title: 'Internal Linking',
        description:
          'Links that connect articles to each other and to the service pages where conversions happen.',
      },
      {
        title: 'Content Refreshes',
        description:
          'Scheduled updates that keep your best articles accurate, current, and ranking.',
      },
    ],
    process: [
      { title: 'Content Inventory', description: 'Every article catalogued with traffic, rankings, and relevance data.' },
      { title: 'Prioritized Refresh Plan', description: 'A ranked list of which posts to update first for the biggest gains.' },
      { title: 'Optimize & Update', description: 'Structured rewrites, metadata, and internal links applied article by article.' },
      { title: 'Track & Repeat', description: 'Refreshed posts are monitored, and wins are rolled out across the library.' },
    ],
    benefits: [
      'More traffic from content you have already paid for',
      'A blog that feeds your service pages instead of competing with them',
      'Cleaner topical authority — search engines understand what you own',
      'Less pressure to constantly publish brand-new content',
    ],
    caseStudy: {
      industry: 'Professional Services (sample data)',
      challenge: 'A consultancy had 120 blog posts, but 90% of organic traffic came from just six of them.',
      strategy: 'A full content audit, keyword de-duplication, and a rolling program refreshing the twenty highest-potential articles.',
      result: 'Placeholder metrics showed refreshed posts recovering rankings within weeks and organic leads doubling against baseline.',
    },
    faqs: [
      {
        question: 'Do you write new content as part of this service?',
        answer:
          'Our core focus is optimizing what exists, which delivers the fastest returns. New content creation can be added where the audit reveals a genuine gap.',
      },
      {
        question: 'How do you decide which articles to update first?',
        answer:
          'We rank by potential: articles already ranking on page two, or covering valuable keywords, come first because they need the least push to perform.',
      },
      {
        question: 'Will old articles be deleted?',
        answer:
          'Only when retiring them clearly helps — thin, duplicated, or irrelevant content can hold a site back. We always recommend before removing anything.',
      },
    ],
  },
  {
    slug: 'technical-seo',
    name: 'Technical SEO',
    shortName: 'Technical',
    icon: 'Wrench',
    tagline: 'Fix the foundation everything else is built on.',
    heroTitle: 'A Technically Sound Website That Search Engines',
    heroHighlight: 'Fully Understand.',
    heroDescription:
      'Technical SEO makes sure search engines can crawl, render, index, and correctly interpret your website. When the foundation is broken, no amount of content or keywords will get you rankings.',
    whatItIs:
      'Technical SEO covers the infrastructure of your search visibility: crawlability, indexation, sitemaps, structured data, redirects, and site-wide errors. It is the invisible layer that determines whether your SEO efforts can succeed at all.',
    whyNeeded:
      'Technical problems are silent traffic killers. A noindex tag on an important page, a broken sitemap, or a redirect chain can erase months of content and SEO work — and none of it is visible from the outside.',
    problems: [
      'Important pages that search engines never index',
      'Sitemaps full of errors, redirects, or excluded URLs',
      'Missing structured data and rich-result opportunities',
      'Redirect chains and 404s leaking authority on every click',
      'Crawl waste on parameter, duplicate, or template pages',
    ],
    approach: [
      {
        title: 'Crawl like a search engine',
        description:
          'We crawl your site the way Googlebot does, surfacing the errors, blocks, and dead ends that humans never see.',
      },
      {
        title: 'Control what gets indexed',
        description:
          'Indexation rules, canonical signals, and sitemap hygiene so search engines index exactly the pages you want ranked.',
      },
      {
        title: 'Speak the machine language',
        description:
          'Structured data and schema markup that let search engines understand your business, content, and offers in detail.',
      },
      {
        title: 'Clean up the debt',
        description:
          'Redirects, broken links, and legacy errors resolved systematically — not patched one at a time.',
      },
    ],
    features: [
      {
        title: 'Crawlability',
        description:
          'Robots directives, internal discovery, and crawl budget management so every important page is findable.',
      },
      {
        title: 'Indexing',
        description:
          'Indexation audits and fixes that ensure your valuable pages actually appear in search results.',
      },
      {
        title: 'Sitemap Optimization',
        description:
          'Clean, accurate XML sitemaps that reflect the pages that matter — nothing more, nothing missing.',
      },
      {
        title: 'Schema Markup',
        description:
          'Structured data for your organization, articles, products, and FAQs that unlocks rich results.',
      },
      {
        title: 'Broken Link Identification',
        description:
          'Systematic discovery and repair of the 404s and redirect chains quietly draining your authority.',
      },
      {
        title: 'Technical SEO Audits',
        description:
          'A comprehensive, prioritized report of every technical issue affecting your search performance.',
      },
    ],
    process: [
      { title: 'Full Technical Audit', description: 'Crawling, indexation analysis, and a prioritized issue report.' },
      { title: 'Critical Fixes', description: 'Indexation blockers, errors, and crawl traps resolved first.' },
      { title: 'Structural Improvements', description: 'Sitemaps, schema, redirects, and internal architecture cleaned up.' },
      { title: 'Monitoring', description: 'Ongoing checks catch new technical issues before they cost rankings.' },
    ],
    benefits: [
      'Confidence that every valuable page is indexed and ranking-capable',
      'Rich results and enhanced listings through correct structured data',
      'No more lost authority to silent redirect chains and broken links',
      'A stable foundation for every other SEO investment you make',
    ],
    caseStudy: {
      industry: 'Online Marketplace (sample data)',
      challenge: 'Thousands of thin parameter pages were being crawled daily while core category pages sat unindexed.',
      strategy: 'Crawl directives reworked, sitemaps rebuilt from scratch, and a schema implementation across all template types.',
      result: 'Placeholder metrics showed core page indexation reaching near-100% and rich results appearing for key content types.',
    },
    faqs: [
      {
        question: 'How often should a technical SEO audit be run?',
        answer:
          'A deep audit at the start of any engagement, then lighter quarterly reviews — or continuous monitoring within our support plans.',
      },
      {
        question: 'Do you need developer access to fix issues?',
        answer:
          'For most fixes, yes, at least partially. We provide precise, developer-ready specifications, or implement directly when we have access.',
      },
      {
        question: 'Is technical SEO a one-time project?',
        answer:
          'The biggest wins usually come from the first audit, but sites evolve — new pages, migrations, and redesigns all reintroduce technical risk.',
      },
    ],
  },
];

export function getServicePage(slug: string): ServicePageData | undefined {
  return servicePages.find((s) => s.slug === slug);
}

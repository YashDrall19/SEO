import { workflow } from './services';

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  body: { heading: string; content: string[] }[];
}

export const blogCategories = [
  'All',
  'SEO Guides',
  'Website Performance',
  'Technical SEO',
  'Blog Optimization',
  'Content Strategy',
  'Digital Growth',
];

export const blogPosts: BlogPost[] = [
  {
    slug: 'core-web-vitals-explained',
    title: 'Core Web Vitals Explained',
    excerpt:
      'What LCP, INP and CLS measure and where to start investigating slow pages.',
    category: 'Website Performance',
    image: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=1280',
    imageAlt: 'Laptop screen showing website performance metrics',
    featured: true,
    body: [
      {
        heading: 'What Core Web Vitals actually measure',
        content: [
          "Core Web Vitals are Google’s way of quantifying the experience of loading and using a web page. Instead of a vague \"speed score,\" they focus on three concrete moments: when the main content appears (LCP), how quickly the page reacts to input (INP), and how stable the layout is while loading (CLS).",
        ],
      },
      {
        heading: 'Largest Contentful Paint',
        content: [
          "Largest Contentful Paint measures how long it takes for the biggest visible element — usually a hero image or headline — to render.",
        ],
      },
      {
        heading: 'Responsiveness and visual stability',
        content: [
          "Interaction to Next Paint measures responsiveness: how quickly the page visually reacts when a visitor taps a button or a menu.",
          "Cumulative Layout Shift measures visual stability.",
        ],
      },
      {
        heading: 'Where to start',
        content: [
          "Run a proper diagnosis first — real-user data if you have it, field-based tools if you don’t. Fix the failing metric with the largest deficit, re-measure, and repeat.",
        ],
      },
    ],
  },
  {
    slug: 'keyword-research-guide',
    title: 'Keyword Research for Business Websites',
    excerpt:
      'Match the questions people search for to pages on your site.',
    category: 'SEO Guides',
    image: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=1280',
    imageAlt: 'Notebook with marketing research notes and a laptop',
    body: [
      {
        heading: 'Start with business value, not volume',
        content: [workflow[0].description],
      },
      {
        heading: 'Map keywords to pages, not projects',
        content: [
          "Build a simple map — keyword, intent, target URL, current position.",
        ],
      },
      {
        heading: 'Read the search results page',
        content: [
          "Search your target keyword and look at what ranks.",
        ],
      },
      {
        heading: 'Keep it alive',
        content: [
          "Revisit the map quarterly, add what you have learned from rankings data, and retire what no longer fits.",
        ],
      },
    ],
  },
  {
    slug: 'technical-seo-audit-checklist',
    title: 'Technical SEO Audit Checklist',
    excerpt:
      'Check crawling, indexing, sitemaps and redirects.',
    category: 'Technical SEO',
    image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=1280',
    imageAlt: 'Developer analyzing code and site diagnostics on multiple monitors',
    body: [
      {
        heading: 'Crawlability: can search engines reach everything?',
        content: [
          "Look for broken links, redirect chains, orphaned pages, and — most importantly — anything in the robots configuration accidentally blocking valuable URLs.",
        ],
      },
      {
        heading: 'Indexation: what actually made it into Google?',
        content: [
          "Compare the URLs search engines know about against the URLs that actually appear in results, then diagnose every exclusion: duplicates, thin content, canonical confusion, or deliberate noindex tags that should not be there.",
        ],
      },
      {
        heading: 'Sitemaps and structured data',
        content: [
          "XML sitemaps should be short, accurate, and current.",
        ],
      },
      {
        heading: 'Redirects and site hygiene',
        content: [
          "Map every redirect, collapse the chains, and restore the broken links that have accumulated across years of content.",
        ],
      },
    ],
  },
  {
    slug: 'refresh-your-old-blog-posts',
    title: 'How to Refresh an Existing Blog Post',
    excerpt:
      'Find articles worth revisiting and decide what to update.',
    category: 'Blog Optimization',
    image: 'https://images.pexels.com/photos/261579/pexels-photo-261579.jpeg?auto=compress&cs=tinysrgb&w=1280',
    imageAlt: 'Desk with notes, coffee, and an open notebook',
    body: [
      {
        heading: 'Find pages losing visibility',
        content: [workflow[4].description],
      },
      {
        heading: 'What a proper refresh includes',
        content: [
          "Start by updating the facts, tightening the structure, answering the questions the current top results answer, fixing the metadata, and adding the internal links the post was missing when it was published.",
        ],
      },
      {
        heading: 'Deciding what to refresh first',
        content: [
          "Rank by potential: keywords where you already rank in positions 5–30, topics central to your business, and posts that used to perform and slipped.",
        ],
      },
      {
        heading: 'Measure each update',
        content: [workflow[5].description],
      },
    ],
  },
  {
    slug: 'content-structure-that-ranks',
    title: 'How to Structure an Article',
    excerpt:
      'Use headings, examples and internal links to help readers find answers.',
    category: 'Content Strategy',
    image: 'https://images.pexels.com/photos/4348404/pexels-photo-4348404.jpeg?auto=compress&cs=tinysrgb&w=1280',
    imageAlt: 'Person writing content structure notes beside a laptop',
    body: [
      {
        heading: 'Review the outline',
        content: [workflow[2].description],
      },
      {
        heading: 'The anatomy of a high-performing article',
        content: [
          "Strong articles open with the answer.",
          "Short paragraphs, descriptive subheadings, and visual breaks keep readers moving.",
        ],
      },
      {
        heading: 'One page, one intent',
        content: [
          "Pick the intent, and link to other pages for the rest.",
        ],
      },
      {
        heading: 'Edit for scan-ability',
        content: [
          "The final pass of any article should be structural: does every heading earn its place, is every section scannable in five seconds, and does the reader always know where they are?",
        ],
      },
    ],
  },
  {
    slug: 'why-your-traffic-dropped',
    title: 'How to Investigate a Drop in Organic Traffic',
    excerpt:
      'Compare time periods, inspect affected pages and decide what to check next.',
    category: 'Digital Growth',
    image: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=1280',
    imageAlt: 'Analytics chart on a screen showing a downward trend',
    body: [
      {
        heading: 'Establish a baseline',
        content: [
          "Check whether the drop is actually outside your normal range, or just a noisy week. Compare against the same period last year before assuming damage.",
        ],
      },
      {
        heading: 'Rule out the technical causes first',
        content: [
          "Check indexation coverage first.",
        ],
      },
      {
        heading: 'Then look at algorithm and competition',
        content: [
          "Search for your key terms: did the results change composition? Did a competitor publish something decisively better, or did Google change what it rewards?",
        ],
      },
      {
        heading: 'Turn the diagnosis into a plan',
        content: [workflow[5].description],
      },
    ],
  },
  {
    slug: 'internal-linking-architecture',
    title: 'Internal Linking for Business Websites',
    excerpt:
      'Map connections between your articles and the pages they support.',
    category: 'SEO Guides',
    image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1280',
    imageAlt: 'Whiteboard with diagrams and connected notes',
    body: [
      {
        heading: 'Why internal links matter so much',
        content: [workflow[2].description],
      },
      {
        heading: 'The hub-and-spoke model',
        content: [
          "Link a pillar page covering a broad topic, to a cluster of detailed articles, each linking back.",
        ],
      },
      {
        heading: 'Anchor text and placement',
        content: [
          "Use anchor text that describes the destination.",
        ],
      },
      {
        heading: 'A quick afternoon exercise',
        content: [
          "List your five most important pages. Then list your ten best articles. Draw the lines: every article should link to its relevant service page, and every service page should link to its supporting articles.",
        ],
      },
    ],
  },
  {
    slug: 'mobile-speed-optimization',
    title: 'How to Check Mobile Website Speed',
    excerpt:
      'Measure how your pages load and respond on a phone.',
    category: 'Website Performance',
    image: 'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=1280',
    imageAlt: 'Person browsing a website on a smartphone',
    body: [
      {
        heading: 'Compare devices',
        content: [
          "Real-user data reflects the audience you have, not the hardware you test with.",
        ],
      },
      {
        heading: 'Test like your visitors browse',
        content: [
          "Use tools that throttle to mid-tier mobile conditions and measure the pages visitors actually land on: home, top products or services, and your most popular articles.",
          "Watch the metrics that affect experience: when does the headline appear, when can the visitor tap, does anything jump while loading?",
        ],
      },
      {
        heading: 'Review JavaScript',
        content: [
          "Then trim the JavaScript: every library, tag, and widget loads on that phone too.",
        ],
      },
      {
        heading: 'Keep it fast',
        content: [
          "Mobile performance drifts as content is added and marketing tags pile up.",
        ],
      },
    ],
  },
  {
    slug: 'schema-markup-guide',
    title: 'A Guide to Schema Markup',
    excerpt:
      'Review the structured data on your pages and compare it with the visible content.',
    category: 'Technical SEO',
    image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=1280',
    imageAlt: 'Close-up of code on a developer’s screen',
    body: [
      {
        heading: 'What schema actually does',
        content: [
          "Schema markup is a vocabulary you add to your pages so search engines can understand facts instead of guessing them: what your organization is, what an article covers, what a product costs, what questions a FAQ answers.",
        ],
      },
      {
        heading: 'The types most businesses should start with',
        content: [
          "Organization schema on your homepage establishes who you are.",
        ],
      },
      {
        heading: 'Implementing without breaking things',
        content: [
          "Structured data goes in your page markup as JSON-LD — a script block that describes the page.",
        ],
      },
      {
        heading: 'Validate your markup',
        content: [
          "Use a rich-results validator after every deployment.",
        ],
      },
    ],
  },
  {
    slug: 'seo-vs-paid-traffic',
    title: 'SEO and Paid Search',
    excerpt:
      'Compare paid and organic search when planning content.',
    category: 'Digital Growth',
    image: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1280',
    imageAlt: 'Marketing strategy meeting with charts on a laptop',
    body: [
      {
        heading: 'Compare traffic sources',
        content: [workflow[4].description],
      },
      {
        heading: 'What SEO is good at',
        content: [
          "People search for solutions, comparisons, and answers.",
        ],
      },
      {
        heading: 'What paid is good at',
        content: [
          "Test messaging and targeting with paid search.",
        ],
      },
      {
        heading: 'The practical balance',
        content: [
          "Let paid data feed your keyword strategy.",
        ],
      },
    ],
  },
  {
    slug: 'audit-your-own-website',
    title: 'How to Audit Your Website',
    excerpt:
      'Check indexing, mobile usability and metadata on your most important pages.',
    category: 'SEO Guides',
    image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=1280',
    imageAlt: 'Checklist and pen beside a laptop on a desk',
    body: [
      {
        heading: 'Hour one: indexation and visibility',
        content: [
          "Start with the question that trumps everything: is Google actually indexing your important pages? Search for your key pages by URL, check indexation coverage in your analytics, and look for any page that should rank but doesn’t.",
          "Fix or flag anything that blocks indexing — accidental noindex tags, canonical confusion, or pages missing from your sitemap.",
        ],
      },
      {
        heading: 'Hour two: the visitor’s experience',
        content: [
          "Open your site on a real phone, on cellular data. Time how long the important pages take to become usable. Tap through your primary conversion path — the form, the checkout, the contact button — and note every point of friction.",
          "Run your top pages through a performance and Core Web Vitals checker. Note the failing metrics; that is your priority list for speed.",
        ],
      },
      {
        heading: 'Hour three: content and metadata',
        content: [
          "Review your titles and descriptions page by page. Look for duplicates, truncation, missing keywords, and pages whose metadata promises something the content does not deliver.",
          "Then check the fundamentals on your five most important pages: one clear topic, one H1, descriptive headings, and internal links to your service pages.",
        ],
      },
      {
        heading: 'Turning findings into fixes',
        content: [workflow[5].description],
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string, count = 3): BlogPost[] {
  const current = getPostBySlug(slug);
  if (!current) return blogPosts.slice(0, count);
  const sameCategory = blogPosts.filter((p) => p.slug !== slug && p.category === current.category);
  const others = blogPosts.filter((p) => p.slug !== slug && p.category !== current.category);
  return [...sameCategory, ...others].slice(0, count);
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  readingTime: string;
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
    title: 'Core Web Vitals Explained: What Actually Moves the Needle',
    excerpt:
      'A practical breakdown of LCP, INP, and CLS — what they measure, why Google uses them, and the fixes that improve them fastest.',
    category: 'Website Performance',
    date: '2026-11-18',
    author: 'Optivance Editorial Team',
    readingTime: '7 min read',
    image: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=1280',
    imageAlt: 'Laptop screen showing website performance metrics',
    featured: true,
    body: [
      {
        heading: 'What Core Web Vitals actually measure',
        content: [
          'Core Web Vitals are Google’s way of quantifying the experience of loading and using a web page. Instead of a vague "speed score," they focus on three concrete moments: when the main content appears (LCP), how quickly the page reacts to input (INP), and how stable the layout is while loading (CLS).',
          'Each metric is measured at the 75th percentile of real user visits. That means your site is judged by how it performs for the slowest quarter of your audience — often mobile users on weaker connections, not the fast desktop environment your team tests in.',
        ],
      },
      {
        heading: 'LCP — the metric most sites fail',
        content: [
          'Largest Contentful Paint measures how long it takes for the biggest visible element — usually a hero image or headline — to render. The green threshold is 2.5 seconds, and the most common culprits are oversized hero images, slow server responses, and render-blocking fonts and scripts.',
          'The highest-impact fixes are rarely complicated: properly sized modern-format images, preloading the hero asset, and trimming anything that delays the first render. Most sites can reach the green threshold with a focused week of work.',
        ],
      },
      {
        heading: 'INP and CLS — the experience polishers',
        content: [
          'Interaction to Next Paint measures responsiveness: how quickly the page visually reacts when a visitor taps a button or a menu. Long JavaScript tasks are the usual offender, and splitting or deferring them is the fix.',
          'Cumulative Layout Shift measures visual stability. If content jumps while a visitor is reading or reaching for a button, both experience and trust suffer. Reserving space for images, ads, and embeds solves nearly every CLS issue.',
        ],
      },
      {
        heading: 'Where to start',
        content: [
          'Run a proper diagnosis first — real-user data if you have it, field-based tools if you don’t. Fix the failing metric with the largest deficit, re-measure, and repeat. Performance work compounds: each fix makes the next one easier to see.',
          'If you would rather have someone else do the diagnosing, that is literally what we do. Our free audit reports your Core Web Vitals alongside your biggest SEO opportunities.',
        ],
      },
    ],
  },
  {
    slug: 'keyword-research-guide',
    title: 'Keyword Research for Business Websites: A Ground-Up Guide',
    excerpt:
      'How to build a keyword strategy rooted in what your customers actually search — and in what a ranking is actually worth to your business.',
    category: 'SEO Guides',
    date: '2026-11-04',
    author: 'Optivance Editorial Team',
    readingTime: '9 min read',
    image: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=1280',
    imageAlt: 'Notebook with marketing research notes and a laptop',
    body: [
      {
        heading: 'Start with business value, not volume',
        content: [
          'The most common keyword research mistake is chasing search volume. A keyword with 10,000 monthly searches that never converts is worth less than one with 200 searches from buyers with their wallet already open. Map keywords to the funnel first: informational terms build audience, commercial terms win customers.',
          'For a business website, the shortlist that matters is usually small: the twenty to fifty keywords that describe what you sell, the problems you solve, and the alternatives customers compare you against.',
        ],
      },
      {
        heading: 'Map keywords to pages, not projects',
        content: [
          'Every valuable keyword needs a page, and every page needs exactly one primary keyword. This simple discipline prevents the most common structural failure in business SEO: five articles competing for the same term, splitting the rankings five ways.',
          'Build a simple map — keyword, intent, target URL, current position. It becomes the single source of truth for your optimization roadmap.',
        ],
      },
      {
        heading: 'Read the search results page',
        content: [
          'Search results themselves are the best intent data available. Search your target keyword and look at what ranks: if the results are listicles and you have a product page, you are mismatched — either build the comparison content or pick a different keyword.',
          'The results page also reveals the difficulty you face. If page one is wall-to-wall global brands, an intermediate long-term target and a more specific initial keyword is the smarter play.',
        ],
      },
      {
        heading: 'Keep it alive',
        content: [
          'Keyword research is not a one-time deliverable. Search behavior shifts, competitors enter, and your business evolves. Revisit the map quarterly, add what you have learned from rankings data, and retire what no longer fits.',
          'A living keyword map is the backbone of every optimization decision we make for clients.',
        ],
      },
    ],
  },
  {
    slug: 'technical-seo-audit-checklist',
    title: 'The Technical SEO Audit Checklist We Use on Every Project',
    excerpt:
      'Crawlability, indexation, sitemaps, schema, and redirects — the systematic checklist that surfaces the issues silently holding sites back.',
    category: 'Technical SEO',
    date: '2026-10-21',
    author: 'Optivance Editorial Team',
    readingTime: '8 min read',
    image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=1280',
    imageAlt: 'Developer analyzing code and site diagnostics on multiple monitors',
    body: [
      {
        heading: 'Crawlability: can search engines reach everything?',
        content: [
          'Every audit starts the same way: crawl the site the way a search engine does. We look for broken links, redirect chains, orphaned pages, and — most importantly — anything in the robots configuration accidentally blocking valuable URLs.',
          'Crawl budget matters for larger sites. If search engines spend their limited crawl time on parameter URLs and paginated archives, your important pages get discovered slower and updated less often.',
        ],
      },
      {
        heading: 'Indexation: what actually made it into Google?',
        content: [
          'The gap between "crawled" and "indexed" is where a surprising amount of traffic dies. We compare the URLs search engines know about against the URLs that actually appear in results, then diagnose every exclusion: duplicates, thin content, canonical confusion, or deliberate noindex tags that should not be there.',
          'A clean rule of thumb: every URL that has a reason to rank should be indexable, canonical, and in the sitemap — and nothing else should be.',
        ],
      },
      {
        heading: 'Sitemaps and structured data',
        content: [
          'XML sitemaps should be short, accurate, and current. Every URL in them should return a 200, be canonical, and be indexable. A sitemap full of redirects and exclusions is noise that search engines learn to ignore.',
          'Structured data is the other machine-facing layer. Organization, article, product, and FAQ schema let search engines understand your content precisely — and often unlock richer, more prominent result displays.',
        ],
      },
      {
        heading: 'Redirects and site hygiene',
        content: [
          'Redirect chains form over years and quietly bleed authority on every click. We map every redirect, collapse the chains, and restore the broken links that have accumulated across years of content.',
          'Technical SEO never truly "finishes" — sites change, migrations happen, plugins update. That is why our audits come with monitoring, not just a report.',
        ],
      },
    ],
  },
  {
    slug: 'refresh-your-old-blog-posts',
    title: 'How Refreshing Old Blog Posts Outperforms Publishing New Ones',
    excerpt:
      'The content most blogs need is not another article — it is a systematic program of updating the posts that already almost rank.',
    category: 'Blog Optimization',
    date: '2026-10-07',
    author: 'Optivance Editorial Team',
    readingTime: '6 min read',
    image: 'https://images.pexels.com/photos/261579/pexels-photo-261579.jpeg?auto=compress&cs=tinysrgb&w=1280',
    imageAlt: 'Desk with notes, coffee, and an open notebook',
    body: [
      {
        heading: 'The math favors refreshes',
        content: [
          'A brand-new article starts from zero: no rankings, no links, no history. An article on page two already has relevance, some authority, and a keyword attached. Moving it to page one is a smaller, faster, cheaper jump than launching a new post into the void.',
          'Across most content libraries we audit, a small percentage of posts hold nearly all the traffic — and another large group sits just outside visibility. The second group is the opportunity.',
        ],
      },
      {
        heading: 'What a proper refresh includes',
        content: [
          'A refresh is not just changing the date. It means updating the facts, tightening the structure, answering the questions the current top results answer, fixing the metadata, and adding the internal links the post was missing when it was published.',
          'Search intent also drifts. A post written three years ago may target a keyword that now means something different — and no amount of optimization helps content aimed at the wrong intent.',
        ],
      },
      {
        heading: 'Deciding what to refresh first',
        content: [
          'Rank by potential: keywords where you already rank in positions 5–30, topics central to your business, and posts that used to perform and slipped. Those three groups almost always contain months of quick wins.',
          'Equally important is deciding what not to refresh. Some posts should be merged into stronger ones, and a few should simply be retired. Pruning is part of the discipline.',
        ],
      },
      {
        heading: 'Make it a program, not a project',
        content: [
          'The biggest gains come from treating refreshes as a rolling program — a few posts every month, tracked and measured — rather than a one-time cleanup.',
          'That is exactly how we run blog optimization for our Growth and Premium clients: a prioritized refresh pipeline that compounds quarter after quarter.',
        ],
      },
    ],
  },
  {
    slug: 'content-structure-that-ranks',
    title: 'Content Structure: Writing Articles Both Readers and Rankings Love',
    excerpt:
      'Why heading hierarchy, scannable paragraphs, and clear intent matter more than word count — and how to structure a post that ranks.',
    category: 'Content Strategy',
    date: '2026-09-23',
    author: 'Optivance Editorial Team',
    readingTime: '5 min read',
    image: 'https://images.pexels.com/photos/4348404/pexels-photo-4348404.jpeg?auto=compress&cs=tinysrgb&w=1280',
    imageAlt: 'Person writing content structure notes beside a laptop',
    body: [
      {
        heading: 'Structure is a ranking signal',
        content: [
          'Search engines infer the topic and quality of a page from its structure: one clear H1, a logical heading hierarchy, and sections that each cover one idea. A well-structured page is easier to understand, easier to feature in rich results, and easier to rank.',
          'Structure is also a reader signal. Visitors scan before they read — if the scan does not promise value within seconds, the back button wins.',
        ],
      },
      {
        heading: 'The anatomy of a high-performing article',
        content: [
          'Strong articles open with the answer. Not a slow wind-up, but a first section that tells the reader whether they are in the right place. Then a logical progression through subtopics, each introduced by a descriptive, keyword-aware heading.',
          'Short paragraphs, descriptive subheadings, and visual breaks keep readers moving. The longer they stay, the stronger the behavioral signals become.',
        ],
      },
      {
        heading: 'One page, one intent',
        content: [
          'The most common structural failure is a page trying to be everything: a product pitch, a tutorial, and a comparison all in one. That page rarely ranks for any of those intents. Pick the intent, and link to other pages for the rest.',
          'This is the same keyword mapping discipline we apply across client sites — one page, one intent, one primary keyword.',
        ],
      },
      {
        heading: 'Edit for scan-ability',
        content: [
          'The final pass of any article should be structural: does every heading earn its place, is every section scannable in five seconds, and does the reader always know where they are?',
          'Write for the reader first, and structure for the machine second. Both rewards follow.',
        ],
      },
    ],
  },
  {
    slug: 'why-your-traffic-dropped',
    title: 'Your Organic Traffic Dropped. Here’s How to Find Out Why.',
    excerpt:
      'A calm, diagnostic sequence for the worst day in SEO: separating seasonality from algorithm updates, technical breaks, and real losses.',
    category: 'Digital Growth',
    date: '2026-09-09',
    author: 'Optivance Editorial Team',
    readingTime: '7 min read',
    image: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=1280',
    imageAlt: 'Analytics chart on a screen showing a downward trend',
    body: [
      {
        heading: 'Before you panic, establish the baseline',
        content: [
          'Every site has rhythm: weekdays versus weekends, seasonality, campaign bumps. Check whether the drop is actually outside your normal range, or just a noisy week. Compare against the same period last year before assuming damage.',
        ],
      },
      {
        heading: 'Rule out the technical causes first',
        content: [
          'The fastest-moving traffic losses are technical: a noindex tag deployed by accident, a robots change, a sitemap broken in a migration, or a site that no longer renders for crawlers. These show up as site-wide, cliff-edge drops — and they are fixable within days once found.',
          'Check indexation coverage first. If important pages have fallen out of the index, nothing else on this list matters until that is fixed.',
        ],
      },
      {
        heading: 'Then look at algorithm and competition',
        content: [
          'If the drop is partial — some pages, some keywords — the cause is more likely competitive or algorithmic. Search for your key terms: did the results change composition? Did a competitor publish something decisively better, or did Google change what it rewards?',
          'Algorithm updates reward quality systematically. If a broad update hit you, the path back is the unglamorous one: improve the pages, improve the site, and wait for the next assessment.',
        ],
      },
      {
        heading: 'Turn the diagnosis into a plan',
        content: [
          'A traffic drop diagnosed properly ends in a list: technical fixes, pages to refresh, keywords to re-target. Most recoveries are built from work you probably already needed to do.',
          'If you are in the middle of one right now, our audit is the fastest way to separate the technical breaks from the ranking shifts — and to know which fire to put out first.',
        ],
      },
    ],
  },
  {
    slug: 'internal-linking-architecture',
    title: 'Internal Linking: The Most Underrated SEO Lever You Control',
    excerpt:
      'Internal links decide how authority flows through your site. Here is how to architecture them deliberately — in an afternoon.',
    category: 'SEO Guides',
    date: '2026-08-26',
    author: 'Optivance Editorial Team',
    readingTime: '6 min read',
    image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1280',
    imageAlt: 'Whiteboard with diagrams and connected notes',
    body: [
      {
        heading: 'Why internal links matter so much',
        content: [
          'External links get the attention, but internal links are the lever you fully control. They determine how search engines discover your pages, how authority distributes across your site, and how readers move from curiosity to conversion.',
          'A page with no internal links is a page search engines learn to deprioritize — however good its content is.',
        ],
      },
      {
        heading: 'The hub-and-spoke model',
        content: [
          'The most effective structure is simple: a pillar page covering a broad topic, linked to a cluster of detailed articles, each linking back. The hub passes authority down; the spokes pass relevance up.',
          'For a business site, the hubs are usually your service pages and the spokes are your blog posts — every article should point to the service it supports.',
        ],
      },
      {
        heading: 'Anchor text and placement',
        content: [
          'Use anchor text that describes the destination — natural phrases containing the target keyword, not "click here." Links higher in the content carry more weight than footers, and contextual links within body copy outperform navigation.',
          'Audit for orphans periodically. Any valuable page with no contextual links pointing to it is invisible in practice.',
        ],
      },
      {
        heading: 'A quick afternoon exercise',
        content: [
          'List your five most important pages. Then list your ten best articles. Draw the lines: every article should link to its relevant service page, and every service page should link to its supporting articles. That single exercise — done deliberately — outperforms most SEO tactics people pay for.',
        ],
      },
    ],
  },
  {
    slug: 'mobile-speed-optimization',
    title: 'Mobile Speed: Where Most Websites Quietly Lose Their Visitors',
    excerpt:
      'Your site probably loads fine in the office and terribly for real visitors. How to test, diagnose, and fix mobile performance.',
    category: 'Website Performance',
    date: '2026-08-12',
    author: 'Optivance Editorial Team',
    readingTime: '6 min read',
    image: 'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=1280',
    imageAlt: 'Person browsing a website on a smartphone',
    body: [
      {
        heading: 'The office-speed illusion',
        content: [
          'Most teams test their website on fast laptops and fast connections. The majority of their visitors arrive on mid-range phones over cellular networks — an environment dramatically slower than anything in the office.',
          'This gap is why sites that "feel fine" can still fail Core Web Vitals. Real-user data reflects the audience you have, not the hardware you test with.',
        ],
      },
      {
        heading: 'Test like your visitors browse',
        content: [
          'Use tools that throttle to mid-tier mobile conditions and measure the pages visitors actually land on: home, top products or services, and your most popular articles. Those templates are your performance identity.',
          'Watch the metrics that affect experience: when does the headline appear, when can the visitor tap, does anything jump while loading?',
        ],
      },
      {
        heading: 'The fixes that matter most on mobile',
        content: [
          'Images dominate mobile payloads. Correct sizing, modern formats, and lazy-loading below the fold are routinely worth more than every other fix combined.',
          'Then trim the JavaScript: every library, tag, and widget loads on that phone too. Mobile speed is mostly subtraction, not optimization.',
        ],
      },
      {
        heading: 'Keep it fast',
        content: [
          'Mobile performance drifts as content is added and marketing tags pile up. A quarterly check against your key templates catches the creep before visitors feel it.',
          'Performance is not a project; it is a maintenance habit — one we build into every ongoing plan we run.',
        ],
      },
    ],
  },
  {
    slug: 'schema-markup-guide',
    title: 'Schema Markup for Business Websites: A Practical Introduction',
    excerpt:
      'What structured data is, which schema types matter for most businesses, and how to implement them without a developer.',
    category: 'Technical SEO',
    date: '2026-07-29',
    author: 'Optivance Editorial Team',
    readingTime: '8 min read',
    image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=1280',
    imageAlt: 'Close-up of code on a developer’s screen',
    body: [
      {
        heading: 'What schema actually does',
        content: [
          'Schema markup is a vocabulary you add to your pages so search engines can understand facts instead of guessing them: what your organization is, what an article covers, what a product costs, what questions a FAQ answers.',
          'It does not directly "boost rankings" — but it makes you eligible for rich results, helps search engines categorize you correctly, and increasingly feeds the systems that assemble AI answers.',
        ],
      },
      {
        heading: 'The types most businesses should start with',
        content: [
          'Organization schema on your homepage establishes who you are. Article schema on blog posts supports authorship and freshness signals. FAQ schema on question pages can earn expanded result displays.',
          'For local businesses, LocalBusiness schema with consistent name, address, and phone data is foundational. For e-commerce, Product schema with pricing and availability is the priority.',
        ],
      },
      {
        heading: 'Implementing without breaking things',
        content: [
          'Structured data goes in your page markup as JSON-LD — a script block that describes the page. Many CMS platforms and plugins generate the basics; the important part is validating what they produce, because generated schema is frequently incomplete or wrong.',
          'Use a rich-results validator after every deployment. Broken schema does not just fail to help — it can trigger manual actions if it misrepresents content.',
        ],
      },
      {
        heading: 'Where schema fits in the bigger picture',
        content: [
          'Schema is the polish layer of technical SEO — valuable, but only after crawlability, indexation, and speed are handled. Get the foundation right first.',
          'We include schema implementation in every technical SEO engagement, validated and monitored as part of ongoing support.',
        ],
      },
    ],
  },
  {
    slug: 'seo-vs-paid-traffic',
    title: 'SEO vs Paid Traffic: Why You Need Both on Different Timelines',
    excerpt:
      'Paid search buys attention today; SEO builds an asset that pays tomorrow. How to balance the two instead of choosing.',
    category: 'Digital Growth',
    date: '2026-07-15',
    author: 'Optivance Editorial Team',
    readingTime: '5 min read',
    image: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1280',
    imageAlt: 'Marketing strategy meeting with charts on a laptop',
    body: [
      {
        heading: 'Two different machines',
        content: [
          'Paid traffic is a faucet: turn it on, visitors arrive; turn it off, they vanish. SEO is an asset: it builds slowly, then keeps paying without further spend. The mistake is treating them as rivals instead of a timeline.',
          'Paid covers today’s demand while SEO builds tomorrow’s. Over time, the organic share grows and your blended acquisition cost falls.',
        ],
      },
      {
        heading: 'What SEO is good at',
        content: [
          'SEO excels at demand that already exists: people searching for solutions, comparisons, and answers. It compounds — every optimized page adds to a library that keeps ranking. And it converts exceptionally well because the visitor initiated the contact.',
          'Its cost is patience: meaningful results take months, not days.',
        ],
      },
      {
        heading: 'What paid is good at',
        content: [
          'Paid wins on speed and control: launch today, target precisely, test messaging this week. It is unmatched for validating offers, entering new markets, and covering keywords your site cannot yet rank for.',
          'Its cost is permanence: the moment you stop paying, the traffic stops. And click prices only go up.',
        ],
      },
      {
        heading: 'The practical balance',
        content: [
          'Use paid to learn what converts; use SEO to own what converts. Let paid data feed your keyword strategy, and let organic take over the terms you can win permanently.',
          'That is the model behind our own growth — and the strategy we build for every client serious about the long game.',
        ],
      },
    ],
  },
  {
    slug: 'audit-your-own-website',
    title: 'How to Audit Your Own Website in One Afternoon',
    excerpt:
      'You do not need enterprise tools to find 80% of your website’s problems. A practical, do-it-yourself audit sequence.',
    category: 'SEO Guides',
    date: '2026-07-01',
    author: 'Optivance Editorial Team',
    readingTime: '9 min read',
    image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=1280',
    imageAlt: 'Checklist and pen beside a laptop on a desk',
    body: [
      {
        heading: 'Hour one: indexation and visibility',
        content: [
          'Start with the question that trumps everything: is Google actually indexing your important pages? Search for your key pages by URL, check indexation coverage in your analytics, and look for any page that should rank but doesn’t.',
          'Fix or flag anything that blocks indexing — accidental noindex tags, canonical confusion, or pages missing from your sitemap.',
        ],
      },
      {
        heading: 'Hour two: the visitor’s experience',
        content: [
          'Open your site on a real phone, on cellular data. Time how long the important pages take to become usable. Tap through your primary conversion path — the form, the checkout, the contact button — and note every point of friction.',
          'Run your top pages through a performance and Core Web Vitals checker. Note the failing metrics; that is your priority list for speed.',
        ],
      },
      {
        heading: 'Hour three: content and metadata',
        content: [
          'Review your titles and descriptions page by page. Look for duplicates, truncation, missing keywords, and pages whose metadata promises something the content does not deliver.',
          'Then check the fundamentals on your five most important pages: one clear topic, one H1, descriptive headings, and internal links to your service pages.',
        ],
      },
      {
        heading: 'Turning findings into fixes',
        content: [
          'By the end of the afternoon you will have a list longer than you expected — most sites do. Order it by effort and impact: technical breaks first, then the highest-traffic pages, then the quick metadata wins.',
          'And when you want a professional version of this afternoon — with every issue prioritized and explained — that is exactly what our free audit delivers.',
        ],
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

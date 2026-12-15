export interface CaseStudy {
  industry: string;
  title: string;
  challenge: string;
  strategy: string;
  improvements: string[];
  demo?: boolean;
}

export const caseStudies: CaseStudy[] = [
  {
    industry: 'B2B SaaS (Demo)',
    title: 'From Brand-Only Visibility to Category Rankings',
    challenge:
      'A project management platform ranked only for its brand name, with no visibility for the commercial keywords its buyers searched.',
    strategy:
      'A keyword map of 40 commercial terms, complete metadata rewrite, and a new internal linking structure connecting blog content to product pages.',
    improvements: [
      'Placeholder: 34 keywords in top 10',
      'Placeholder: +215% organic traffic',
      'Placeholder: +96% demo requests',
    ],
    demo: true,
  },
  {
    industry: 'E-commerce (Demo)',
    title: 'Cutting Mobile Load Time and Recovering Lost Sales',
    challenge:
      'Product pages took over four seconds to load on mobile, with failing Core Web Vitals and a high bounce rate on paid traffic.',
    strategy:
      'Image pipeline rework, script deferral, and Core Web Vitals remediation across the top ten page templates.',
    improvements: [
      'Placeholder: 4.2s → 1.6s LCP',
      'Placeholder: -38% bounce rate',
      'Placeholder: +22% mobile conversion',
    ],
    demo: true,
  },
  {
    industry: 'Professional Services (Demo)',
    title: 'Reviving a 120-Post Blog That Barely Generated Traffic',
    challenge:
      'A consultancy had a large content library, but 90% of organic traffic came from just six articles. Most posts ranked nowhere.',
    strategy:
      'A full content audit, keyword de-duplication, and a rolling program refreshing the twenty highest-potential articles.',
    improvements: [
      'Placeholder: 2x organic leads',
      'Placeholder: 27 posts refreshed',
      'Placeholder: +140% blog traffic',
    ],
    demo: true,
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  industry: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'The first audit alone explained problems we had been guessing at for years. Six months in, our organic pipeline is the largest it has ever been — and we finally understand where the numbers come from.',
    name: 'Jordan M.',
    role: 'Marketing Lead',
    industry: 'B2B SaaS',
  },
  {
    quote:
      'Our site was slow and we had accepted it as normal. After the optimization work, mobile load time was cut in half and bounce rate dropped noticeably within the first quarter.',
    name: 'Sarah K.',
    role: 'E-commerce Director',
    industry: 'Retail',
  },
  {
    quote:
      'They treated our blog as an asset instead of an archive. The refresh program brought old articles back to page one and doubled the leads our content produces.',
    name: 'Miguel R.',
    role: 'Founder',
    industry: 'Professional Services',
  },
  {
    quote:
      'What stands out is the reporting. Every month we see exactly what was done, what moved, and what is next. It never feels like a black box.',
    name: 'Anna L.',
    role: 'Head of Digital',
    industry: 'Healthcare',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const homeFaqs: FaqItem[] = [
  {
    question: 'What can I do with RankPilot?',
    answer: 'Research keywords, create SEO-friendly content, optimize it for search, publish it, and track how it performs.',
  },
  {
    question: 'Can I start for free?',
    answer: 'Yes. The Free plan includes basic SEO tools, limited credits, and community support. Select Get Started to contact the team.',
  },
  {
    question: 'What does the Pro plan include?',
    answer: 'Pro costs $29 per month and includes advanced SEO features, unlimited credits, and priority support.',
  },
  {
    question: 'Where can I publish my content?',
    answer: 'RankPilot supports publishing to WordPress, Shopify, Laravel, and PHP websites. Contact the team to check compatibility with another platform.',
  },
  {
    question: 'Which plan offers dedicated support?',
    answer: 'The Enterprise plan includes dedicated support, custom solutions, and a service-level agreement. Contact the team to discuss your requirements and pricing.',
  },
];

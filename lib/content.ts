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
    question: 'What does SEO optimization include?',
    answer:
      'Our SEO optimization covers keyword strategy, on-page optimization, metadata titles and descriptions, internal linking architecture, and continuous search visibility monitoring — everything needed to make your pages rank and keep ranking.',
  },
  {
    question: 'How long does SEO improvement take?',
    answer:
      'Technical and metadata fixes often show impact within weeks. Meaningful ranking growth for competitive keywords typically takes three to six months of consistent work. SEO compounds — the longer you invest, the stronger the returns become.',
  },
  {
    question: 'Do you optimize existing websites?',
    answer:
      'Yes — optimizing your existing website is our starting point. Improving pages and content you already have is almost always faster and higher-return than building anything new.',
  },
  {
    question: 'Can you optimize existing blog articles?',
    answer:
      'Absolutely. Blog optimization is one of our core services. We audit your full content library, identify the articles with the most potential, and systematically refresh them with better structure, keywords, and internal links.',
  },
  {
    question: 'Do you provide monthly support?',
    answer:
      'Yes. All of our plans are monthly or annual engagements that include continuous optimization, monitoring, reporting, and support. SEO is not a one-time project — it is an ongoing practice.',
  },
  {
    question: 'How do your premium plans work?',
    answer:
      'Plans differ in scope, not in quality. Starter covers the essentials for one website, Growth adds content optimization and priority support for up to three sites, and Premium provides a dedicated expert and a full optimization program. See the pricing page for a full comparison.',
  },
  {
    question: 'Can I request a custom SEO strategy?',
    answer:
      'Yes. Our Premium plan includes a custom strategy built around your market, competition, and goals. If you need something beyond the listed plans, contact us and we will scope it with you.',
  },
];

export const solutionsFaqs: FaqItem[] = [
  {
    question: 'Which service should we start with?',
    answer:
      'For most websites, a technical audit comes first — it surfaces the problems that limit everything else. Then we prioritize SEO, content, and performance work by the gaps with the biggest business impact.',
  },
  {
    question: 'Can we combine multiple services?',
    answer:
      'Yes, and most clients do. Our Growth and Premium plans combine SEO, content, and performance optimization into one coordinated program, because the services reinforce each other.',
  },
  {
    question: 'How do you report on progress?',
    answer:
      'Depending on your plan, you receive monthly, bi-weekly, or weekly reports covering rankings, traffic, technical health, and completed work — always with clear explanations, never a black box.',
  },
  {
    question: 'Do you work with our internal developers?',
    answer:
      'Happily. We provide precise, developer-ready specifications and collaborate with internal teams, or implement directly when we have access. Whichever fits your setup.',
  },
];

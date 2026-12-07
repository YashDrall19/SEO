export interface Plan {
  id: string;
  name: string;
  description: string;
  monthly: number;
  annual: number;
  recommended?: boolean;
  features: string[];
  support: string;
}

export const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'For small websites and businesses beginning their optimization journey.',
    monthly: 490,
    annual: 470,
    features: [
      '1 website',
      'Core SEO optimization',
      'Monthly performance check',
      'Meta & on-page optimization',
      'Quarterly technical audit',
      'Email support',
      'Monthly reporting',
    ],
    support: 'Email support — 2 business days response',
  },
  {
    id: 'growth',
    name: 'Growth',
    description: 'For growing businesses that need consistent SEO and content improvements.',
    monthly: 990,
    annual: 890,
    recommended: true,
    features: [
      'Up to 3 websites',
      'Everything in Starter',
      'Blog & content optimization',
      'Core Web Vitals monitoring',
      'Monthly technical audit',
      'Keyword strategy & mapping',
      'Priority support',
      'Bi-weekly reporting',
    ],
    support: 'Priority email & chat — same business day response',
  },
  {
    id: 'premium',
    name: 'Premium',
    description: 'For businesses requiring comprehensive website optimization and ongoing expert support.',
    monthly: 1890,
    annual: 1690,
    features: [
      'Unlimited websites',
      'Everything in Growth',
      'Dedicated optimization expert',
      'Full technical SEO program',
      'Content refresh program',
      'Conversion-focused UX reviews',
      'Custom SEO strategy',
      'Weekly reporting & strategy calls',
    ],
    support: 'Dedicated expert — direct line & Slack access',
  },
];

export interface ComparisonRow {
  feature: string;
  starter: string | boolean;
  growth: string | boolean;
  premium: string | boolean;
}

export const comparisonTable: ComparisonRow[] = [
  { feature: 'Websites supported', starter: '1', growth: 'Up to 3', premium: 'Unlimited' },
  { feature: 'SEO optimization scope', starter: 'Core on-page SEO', growth: 'Full SEO program', premium: 'Full + custom strategy' },
  { feature: 'Blog optimization scope', starter: false, growth: 'Up to 4 posts / month', premium: 'Up to 10 posts / month' },
  { feature: 'Technical audits', starter: 'Quarterly', growth: 'Monthly', premium: 'Monthly + continuous monitoring' },
  { feature: 'Core Web Vitals monitoring', starter: false, growth: true, premium: true },
  { feature: 'Content refresh program', starter: false, growth: false, premium: true },
  { feature: 'Keyword strategy & mapping', starter: false, growth: true, premium: true },
  { feature: 'Reporting frequency', starter: 'Monthly', growth: 'Bi-weekly', premium: 'Weekly' },
  { feature: 'Support level', starter: 'Email', growth: 'Priority email & chat', premium: 'Dedicated expert' },
  { feature: 'Strategy calls', starter: false, growth: 'Quarterly', premium: 'Monthly' },
];

export const pricingFaqs = [
  {
    question: 'How do the monthly and annual plans differ?',
    answer:
      'The service is identical — annual billing simply secures a lower effective monthly rate by committing for a year upfront.',
  },
  {
    question: 'Can I switch plans later?',
    answer:
      'Yes. You can upgrade or downgrade at any point in your billing cycle, and the difference is prorated automatically.',
  },
  {
    question: 'Is there a minimum commitment?',
    answer:
      'Monthly plans have no commitment and can be cancelled with 30 days’ notice. Annual plans run for 12 months at the reduced rate.',
  },
  {
    question: 'What if my website needs more than one plan covers?',
    answer:
      'Enterprise and multi-brand setups are priced individually. Reach out through the custom plan option and we will scope it with you.',
  },
  {
    question: 'Do you offer one-time projects instead of plans?',
    answer:
      'Our first audit is free, and standalone technical audits can be arranged. For ongoing growth, plans deliver the best results because optimization compounds over time.',
  },
];

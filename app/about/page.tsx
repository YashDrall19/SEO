import { PageHero, Italic } from '@/components/layout/page-hero';
import { Industries, Introduction } from '@/components/home/home-sections';
import { CTAButton } from '@/components/ui/cta-button';
import { siteConfig } from '@/lib/site';

export const metadata = {
  title: 'About RankPilot',
  description: siteConfig.description,
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About RankPilot" title={<>Your Complete <Italic>SEO Growth Platform.</Italic></>}
        description={siteConfig.description}>
        <CTAButton href="/solutions">Explore Our Solutions</CTAButton>
      </PageHero>
      <Industries />
      <Introduction />
    </>
  );
}

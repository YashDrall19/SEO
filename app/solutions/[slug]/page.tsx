import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getServicePage, solutions } from '@/lib/services';
import { ServicePageClient } from '@/components/service-page-client';

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return solutions.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const service = getServicePage(params.slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.description,
    alternates: { canonical: `/solutions/${service.slug}` },
  };
}

export default function ServicePage({ params }: Props) {
  const service = getServicePage(params.slug);
  if (!service) notFound();
  return <ServicePageClient service={service} />;
}

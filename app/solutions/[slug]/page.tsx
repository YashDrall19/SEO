import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getServicePage, solutions } from '@/lib/services';
import { ServicePageClient } from '@/components/service-page-client';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return solutions.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getServicePage((await params).slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.description,
    alternates: { canonical: `/solutions/${service.slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = getServicePage((await params).slug);
  if (!service) notFound();
  return <ServicePageClient service={service} />;
}

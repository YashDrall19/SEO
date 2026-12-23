import { notFound } from 'next/navigation';
import { findAdminRoute } from '@/lib/admin-routes';

export default async function AdminTabPage({ params }: { params: Promise<{ tab: string[] }> }) {
  const { tab } = await params;
  const route = findAdminRoute(`/admin/${tab.join('/')}`);
  if (!route) notFound();
  const Page = route.page;
  return <Page />;
}

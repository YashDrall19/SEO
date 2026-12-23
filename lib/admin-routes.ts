import { CreditCard, Inbox, LayoutDashboard, MessageSquareQuote, Users, type LucideIcon } from 'lucide-react';
import type { ComponentType } from 'react';
import { Dashboard, Enquiries, Plans, Testimonials, UserList } from '@/components/admin/pages';

interface AdminRoute {
  href: `/admin/${string}`;
  label: string;
  icon: LucideIcon;
  page: ComponentType;
  badge?: 'enquiries';
}

// Add a URL and its component here. The sidebar, mobile drawer, page and login return use this list.
export const adminRoutes: readonly AdminRoute[] = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard, page: Dashboard },
  { href: '/admin/testimonials', label: 'Testimonials', icon: MessageSquareQuote, page: Testimonials },
  { href: '/admin/plans', label: 'Plans & Pricing', icon: CreditCard, page: Plans },
  { href: '/admin/enquiries', label: 'Enquiries', icon: Inbox, page: Enquiries, badge: 'enquiries' },
  { href: '/admin/users', label: 'Users', icon: Users, page: UserList },
];

export const adminHome = adminRoutes[0].href;

export function findAdminRoute(path: string | null) {
  return adminRoutes.find(({ href }) => href === path);
}

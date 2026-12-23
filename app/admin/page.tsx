import { redirect } from 'next/navigation';
import { adminHome } from '@/lib/admin-routes';

export default function AdminIndex() {
  redirect(adminHome);
}

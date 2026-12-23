'use client';

import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  fetchAdminDashboard, fetchAdminEnquiries, fetchAdminPlans, fetchAdminTestimonials, fetchAdminUsers,
} from '@/store/slices/adminSlice';
import { AdminDashboardTab } from './admin-dashboard-tab';
import { AdminTestimonialsTab } from './admin-testimonials-tab';
import { AdminPlansTab } from './admin-plans-tab';
import { AdminEnquiriesTab } from './admin-enquiries-tab';
import { AdminUsersTab } from './admin-users-tab';

export function Dashboard() {
  const dispatch = useAppDispatch();
  const { dashboard, loading, error } = useAppSelector(state => state.admin);
  useEffect(() => { dispatch(fetchAdminDashboard(14)); }, [dispatch]);
  return (
    <>
      {error && <p role="alert" className="mb-6 text-sm text-red-400">{error}</p>}
      <AdminDashboardTab data={dashboard} loading={loading} onRefresh={days => dispatch(fetchAdminDashboard(days))} />
    </>
  );
}

export function Testimonials() {
  const dispatch = useAppDispatch();
  useEffect(() => { dispatch(fetchAdminTestimonials()); }, [dispatch]);
  return <AdminTestimonialsTab items={useAppSelector(state => state.admin.testimonials)} />;
}

export function Plans() {
  const dispatch = useAppDispatch();
  useEffect(() => { dispatch(fetchAdminPlans()); }, [dispatch]);
  return <AdminPlansTab items={useAppSelector(state => state.admin.plans)} />;
}

export function Enquiries() {
  const dispatch = useAppDispatch();
  useEffect(() => { dispatch(fetchAdminEnquiries()); }, [dispatch]);
  return <AdminEnquiriesTab items={useAppSelector(state => state.admin.enquiries)} />;
}

export function UserList() {
  const dispatch = useAppDispatch();
  useEffect(() => { dispatch(fetchAdminUsers()); }, [dispatch]);
  return <AdminUsersTab items={useAppSelector(state => state.admin.users)} />;
}

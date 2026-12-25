import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { apiRequest } from '@/lib/api';
import type { PublicPricingPlan, PublicTestimonial } from './publicSlice';

export interface EnquiryAuditReportSummary {
  provider: 'crawler' | 'google';
  retry_allowed?: boolean;
  trigger: 'automatic' | 'admin' | 'user' | 'legacy';
  created_at: string;
  started_at: string | null;
  completed_at: string | null;
  google_summary?: {
    stage?: 'validating' | 'search_console' | 'mobile' | 'desktop' | 'completed' | 'failed';
    search_console?: { property: string; totals?: { clicks: number; impressions: number; ctr: number; position: number | string } | null };
    devices?: Partial<Record<'Mobile' | 'Desktop', Record<string, number | null>>>;
  };
  pages_crawled: number;
  progress?: { discovered: number; processed: number; waiting: number } | null;
  id: string;
  status: 'queued' | 'running' | 'completed' | 'failed';
  overall_score: number | null;
  technical_score: number | null;
  onpage_score: number | null;
  performance_score: number | null;
}

export interface AdminEnquiry {
  id: string;
  name: string;
  mobile: string;
  country_name: string;
  country_code: string;
  email: string;
  website: string;
  designation: string;
  industry: string;
  sub_industry: string;
  message: string;
  source: string;
  status: 'new' | 'contacted' | 'qualified' | 'closed';
  admin_notes: string;
  ip_address: string | null;
  location: string;
  audit_report?: EnquiryAuditReportSummary | null;
  created_at: string;
}

export interface VisitorSessionRow {
  id: string;
  visitor_id: string;
  user_email: string | null;
  ip_address: string | null;
  country: string;
  region: string;
  city: string;
  timezone_name: string;
  device_type: string;
  browser: string;
  os_name: string;
  landing_page: string;
  current_page: string;
  page_views_count: number;
  total_time_spent_seconds: number;
  last_seen_at: string;
  created_at: string;
}

export interface UserEngagementRow {
  visitor_id: string;
  user_email: string | null;
  sessions_count: number;
  total_page_views: number;
  total_time_spent_seconds: number;
  last_ip: string | null;
  last_location: string;
  last_seen_at: string | null;
}

export interface AdminDashboardInsights {
  kpis: {
    unique_visitors: number;
    total_sessions: number;
    total_page_views: number;
    avg_time_spent_seconds: number;
    total_time_spent_seconds: number;
    total_enquiries: number;
    new_enquiries: number;
    active_testimonials: number;
    active_plans: number;
    total_users: number;
    verified_users: number;
    total_projects: number;
    total_articles: number;
    published_articles: number;
    total_crawls: number;
  };
  traffic_series: {
    date: string;
    visitors: number;
    sessions: number;
    page_views: number;
    avg_time_spent: number;
  }[];
  top_pages: { path: string; views: number; avg_duration: number }[];
  country_breakdown: { country: string; visitors: number; sessions: number }[];
  device_breakdown: { device_type: string; count: number }[];
  user_engagement: UserEngagementRow[];
  recent_sessions: VisitorSessionRow[];
}

export interface AdminUserRow {
  id: string;
  email: string;
  role: string;
  is_active: boolean;
  is_email_verified: boolean;
  mfa_enabled: boolean;
  credits: number;
  created_at: string;
}

interface AdminState {
  sidebarOpen: boolean;
  dashboard: AdminDashboardInsights | null;
  testimonials: PublicTestimonial[];
  plans: PublicPricingPlan[];
  enquiries: AdminEnquiry[];
  enquiriesRequest?: string;
  enquiriesHasNext: boolean;
  users: AdminUserRow[];
  loading: boolean;
  saving: boolean;
  error: string | null;
}

const initialState: AdminState = {
  sidebarOpen: true,
  dashboard: null,
  testimonials: [],
  plans: [],
  enquiries: [],
  enquiriesHasNext: false,
  users: [],
  loading: false,
  saving: false,
  error: null,
};

export const fetchAdminDashboard = createAsyncThunk('admin/fetchDashboard', async (days: number = 14) => {
  return apiRequest<AdminDashboardInsights>(`/analytics/admin/dashboard/?days=${days}`);
});

export const fetchAdminTestimonials = createAsyncThunk('admin/fetchTestimonials', async () => {
  return apiRequest<PublicTestimonial[]>('/analytics/admin/testimonials/');
});

export const createAdminTestimonial = createAsyncThunk(
  'admin/createTestimonial',
  async (payload: Omit<PublicTestimonial, 'id'>) => {
    return apiRequest<PublicTestimonial>('/analytics/admin/testimonials/', { method: 'POST', body: payload });
  },
);

export const updateAdminTestimonial = createAsyncThunk(
  'admin/updateTestimonial',
  async ({ id, data }: { id: string; data: Partial<PublicTestimonial> }) => {
    return apiRequest<PublicTestimonial>(`/analytics/admin/testimonials/${id}/`, { method: 'PATCH', body: data });
  },
);

export const deleteAdminTestimonial = createAsyncThunk('admin/deleteTestimonial', async (id: string) => {
  await apiRequest(`/analytics/admin/testimonials/${id}/`, { method: 'DELETE' });
  return id;
});

export const fetchAdminPlans = createAsyncThunk('admin/fetchPlans', async () => {
  return apiRequest<PublicPricingPlan[]>('/billing/admin/plans/');
});

export const createAdminPlan = createAsyncThunk(
  'admin/createPlan',
  async (payload: Omit<PublicPricingPlan, 'id'>) => {
    return apiRequest<PublicPricingPlan>('/billing/admin/plans/', { method: 'POST', body: payload });
  },
);

export const updateAdminPlan = createAsyncThunk(
  'admin/updatePlan',
  async ({ id, data }: { id: string; data: Partial<PublicPricingPlan> }) => {
    return apiRequest<PublicPricingPlan>(`/billing/admin/plans/${id}/`, { method: 'PATCH', body: data });
  },
);

export const deleteAdminPlan = createAsyncThunk('admin/deletePlan', async (id: string) => {
  await apiRequest(`/billing/admin/plans/${id}/`, { method: 'DELETE' });
  return id;
});

export const fetchAdminEnquiries = createAsyncThunk(
  'admin/fetchEnquiries',
  async ({ page, search, status }: { page: number; search: string; status: string }, { signal }) => {
    const params = new URLSearchParams({ page: String(page) });
    if (search.trim()) params.set('search', search.trim());
    if (status !== 'all') params.set('status', status);
    const res = await apiRequest<{ results: AdminEnquiry[]; next: string | null }>(
      `/analytics/admin/enquiries/?${params}`, { signal },
    );
    return { items: res.results, hasNext: Boolean(res.next) };
  },
);

export const updateAdminEnquiry = createAsyncThunk(
  'admin/updateEnquiry',
  async ({ id, data }: { id: string; data: Partial<AdminEnquiry> }) => {
    return apiRequest<AdminEnquiry>(`/analytics/admin/enquiries/${id}/`, { method: 'PATCH', body: data });
  },
);

export const deleteAdminEnquiry = createAsyncThunk('admin/deleteEnquiry', async (id: string) => {
  await apiRequest(`/analytics/admin/enquiries/${id}/`, { method: 'DELETE' });
  return id;
});

export const rerunEnquiryAudit = createAsyncThunk('admin/rerunEnquiryAudit', async (enquiryId: string) => {
  return apiRequest<EnquiryAuditReportSummary>(`/seo-audit/admin/enquiries/${enquiryId}/run-report/`, {
    method: 'POST',
  });
});

function auditEndpoint(id: string, reportId: string) {
  return `/seo-audit/admin/enquiries/${id}/history/${reportId}/report/`;
}

// Keep private report documents and download bytes out of Redux and its action history.
export function fetchEnquiryAuditReport(id: string, reportId: string) {
  return apiRequest<{ report_html: string }>(auditEndpoint(id, reportId), { cache: 'no-store' });
}

export async function downloadAuditPdf(id: string, reportId: string) {
  const file = await apiRequest<Blob>(`${auditEndpoint(id, reportId)}pdf/`, {
    responseType: 'blob',
    cache: 'no-store',
  });
  if (file.type !== 'application/pdf') throw new Error('The server did not return a PDF.');
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = `rankpilot-audit-${reportId}.pdf`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 30000);
}

export const fetchAdminUsers = createAsyncThunk('admin/fetchUsers', async () => {
  const res = await apiRequest<{ results?: AdminUserRow[] } | AdminUserRow[]>('/admin/users/');
  return Array.isArray(res) ? res : res.results ?? [];
});

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    toggleAdminSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setAdminSidebarOpen(state, action: PayloadAction<boolean>) {
      state.sidebarOpen = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminDashboard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdminDashboard.fulfilled, (state, action) => {
        state.loading = false;
        state.dashboard = action.payload;
      })
      .addCase(fetchAdminDashboard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to load admin insights.';
      })
      .addCase(fetchAdminTestimonials.fulfilled, (state, action) => {
        state.testimonials = action.payload;
      })
      .addCase(createAdminTestimonial.fulfilled, (state, action) => {
        state.testimonials.push(action.payload);
      })
      .addCase(updateAdminTestimonial.fulfilled, (state, action) => {
        state.testimonials = state.testimonials.map((t) => (t.id === action.payload.id ? action.payload : t));
      })
      .addCase(deleteAdminTestimonial.fulfilled, (state, action) => {
        state.testimonials = state.testimonials.filter((t) => t.id !== action.payload);
      })
      .addCase(fetchAdminPlans.fulfilled, (state, action) => {
        state.plans = action.payload;
      })
      .addCase(createAdminPlan.fulfilled, (state, action) => {
        state.plans.push(action.payload);
      })
      .addCase(updateAdminPlan.fulfilled, (state, action) => {
        state.plans = state.plans.map((p) => (p.id === action.payload.id ? action.payload : p));
      })
      .addCase(deleteAdminPlan.fulfilled, (state, action) => {
        state.plans = state.plans.filter((p) => p.id !== action.payload);
      })
      .addCase(fetchAdminEnquiries.pending, (state, action) => {
        state.enquiriesRequest = action.meta.requestId;
      })
      .addCase(fetchAdminEnquiries.fulfilled, (state, action) => {
        if (state.enquiriesRequest !== action.meta.requestId) return;
        state.enquiries = action.payload.items;
        state.enquiriesHasNext = action.payload.hasNext;
        state.enquiriesRequest = undefined;
      })
      .addCase(fetchAdminEnquiries.rejected, (state, action) => {
        if (state.enquiriesRequest === action.meta.requestId) state.enquiriesRequest = undefined;
      })
      .addCase(updateAdminEnquiry.fulfilled, (state, action) => {
        state.enquiries = state.enquiries.map((e) => (e.id === action.payload.id ? action.payload : e));
      })
      .addCase(deleteAdminEnquiry.fulfilled, (state, action) => {
        state.enquiries = state.enquiries.filter((e) => e.id !== action.payload);
      })
      .addCase(fetchAdminUsers.fulfilled, (state, action) => {
        state.users = action.payload;
      });
  },
});

export const { toggleAdminSidebar, setAdminSidebarOpen } = adminSlice.actions;
export default adminSlice.reducer;

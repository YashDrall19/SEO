import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiRequest } from '@/lib/api';

export interface PublicPricingPlan {
  id: string;
  name: string;
  slug: string;
  price_display: string;
  monthly_price_usd: string | null;
  billing_period: string;
  description: string;
  features: string[];
  cta_label: string;
  cta_href: string;
  credits_included: number;
  is_popular: boolean;
  is_active: boolean;
  display_order: number;
}

export interface PublicTestimonial {
  id: string;
  name: string;
  role: string;
  industry: string;
  quote: string;
  rating: number;
  is_active: boolean;
  display_order: number;
}

export interface EnquiryPayload {
  name: string;
  mobile: string;
  country_name: string;
  country_code: string;
  email: string;
  website: string;
  designation: string;
  industry: string;
  sub_industry: string;
  message?: string;
  source?: string;
}

interface PublicState {
  plans: PublicPricingPlan[];
  testimonials: PublicTestimonial[];
  plansLoaded: boolean;
  testimonialsLoaded: boolean;
  enquirySubmitting: boolean;
  enquirySuccess: boolean;
  enquiryError: string | null;
}

const initialState: PublicState = {
  plans: [],
  testimonials: [],
  plansLoaded: false,
  testimonialsLoaded: false,
  enquirySubmitting: false,
  enquirySuccess: false,
  enquiryError: null,
};

export const fetchPublicPlans = createAsyncThunk('public/fetchPlans', async () => {
  return apiRequest<PublicPricingPlan[]>('/billing/plans/', { auth: false });
});

export const fetchPublicTestimonials = createAsyncThunk('public/fetchTestimonials', async () => {
  return apiRequest<PublicTestimonial[]>('/analytics/public/testimonials/', { auth: false });
});

export const submitEnquiry = createAsyncThunk(
  'public/submitEnquiry',
  async (payload: EnquiryPayload, { rejectWithValue }) => {
    try {
      return await apiRequest<{ ok: boolean; id: string }>('/analytics/public/enquiries/', {
        method: 'POST',
        auth: false,
        body: payload,
      });
    } catch (err) {
      return rejectWithValue(err instanceof Error ? err.message : 'Unable to submit enquiry.');
    }
  },
);

const publicSlice = createSlice({
  name: 'publicContent',
  initialState,
  reducers: {
    resetEnquiryState(state) {
      state.enquirySuccess = false;
      state.enquiryError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPublicPlans.fulfilled, (state, action) => {
        state.plans = action.payload;
        state.plansLoaded = true;
      })
      .addCase(fetchPublicTestimonials.fulfilled, (state, action) => {
        state.testimonials = action.payload;
        state.testimonialsLoaded = true;
      })
      .addCase(submitEnquiry.pending, (state) => {
        state.enquirySubmitting = true;
        state.enquiryError = null;
      })
      .addCase(submitEnquiry.fulfilled, (state) => {
        state.enquirySubmitting = false;
        state.enquirySuccess = true;
      })
      .addCase(submitEnquiry.rejected, (state, action) => {
        state.enquirySubmitting = false;
        state.enquiryError = (action.payload as string) || 'Failed to submit enquiry.';
      });
  },
});

export const { resetEnquiryState } = publicSlice.actions;
export default publicSlice.reducer;

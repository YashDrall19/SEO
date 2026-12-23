import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiRequest, resetClientSession } from '@/lib/api';

export interface AuthUserProfile {
  full_name: string;
  company: string;
  designation: string;
  mode: 'brand' | 'freelancer';
  site_url: string;
  niche: string;
  active_project_id: string | null;
}

export interface AuthUser {
  id: string;
  email: string;
  phone: string;
  role: 'super_admin' | 'admin' | 'brand_owner' | 'freelancer' | 'project_member';
  is_active: boolean;
  is_email_verified: boolean;
  is_phone_verified: boolean;
  mfa_enabled: boolean;
  credits: number;
  profile?: AuthUserProfile;
  created_at: string;
}

interface AuthState {
  user: AuthUser | null;
  initialized: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  initialized: false,
  loading: false,
  error: null,
};

export const hydrateAuth = createAsyncThunk('auth/hydrate', async () => {
  const { user } = await apiRequest<{ user: AuthUser | null }>('/auth/browser/');
  return user;
});

function notifySessionChange() {
  if (typeof BroadcastChannel === 'undefined') return;
  const channel = new BroadcastChannel('rankpilot:auth');
  channel.postMessage('changed');
  channel.close();
}

export const loginUser = createAsyncThunk(
  'auth/login',
  async (payload: { email: string; password: string; otp_code?: string }, { rejectWithValue }) => {
    try {
      const res = await apiRequest<{ user: AuthUser }>('/auth/browser/', {
        method: 'POST',
        body: payload,
      });
      notifySessionChange();
      return { user: res.user };
    } catch (err) {
      return rejectWithValue(err instanceof Error ? err.message : 'Login failed.');
    }
  },
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async (
    payload: {
      email: string;
      password: string;
      full_name?: string;
      phone?: string;
      company?: string;
      mode?: 'brand' | 'freelancer';
    },
    { rejectWithValue },
  ) => {
    try {
      return await apiRequest<{ message: string; user: AuthUser }>('/auth/register/', {
        method: 'POST',
        auth: false,
        body: payload,
      });
    } catch (err) {
      return rejectWithValue(err instanceof Error ? err.message : 'Registration failed.');
    }
  },
);

export const verifyEmailToken = createAsyncThunk(
  'auth/verifyEmail',
  async (token: string, { rejectWithValue }) => {
    try {
      return await apiRequest<{ message: string; user: AuthUser }>('/auth/email/verify/', {
        method: 'POST',
        auth: false,
        body: { token },
      });
    } catch (err) {
      return rejectWithValue(err instanceof Error ? err.message : 'Verification failed.');
    }
  },
);

export const logoutUser = createAsyncThunk('auth/logout', async () => {
  await apiRequest('/auth/browser/', { method: 'DELETE' });
  resetClientSession();
  notifySessionChange();
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    sessionEnded() { return { ...initialState, initialized: true }; },
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(hydrateAuth.fulfilled, (state, action) => {
        state.initialized = true;
        state.user = action.payload;
      })
      .addCase(hydrateAuth.rejected, (state) => {
        state.initialized = true;
      })
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.initialized = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || 'Login failed.';
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || 'Registration failed.';
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.initialized = true;
        state.user = null;
        state.error = null;
      });
  },
});

export const { clearAuthError, sessionEnded } = authSlice.actions;
export default authSlice.reducer;

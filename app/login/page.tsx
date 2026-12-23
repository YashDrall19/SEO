'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowRight, Circle, Lock, Mail } from 'lucide-react';
import { adminHome, findAdminRoute } from '@/lib/admin-routes';
import { toast } from 'sonner';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { clearAuthError, loginUser, logoutUser } from '@/store/slices/authSlice';

const inputClass =
  'h-11 w-full rounded-md border border-hair bg-base px-4 text-sm text-primary placeholder:text-muted/70 outline-none transition-colors focus:border-accent';

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <section className="flex min-h-screen items-center justify-center bg-base text-sm text-muted">
          Loading admin sign-in…
        </section>
      }
    >
      <AdminLoginContent />
    </Suspense>
  );
}

function AdminLoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const { user, initialized, loading, error } = useAppSelector((state) => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [roleError, setRoleError] = useState('');

  useEffect(() => {
    if (!initialized || !user) return;
    if (user.role === 'admin' || user.role === 'super_admin') {
      router.replace(findAdminRoute(searchParams.get('next'))?.href ?? adminHome);
    }
  }, [initialized, user, router, searchParams]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setRoleError('');
    dispatch(clearAuthError());

    const res = await dispatch(loginUser({ email, password, otp_code: otp }));
    if (loginUser.fulfilled.match(res)) {
      const signedInUser = res.payload.user;
      if (signedInUser.role !== 'admin' && signedInUser.role !== 'super_admin') {
        await dispatch(logoutUser());
        setRoleError('Administrator privileges are required to sign in here.');
        return;
      }
      toast.success('Signed in to RankPilot Admin.');
    }
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-base px-5 py-16 md:px-8">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-[#F8FAFC]">
              <Circle className="h-5 w-5 fill-current" />
            </span>
            <span className="font-display text-2xl font-semibold text-primary">RankPilot</span>
          </div>
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-primary">
            Admin Sign In
          </h1>
          <p className="mt-2 text-sm text-muted">
            Sign in with your administrator credentials to access the RankPilot Admin Panel.
          </p>
        </div>

        <div className="rounded-2xl border border-hair bg-card p-6 shadow-xl md:p-8">
          {(error || roleError) && (
            <div
              role="alert"
              className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
            >
              {roleError || error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-primary">
                <Mail className="h-3.5 w-3.5 text-accent" /> Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@rankpilot.com"
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-primary">
                <Lock className="h-3.5 w-3.5 text-accent" /> Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className={inputClass}
              />
            </div>
            <label className="block text-sm font-medium">
              Authenticator code (if enabled)
              <input inputMode="numeric" autoComplete="one-time-code" maxLength={6}
                value={otp} onChange={event => setOtp(event.target.value)} className={inputClass + ' mt-1.5'} />
            </label>
            <button
              type="submit"
              disabled={loading || !initialized}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-accent px-6 text-sm font-semibold text-[#F8FAFC] transition-colors hover:bg-accent/90 disabled:opacity-60"
            >
              {loading ? 'Signing in…' : 'Sign In to Admin'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

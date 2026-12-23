'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Circle,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldAlert,
  X,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logoutUser } from '@/store/slices/authSlice';
import { toggleAdminSidebar } from '@/store/slices/adminSlice';
import { adminRoutes, findAdminRoute, adminHome } from '@/lib/admin-routes';
import { apiRequest } from '@/lib/api';
import { ThemeToggle } from '@/components/theme-toggle';
import { LogoutConfirmDialog } from '@/components/auth/logout-confirm-dialog';
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const route = findAdminRoute(pathname);
  const loginPath = '/login?next=' + encodeURIComponent(route?.href ?? adminHome);
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user, initialized } = useAppSelector((state) => state.auth);
  const { sidebarOpen, enquiries } = useAppSelector(state => state.admin);
  const [newCount, setNewCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const isAdmin = user?.role === 'admin' || user?.role === 'super_admin';

  useEffect(() => {
    if (initialized && !user) {
      router.replace(loginPath);
    }
  }, [initialized, user, router, loginPath]);

  useEffect(() => {
    if (!isAdmin) return;
    const controller = new AbortController();
    apiRequest<{ count: number }>('/analytics/admin/enquiries/count/', { signal: controller.signal })
      .then(({ count }) => setNewCount(count))
      .catch(() => {});
    return () => controller.abort();
  }, [isAdmin, enquiries]);

  if (!initialized || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-base text-sm text-muted">
        Verifying administrator authentication…
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-base px-5">
        <div className="max-w-md rounded-2xl border border-hair bg-card p-8 text-center shadow-xl">
          <ShieldAlert className="mx-auto h-12 w-12 text-accent" />
          <h1 className="mt-4 text-2xl font-extrabold text-primary">Administrator Access Required</h1>
          <p className="mt-2 text-sm text-muted">
            Your account ({user.email}) has role <strong className="text-primary">{user.role}</strong> and is not authorized to access the RankPilot Admin Panel.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/dashboard"
              className="rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-[#F8FAFC]"
            >
              Go to Workspace
            </Link>
            <button
              onClick={() => setLogoutDialogOpen(true)}
              className="rounded-md border border-hair px-5 py-2.5 text-sm font-semibold text-primary hover:border-accent"
            >
              Logout
            </button>
          </div>
          <LogoutConfirmDialog
            open={logoutDialogOpen}
            onOpenChange={setLogoutDialogOpen}
            loading={loggingOut}
            onConfirm={async () => {
              setLoggingOut(true);
              const result = await dispatch(logoutUser());
              setLoggingOut(false);
              if (logoutUser.rejected.match(result)) {
                toast.error('Sign-out failed. Please retry.');
                return;
              }
              setLogoutDialogOpen(false);
              router.replace(loginPath);
            }}
          />
        </div>
      </div>
    );
  }

  const handleConfirmLogout = async () => {
    setLoggingOut(true);
    const result = await dispatch(logoutUser());
    setLoggingOut(false);
    if (logoutUser.rejected.match(result)) {
      toast.error('Sign-out failed. Please retry.');
      return;
    }
    setLogoutDialogOpen(false);
    router.replace('/login');
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-base text-primary">
      {/* Fixed Desktop Sidebar with smooth Framer Motion collapse/expand transition */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 256 : 76 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="hidden h-full shrink-0 flex-col overflow-hidden border-r border-hair bg-base-2 md:flex"
      >
        {/* Fixed Top Logo & Title */}
        <div className="flex h-16 shrink-0 items-center border-b border-hair px-[18px]">
          <div className="flex items-center gap-3 overflow-hidden">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-[#F8FAFC] shadow-[0_6px_20px_-8px_var(--accent)]">
              <Circle className="h-4 w-4 fill-current" />
            </span>
            <motion.span
              initial={false}
              animate={{
                opacity: sidebarOpen ? 1 : 0,
                width: sidebarOpen ? 'auto' : 0,
              }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="overflow-hidden whitespace-nowrap font-display text-lg font-semibold tracking-tight text-primary"
            >
              RankPilot
            </motion.span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1.5 overflow-y-auto overflow-x-hidden p-3">
          {adminRoutes.map((item) => {
            const active = route === item;
            const badgeCount = item.badge === 'enquiries' ? newCount : undefined;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                title={item.label}
                className={`flex w-full items-center gap-3 rounded-xl px-[18px] py-2.5 text-sm font-semibold transition-colors duration-200 ${
                  active
                    ? 'bg-accent text-[#F8FAFC] shadow-sm'
                    : 'text-muted hover:bg-card hover:text-primary'
                }`}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                <motion.span
                  initial={false}
                  animate={{
                    opacity: sidebarOpen ? 1 : 0,
                    width: sidebarOpen ? 'auto' : 0,
                  }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="flex-1 overflow-hidden whitespace-nowrap text-left"
                >
                  {item.label}
                </motion.span>
                {sidebarOpen && badgeCount !== undefined && badgeCount > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      active ? 'bg-[#F8FAFC]/20 text-[#F8FAFC]' : 'bg-accent/15 text-accent'
                    }`}
                  >
                    {badgeCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Fixed Bottom Logout Button */}
        <div className="shrink-0 border-t border-hair p-3">
          <button
            onClick={() => setLogoutDialogOpen(true)}
            title="Logout"
            className="flex w-full items-center gap-3 rounded-xl border border-hair bg-card px-[18px] py-2.5 text-sm font-semibold text-primary transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            <motion.span
              initial={false}
              animate={{
                opacity: sidebarOpen ? 1 : 0,
                width: sidebarOpen ? 'auto' : 0,
              }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="overflow-hidden whitespace-nowrap"
            >
              Logout
            </motion.span>
          </button>
        </div>
      </motion.aside>

      {/* Mobile Drawer with slide transition */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-64 flex-col border-r border-hair bg-base-2"
            >
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-hair px-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-[#F8FAFC]">
                    <Circle className="h-4 w-4 fill-current" />
                  </span>
                  <span className="font-display text-lg font-semibold text-primary">RankPilot</span>
                </div>
                <button onClick={() => setMobileMenuOpen(false)} aria-label="Close navigation" className="text-muted hover:text-primary">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex-1 space-y-1.5 overflow-y-auto p-3">
                {adminRoutes.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={route === item ? 'page' : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                      route === item ? 'bg-accent text-[#F8FAFC]' : 'text-muted hover:bg-card hover:text-primary'
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </nav>
              <div className="shrink-0 border-t border-hair p-3">
                <button
                  onClick={() => setLogoutDialogOpen(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-hair bg-card py-2.5 text-sm font-semibold text-primary hover:border-accent hover:text-accent"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Right Column: Fixed Glass Header + Scrollable Content Behind Header */}
      <div className="relative flex h-full min-w-0 flex-1 flex-col overflow-hidden">
        <header className="absolute inset-x-0 top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-hair bg-base-2/80 px-4 backdrop-blur-md md:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-hair bg-card text-primary transition-colors hover:border-accent hover:text-accent md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <button
              onClick={() => dispatch(toggleAdminSidebar())}
              aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
              className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-md border border-hair bg-card text-muted transition-colors hover:border-accent hover:text-accent md:inline-flex"
            >
              {sidebarOpen ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeftOpen className="h-4 w-4" />}
            </button>
            <div className="flex min-w-0 items-center gap-2 text-sm">
              {/* <span className="hidden font-medium text-muted sm:inline">/admin</span> */}
              {/* <span className="hidden text-muted sm:inline">/</span> */}
              <h1 className="truncate font-bold text-primary">
                {route?.label}
              </h1>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <ThemeToggle />
            <div className="hidden items-center gap-2.5 rounded-full border border-hair bg-card px-3 py-1.5 sm:flex">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/15 text-xs font-bold uppercase text-accent">
                {user.email.slice(0, 1)}
              </span>
              <div className="leading-tight">
                <p className="max-w-[180px] truncate text-xs font-semibold text-primary">{user.email}</p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-accent">{user.role}</p>
              </div>
            </div>
          </div>
        </header>

        <main key={pathname} className="h-full overflow-y-auto px-5 pb-10 pt-24 md:px-8">
          {children}
        </main>
      </div>

      <LogoutConfirmDialog
        open={logoutDialogOpen}
        onOpenChange={setLogoutDialogOpen}
        onConfirm={handleConfirmLogout}
        loading={loggingOut}
      />
    </div>
  );
}

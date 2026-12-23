'use client';

import type { AdminUserRow } from '@/store/slices/adminSlice';

export function AdminUsersTab({ items }: { items: AdminUserRow[] }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight text-primary">Registered Users</h2>
        <p className="text-sm text-muted">Accounts, RBAC roles, email verification, MFA status, and credit balances.</p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-hair bg-card p-5">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-hair text-xs uppercase text-muted">
            <tr>
              <th className="py-3 pr-4">Email</th>
              <th className="py-3 pr-4">Role</th>
              <th className="py-3 pr-4">Verified</th>
              <th className="py-3 pr-4">MFA</th>
              <th className="py-3 pr-4">Credits</th>
              <th className="py-3">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-hair">
            {items.map((u) => (
              <tr key={u.id} className="hover:bg-base/60">
                <td className="py-3 pr-4 font-medium text-primary">{u.email}</td>
                <td className="py-3 pr-4">
                  <span className="rounded-full border border-hair bg-base-2 px-2.5 py-0.5 text-xs font-semibold text-accent">
                    {u.role}
                  </span>
                </td>
                <td className="py-3 pr-4 text-xs text-muted">{u.is_email_verified ? 'Yes' : 'Pending'}</td>
                <td className="py-3 pr-4 text-xs text-muted">{u.mfa_enabled ? 'Enabled' : 'Off'}</td>
                <td className="py-3 pr-4 font-semibold text-primary">{u.credits}</td>
                <td className="py-3 text-xs text-muted">{new Date(u.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={6} className="py-8 text-center text-muted">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Clock, Eye, Globe, Inbox, RefreshCw, Users } from 'lucide-react';
import type { AdminDashboardInsights } from '@/store/slices/adminSlice';

function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (hrs > 0) return `${hrs}h ${mins}m ${rem}s`;
  if (mins > 0) return `${mins}m ${rem}s`;
  return `${rem}s`;
}

const CHART_COLORS = ['#f97316', '#fbbf24', '#fb923c', '#38bdf8', '#a78bfa'];

interface AdminDashboardTabProps {
  data: AdminDashboardInsights | null;
  loading: boolean;
  onRefresh: (days: number) => void;
}

export function AdminDashboardTab({ data, loading, onRefresh }: AdminDashboardTabProps) {
  const [days, setDays] = useState(14);

  const handleRangeChange = (nextDays: number) => {
    setDays(nextDays);
    onRefresh(nextDays);
  };

  const kpis = data?.kpis;
  const cards = [
    {
      label: 'Website Reach (Unique Visitors)',
      value: kpis?.unique_visitors ?? 0,
      sub: `${kpis?.total_sessions ?? 0} total sessions`,
      icon: Globe,
    },
    {
      label: 'Total Page Views',
      value: kpis?.total_page_views ?? 0,
      sub: `${kpis?.total_crawls ?? 0} SEO crawls run`,
      icon: Eye,
    },
    {
      label: 'Avg. Time Spent / Session',
      value: formatDuration(kpis?.avg_time_spent_seconds ?? 0),
      sub: `Cumulative ${formatDuration(kpis?.total_time_spent_seconds ?? 0)}`,
      icon: Clock,
    },
    {
      label: 'Enquiries & Users',
      value: kpis?.total_enquiries ?? 0,
      sub: `${kpis?.new_enquiries ?? 0} new · ${kpis?.total_users ?? 0} registered users`,
      icon: Inbox,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header & Range Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-primary">
            Dashboard &amp; Traffic Insights
          </h2>
          <p className="text-sm text-muted">
            Live website reach, visitor IP &amp; location analytics, and per-user time spent.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {[7, 14, 30].map((d) => (
            <button
              key={d}
              onClick={() => handleRangeChange(d)}
              className={`h-9 rounded-md border px-3 text-xs font-semibold transition-colors ${
                days === d
                  ? 'border-accent bg-accent text-[#F8FAFC]'
                  : 'border-hair bg-card text-muted hover:border-accent hover:text-primary'
              }`}
            >
              {d}D
            </button>
          ))}
          <button
            onClick={() => onRefresh(days)}
            disabled={loading}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-hair bg-card px-3 text-xs font-semibold text-primary hover:border-accent hover:text-accent disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="rounded-2xl border border-hair bg-card p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">{card.label}</p>
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/12 text-accent">
                <card.icon className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-primary">{card.value}</p>
            <p className="mt-1 text-xs text-muted">{card.sub}</p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-hair bg-card p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-primary">Website Reach &amp; Traffic Trend</h3>
              <p className="text-xs text-muted">Daily unique visitors and page views</p>
            </div>
          </div>
          <div className="h-72 w-full">
            {data?.traffic_series?.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.traffic_series}>
                  <defs>
                    <linearGradient id="rpVisitors" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="rpViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#fbbf24" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(161,161,170,0.18)" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#a1a1aa' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#a1a1aa' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      borderColor: 'var(--border)',
                      borderRadius: '0.75rem',
                      color: 'var(--foreground)',
                    }}
                  />
                  <Area type="monotone" dataKey="visitors" name="Visitors" stroke="#f97316" fill="url(#rpVisitors)" strokeWidth={2} />
                  <Area type="monotone" dataKey="page_views" name="Page Views" stroke="#fbbf24" fill="url(#rpViews)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-muted">
                Browse website pages to populate daily traffic metrics.
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-hair bg-card p-5">
          <h3 className="font-bold text-primary">Device Breakdown</h3>
          <p className="mb-4 text-xs text-muted">Sessions by device type</p>
          <div className="h-56 w-full">
            {data?.device_breakdown?.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.device_breakdown}
                    dataKey="count"
                    nameKey="device_type"
                    innerRadius={48}
                    outerRadius={78}
                    paddingAngle={4}
                  >
                    {data.device_breakdown.map((entry, idx) => (
                      <Cell key={entry.device_type} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      borderColor: 'var(--border)',
                      borderRadius: '0.75rem',
                      color: 'var(--foreground)',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-muted">
                No device data yet.
              </div>
            )}
          </div>
          <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted">
            {(data?.device_breakdown || []).map((d, i) => (
              <span key={d.device_type} className="inline-flex items-center gap-1.5 capitalize">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: CHART_COLORS[i % CHART_COLORS.length] }} />
                {d.device_type}: <strong className="text-primary">{d.count}</strong>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Top Pages & Country Reach Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-hair bg-card p-5">
          <h3 className="font-bold text-primary">Top Visited Pages</h3>
          <p className="mb-4 text-xs text-muted">Views and average duration (seconds) per route</p>
          <div className="h-64 w-full">
            {data?.top_pages?.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.top_pages} layout="vertical" margin={{ left: 16 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(161,161,170,0.18)" />
                  <XAxis type="number" tick={{ fontSize: 11, fill: '#a1a1aa' }} />
                  <YAxis dataKey="path" type="category" width={110} tick={{ fontSize: 11, fill: '#a1a1aa' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      borderColor: 'var(--border)',
                      borderRadius: '0.75rem',
                      color: 'var(--foreground)',
                    }}
                  />
                  <Bar dataKey="views" name="Page Views" fill="#f97316" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-muted">
                No page view events recorded yet.
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-hair bg-card p-5">
          <h3 className="font-bold text-primary">Geographic Reach by Country</h3>
          <p className="mb-4 text-xs text-muted">Visitor locations resolved from IP &amp; edge headers</p>
          <div className="space-y-3">
            {(data?.country_breakdown || []).map((c) => {
              const total = Math.max(1, kpis?.total_sessions || 1);
              const pct = Math.min(100, Math.round((c.sessions / total) * 100));
              return (
                <div key={c.country || 'Unknown'} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-primary">{c.country || 'Unknown'}</span>
                    <span className="text-muted">
                      {c.visitors} visitors · {c.sessions} sessions ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-base-2">
                    <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
            {!data?.country_breakdown?.length && (
              <p className="py-12 text-center text-sm text-muted">No geographic traffic data yet.</p>
            )}
          </div>
        </div>
      </div>

      {/* Per-User Time Spent Table */}
      <div className="rounded-2xl border border-hair bg-card p-5">
        <div className="mb-4 flex items-center gap-2">
          <Users className="h-5 w-5 text-accent" />
          <div>
            <h3 className="font-bold text-primary">Time Spent Per User / Visitor</h3>
            <p className="text-xs text-muted">Cumulative engagement duration, sessions, and last known IP/location</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-hair text-xs uppercase text-muted">
              <tr>
                <th className="py-3 pr-4">User / Visitor ID</th>
                <th className="py-3 pr-4">Time Spent</th>
                <th className="py-3 pr-4">Sessions</th>
                <th className="py-3 pr-4">Page Views</th>
                <th className="py-3 pr-4">Last IP</th>
                <th className="py-3 pr-4">Location</th>
                <th className="py-3">Last Active</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-hair">
              {(data?.user_engagement || []).map((u) => (
                <tr key={u.visitor_id + (u.user_email || '')} className="hover:bg-base/60">
                  <td className="py-3 pr-4 font-medium text-primary">
                    {u.user_email ? (
                      <span>{u.user_email}</span>
                    ) : (
                      <span className="font-mono text-xs text-muted">anon:{u.visitor_id.slice(0, 12)}</span>
                    )}
                  </td>
                  <td className="py-3 pr-4 font-semibold text-accent">
                    {formatDuration(u.total_time_spent_seconds)}
                  </td>
                  <td className="py-3 pr-4 text-muted">{u.sessions_count}</td>
                  <td className="py-3 pr-4 text-muted">{u.total_page_views}</td>
                  <td className="py-3 pr-4 font-mono text-xs text-muted">{u.last_ip || '—'}</td>
                  <td className="py-3 pr-4 text-muted">{u.last_location}</td>
                  <td className="py-3 text-xs text-muted">
                    {u.last_seen_at ? new Date(u.last_seen_at).toLocaleString() : '—'}
                  </td>
                </tr>
              ))}
              {!data?.user_engagement?.length && (
                <tr>
                  <td colSpan={7} className="py-6 text-center text-muted">
                    No user time-spent telemetry recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Visitor Sessions (IP, Location, Device) */}
      <div className="rounded-2xl border border-hair bg-card p-5">
        <h3 className="font-bold text-primary">Recent Visitor Sessions (IP, Location &amp; Device)</h3>
        <p className="mb-4 text-xs text-muted">Detailed visitor session log with IP address, city/country, timezone, browser, and duration</p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-hair text-xs uppercase text-muted">
              <tr>
                <th className="py-3 pr-4">Visitor / User</th>
                <th className="py-3 pr-4">IP Address</th>
                <th className="py-3 pr-4">Location</th>
                <th className="py-3 pr-4">Timezone</th>
                <th className="py-3 pr-4">Device / Browser</th>
                <th className="py-3 pr-4">Landing → Current</th>
                <th className="py-3 pr-4">Pages</th>
                <th className="py-3">Time Spent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-hair">
              {(data?.recent_sessions || []).map((s) => (
                <tr key={s.id} className="hover:bg-base/60">
                  <td className="py-3 pr-4 text-xs font-medium text-primary">
                    {s.user_email || `anon:${s.visitor_id.slice(0, 10)}`}
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-muted">{s.ip_address || '—'}</td>
                  <td className="py-3 pr-4 text-xs text-muted">
                    {[s.city, s.region, s.country].filter(Boolean).join(', ') || 'Unknown'}
                  </td>
                  <td className="py-3 pr-4 text-xs text-muted">{s.timezone_name || '—'}</td>
                  <td className="py-3 pr-4 text-xs text-muted capitalize">
                    {s.device_type} · {s.browser} ({s.os_name})
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-muted">
                    {s.landing_page} → {s.current_page}
                  </td>
                  <td className="py-3 pr-4 text-xs text-muted">{s.page_views_count}</td>
                  <td className="py-3 text-xs font-semibold text-accent">
                    {formatDuration(s.total_time_spent_seconds)}
                  </td>
                </tr>
              ))}
              {!data?.recent_sessions?.length && (
                <tr>
                  <td colSpan={8} className="py-6 text-center text-muted">
                    No visitor sessions recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

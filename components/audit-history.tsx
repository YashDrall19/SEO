'use client';

import { useEffect, useState } from 'react';
import { apiRequest } from '@/lib/api';
import type { EnquiryAuditReportSummary } from '@/store/slices/adminSlice';

type Run = Pick<EnquiryAuditReportSummary,
  'id' | 'status' | 'provider' | 'trigger' | 'created_at' | 'completed_at' | 'google_summary'
> & { enquiry_id: string; target_url: string; retry_allowed?: boolean };

type HistoryProps = {
  enquiryId: string;
  refreshKey?: string;
  onPreview: (id: string) => void;
};

const source = { automatic: 'Initial audit', admin: 'Admin rerun', user: 'User rerun', legacy: 'Earlier audit' };
const stages = { validating: 'Checking URL', search_console: 'Search Console', mobile: 'Mobile PageSpeed', desktop: 'Desktop PageSpeed', completed: 'Completed', failed: 'Finished' };
const pending = (run: Run) => (run.status === 'queued' || run.status === 'running') && !run.retry_allowed;

export function AuditHistory({ enquiryId, refreshKey, onPreview }: HistoryProps) {
  const [runs, setRuns] = useState<Run[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [reload, setReload] = useState(0);
  const endpoint = `/seo-audit/admin/enquiries/${enquiryId}/history/`;

  useEffect(() => {
    let live = true;
    let timer: number;
    async function fetchHistory() {
      try {
        const items = await apiRequest<Run[]>(endpoint);
        if (!live) return;
        setRuns(items);
        setFailed(false);
        if (items.some(pending)) timer = window.setTimeout(fetchHistory, 7000);
      } catch {
        if (live) setFailed(true);
      }
    }
    void fetchHistory();
    return () => { live = false; window.clearTimeout(timer); };
  }, [endpoint, refreshKey, reload]);

  if (failed) return <button className="text-sm text-accent" onClick={() => setReload(v => v + 1)}>Could not load reports. Retry</button>;
  if (!runs) return <p className="text-xs text-muted">Loading history…</p>;
  if (!runs.length) return <p className="text-sm text-muted">No Google audits yet.</p>;
  return (
    <div className="space-y-2">
      <h3 className="text-xs font-bold text-muted">Report history ({runs.length})</h3>
      <div className="max-h-96 space-y-2 overflow-y-auto">
        {runs.map(run => {
          const devices = run.google_summary?.devices;
          const stage = run.google_summary?.stage;
          return (
            <article key={run.id} className="space-y-2 rounded-xl border border-hair bg-card p-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="font-semibold text-primary">{source[run.trigger]}</span>
                <span className="capitalize text-muted">{run.status === 'failed' ? 'Finished' : stage ? stages[stage] : run.status}</span>
              </div>
              <time className="block text-muted" dateTime={run.created_at}>{new Date(run.created_at).toLocaleString()}</time>
              {run.completed_at && <p className="text-muted">Finished {new Date(run.completed_at).toLocaleString()}</p>}
              {devices && Object.entries(devices).map(([name, scores]) => scores?.Performance != null && (
                <p key={name} className="text-muted">{name} performance · {scores.Performance}</p>
              ))}
              {run.status === 'completed' && (
                <button onClick={() => onPreview(run.id)} className="font-semibold text-accent hover:underline">View report</button>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

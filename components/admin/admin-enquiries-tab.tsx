'use client';

import { useEffect, useState } from 'react';
import { Download, ExternalLink, FileBarChart2, RefreshCw, Search, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  deleteAdminEnquiry,
  fetchAdminEnquiries,
  rerunEnquiryAudit,
  fetchEnquiryAuditReport,
  downloadAuditPdf,
  type AuditVariant,
  updateAdminEnquiry,
  type AdminEnquiry,
} from '@/store/slices/adminSlice';
import { ConfirmActionDialog } from '@/components/ui/confirm-action-dialog';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const STATUS_OPTIONS: AdminEnquiry['status'][] = ['new', 'contacted', 'qualified', 'closed'];

type PendingEnquiryAction =
  | { type: 'status'; enquiry: AdminEnquiry; nextStatus: AdminEnquiry['status'] }
  | { type: 'notes'; enquiry: AdminEnquiry; notes: string }
  | { type: 'delete'; enquiry: AdminEnquiry }
  | null;

export function AdminEnquiriesTab({ items }: { items: AdminEnquiry[] }) {
  const dispatch = useAppDispatch();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selected, setSelected] = useState<AdminEnquiry | null>(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [reportModalEnquiry, setReportModalEnquiry] = useState<AdminEnquiry | null>(null);
  const [runningAudit, setRunningAudit] = useState(false);
  const isSuperAdmin = useAppSelector(state => state.auth.user?.role === 'super_admin');
  const [preview, setPreview] = useState('');
  const [variant, setVariant] = useState<AuditVariant>('summary');
  const [busy, setBusy] = useState<'loading' | 'downloading' | null>(null);

  const [pendingAction, setPendingAction] = useState<PendingEnquiryAction>(null);
  const [confirming, setConfirming] = useState(false);

  const hasPendingAudits = items.some(({ audit_report }) =>
    audit_report?.status === 'queued' || audit_report?.status === 'running'
  );
  useEffect(() => {
    if (!hasPendingAudits) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) dispatch(fetchAdminEnquiries());
    }, 10000);
    return () => window.clearInterval(timer);
  }, [dispatch, hasPendingAudits]);

  useEffect(() => {
    setSelected(current => current && (items.find(item => item.id === current.id) ?? current));
  }, [items]);

  const filtered = items.filter((item) => {
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.website.toLowerCase().includes(q) ||
      item.industry.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const executePendingAction = async () => {
    if (!pendingAction) return;
    setConfirming(true);
    try {
      if (pendingAction.type === 'status') {
        const updated = await dispatch(
          updateAdminEnquiry({
            id: pendingAction.enquiry.id,
            data: { status: pendingAction.nextStatus },
          }),
        ).unwrap();
        if (selected?.id === updated.id) setSelected(updated);
        toast.success(`Status updated to ${pendingAction.nextStatus}.`);
      } else if (pendingAction.type === 'notes') {
        const updated = await dispatch(
          updateAdminEnquiry({
            id: pendingAction.enquiry.id,
            data: { admin_notes: pendingAction.notes },
          }),
        ).unwrap();
        if (selected?.id === updated.id) setSelected(updated);
        toast.success('Admin notes saved.');
      } else {
        await dispatch(deleteAdminEnquiry(pendingAction.enquiry.id)).unwrap();
        if (selected?.id === pendingAction.enquiry.id) setSelected(null);
        toast.success('Enquiry deleted.');
      }
      setPendingAction(null);
    } catch {
      toast.error('Unable to complete action.');
    } finally {
      setConfirming(false);
    }
  };

  const handleRerunAudit = async (enquiry: AdminEnquiry) => {
    setRunningAudit(true);
    try {
      const report = await dispatch(rerunEnquiryAudit(enquiry.id)).unwrap();
      setSelected(current => current?.id === enquiry.id ? { ...current, audit_report: report } : current);
      toast.success('Website audit queued. Refreshing enquiries…');
      await dispatch(fetchAdminEnquiries());
    } catch {
      toast.error('Unable to start website audit.');
    } finally {
      setRunningAudit(false);
    }
  };

  const showReport = async (enquiry: AdminEnquiry, kind: AuditVariant = 'summary') => {
    if (busy || (kind === 'detailed' && !isSuperAdmin)) return;
    setBusy('loading');
    try {
      const report = await fetchEnquiryAuditReport(enquiry.id, kind);
      setVariant(kind);
      setPreview(report.report_html);
      setReportModalEnquiry(enquiry);
    } catch {
      toast.error('Unable to load the audit report.');
    } finally {
      setBusy(null);
    }
  };

  const download = async () => {
    if (!reportModalEnquiry || busy) return;
    setBusy('downloading');
    try {
      await downloadAuditPdf(reportModalEnquiry.id, variant);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to download the PDF.');
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-primary">Website Enquiries &amp; Audit Reports</h2>
          <p className="text-sm text-muted">
            Review website enquiries and private SEO audit reports.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, website…"
              className="h-10 rounded-md border border-hair bg-card pl-9 pr-3 text-sm text-primary outline-none focus:border-accent"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 rounded-md border border-hair bg-card px-3 text-sm text-primary outline-none focus:border-accent"
          >
            <option value="all">All Statuses</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-3">
        <div className="overflow-x-auto rounded-2xl border border-hair bg-card p-5 lg:col-span-2">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-hair text-xs uppercase text-muted">
              <tr>
                <th className="py-3 pr-4">Lead</th>
                <th className="py-3 pr-4">Website &amp; Industry</th>
                <th className="py-3 pr-4">Audit Report</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-hair">
              {filtered.map((e) => {
                const rep = e.audit_report;
                return (
                  <tr
                    key={e.id}
                    onClick={() => {
                      setSelected(e);
                      setNotesDraft(e.admin_notes || '');
                    }}
                    className={`cursor-pointer transition-colors hover:bg-base/70 ${
                      selected?.id === e.id ? 'bg-accent/5' : ''
                    }`}
                  >
                    <td className="py-3 pr-4">
                      <p className="font-semibold text-primary">{e.name}</p>
                      <p className="text-xs text-muted">{e.email}</p>
                      <p className="text-xs text-muted">{e.country_code} {e.mobile}</p>
                    </td>
                    <td className="py-3 pr-4">
                      {e.website ? (
                        <a
                          href={e.website}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(ev) => ev.stopPropagation()}
                          className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                        >
                          {e.website} <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        <span className="text-xs text-muted">—</span>
                      )}
                      <p className="text-xs text-muted">
                        {e.industry || '—'} {e.sub_industry ? `· ${e.sub_industry}` : ''}
                      </p>
                      <p className="font-mono text-[11px] text-muted">{e.location || e.country_name}</p>
                    </td>
                    <td className="py-3 pr-4 text-xs" onClick={(ev) => ev.stopPropagation()}>
                      {rep ? (
                        <div className="space-y-1">
                          <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-2.5 py-0.5 font-semibold text-accent">
                            {rep.status === 'completed' && rep.overall_score !== null
                              ? `${rep.overall_score}/100`
                              : rep.status}
                          </span>
                          <p className="font-medium text-muted">
                            {rep.pages_crawled.toLocaleString()} pages crawled
                          </p>
                          {rep.status === 'running' && rep.progress && (
                            <p className="text-muted">
                              {rep.progress.discovered.toLocaleString()} discovered · {rep.progress.waiting.toLocaleString()} waiting
                            </p>
                          )}
                          {rep.status === 'completed' && (
                            <button
                              onClick={() => showReport(e)}
                              className="text-[11px] font-semibold text-accent hover:underline"
                            >
                              View summary
                            </button>
                          )}
                        </div>
                      ) : (
                        <span className="text-muted">Not started</span>
                      )}
                    </td>
                    <td className="py-3 pr-4" onClick={(ev) => ev.stopPropagation()}>
                      <select
                        value={e.status}
                        onChange={(ev) => {
                          const nextStatus = ev.target.value as AdminEnquiry['status'];
                          if (nextStatus !== e.status) {
                            setPendingAction({ type: 'status', enquiry: e, nextStatus });
                          }
                        }}
                        className="h-8 rounded-md border border-hair bg-base px-2 text-xs font-semibold text-primary"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 text-right" onClick={(ev) => ev.stopPropagation()}>
                      <button
                        onClick={() => setPendingAction({ type: 'delete', enquiry: e })}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-hair text-muted hover:border-red-500 hover:text-red-400"
                        aria-label="Delete enquiry"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-muted">
                    No matching enquiries found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="rounded-2xl border border-hair bg-card p-5">
          <h3 className="font-bold text-primary">Enquiry &amp; Audit Details</h3>
          {selected ? (
            <div className="mt-4 space-y-4 text-sm">
              <div>
                <p className="text-xs text-muted">Contact</p>
                <p className="font-semibold text-primary">{selected.name}</p>
                <p className="text-xs text-muted">{selected.designation || 'No designation'}</p>
                <p className="text-xs text-accent">{selected.email}</p>
                <p className="text-xs text-muted">{selected.country_code} {selected.mobile}</p>
                <p className="mt-1 font-mono text-[11px] text-muted">
                  IP: {selected.ip_address || '—'} · {selected.location || selected.country_name}
                </p>
              </div>

              {selected.website && (
                <div className="rounded-xl border border-hair bg-base p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                      <FileBarChart2 className="h-3.5 w-3.5 text-accent" />
                      Automated Audit Report
                    </span>
                    <span className="text-[11px] font-semibold uppercase text-accent">
                      {selected.audit_report?.status || 'Not started'}
                    </span>
                  </div>
                  {(selected.audit_report?.status === 'running' || selected.audit_report?.status === 'queued') && (
                    <div className="space-y-2 rounded-lg border border-hair bg-card p-3" role="status">
                      <div className="flex justify-between text-xs font-semibold text-primary">
                        <span>{selected.audit_report.status === 'queued' ? 'Waiting for worker' : 'Crawling website'}</span>
                        <span className="text-accent">Live</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-accent/15" aria-hidden="true">
                        <div
                          className={`h-full rounded-full bg-accent transition-[width] duration-500 ${!selected.audit_report.progress ? 'motion-safe:animate-pulse' : ''}`}
                          style={{ width: selected.audit_report.progress?.discovered
                            ? `${Math.min(100, selected.audit_report.progress.processed / selected.audit_report.progress.discovered * 100)}%`
                            : '33%' }}
                        />
                      </div>
                      {selected.audit_report.progress ? (
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                          <span>Processed {selected.audit_report.progress.processed.toLocaleString()}</span>
                          <span>Discovered {selected.audit_report.progress.discovered.toLocaleString()}</span>
                          <span>Waiting {selected.audit_report.progress.waiting.toLocaleString()}</span>
                          <span className="w-full">Based on URLs discovered so far</span>
                        </div>
                      ) : <p className="text-xs text-muted">Waiting for progress updates.</p>}
                    </div>
                  )}
                  {selected.audit_report?.status === 'completed' && (
                    <div className="grid grid-cols-2 gap-1.5 text-center text-[11px]">
                      <div className="rounded bg-card p-1.5">
                        <p className="text-muted">Overall</p>
                        <p className="font-bold text-accent">{selected.audit_report.overall_score ?? 'N/A'}</p>
                      </div>
                      <div className="rounded bg-card p-1.5">
                        <p className="text-muted">Tech</p>
                        <p className="font-bold text-primary">{selected.audit_report.technical_score ?? 'N/A'}</p>
                      </div>
                      <div className="rounded bg-card p-1.5">
                        <p className="text-muted">On-Page</p>
                        <p className="font-bold text-primary">{selected.audit_report.onpage_score ?? 'N/A'}</p>
                      </div>
                      <div className="rounded bg-card p-1.5">
                        <p className="text-muted">Server &amp; HTML Health</p>
                        <p className="font-bold text-primary">{selected.audit_report.performance_score ?? 'N/A'}</p>
                      </div>
                    </div>
                  )}
                  {selected.audit_report?.error_message && (
                    <p className="text-xs text-red-400">{selected.audit_report.error_message}</p>
                  )}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {selected.audit_report?.status === 'completed' && (
                      <button
                        onClick={() => showReport(selected)}
                        className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-md bg-accent px-2.5 text-xs font-semibold text-[#F8FAFC]"
                      >
                        <FileBarChart2 className="h-3.5 w-3.5" /> Summary
                      </button>
                    )}
                    {isSuperAdmin && selected.audit_report?.status === 'completed' && (
                      <button
                        disabled={Boolean(busy)}
                        onClick={() => showReport(selected, 'detailed')}
                        className="inline-flex h-8 items-center gap-1 rounded-md border border-hair px-2.5 text-xs font-semibold hover:border-accent"
                      >
                        Detailed report
                      </button>
                    )}
                    <button
                      onClick={() => handleRerunAudit(selected)}
                      disabled={runningAudit || selected.audit_report?.status === 'queued' || selected.audit_report?.status === 'running'}
                      className="inline-flex h-8 items-center justify-center gap-1 rounded-md border border-hair bg-card px-2.5 text-xs font-semibold text-primary hover:border-accent"
                    >
                      <RefreshCw className={`h-3.5 w-3.5 ${runningAudit ? 'animate-spin' : ''}`} />
                      Re-run
                    </button>
                  </div>
                </div>
              )}

              <div>
                <p className="text-xs text-muted">Submitted At</p>
                <p className="text-xs text-primary">{new Date(selected.created_at).toLocaleString()}</p>
              </div>
              {selected.message && (
                <div>
                  <p className="text-xs text-muted">Message</p>
                  <p className="rounded-md border border-hair bg-base p-2.5 text-xs text-primary">{selected.message}</p>
                </div>
              )}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted">Admin Follow-Up Notes</label>
                <textarea
                  rows={4}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  placeholder="Add audit call notes…"
                  className="w-full rounded-md border border-hair bg-base p-2.5 text-xs text-primary outline-none focus:border-accent"
                />
                <button
                  onClick={() => setPendingAction({ type: 'notes', enquiry: selected, notes: notesDraft })}
                  className="mt-2 h-9 w-full rounded-md bg-accent text-xs font-semibold text-[#F8FAFC]"
                >
                  Save Notes
                </button>
              </div>
            </div>
          ) : (
            <p className="mt-4 text-xs text-muted">
              Select an enquiry row from the table to inspect details, preview its automated audit report, and save follow-up notes.
            </p>
          )}
        </div>
      </div>

      {/* Report HTML Preview Modal */}
      <Dialog
        open={reportModalEnquiry !== null && (variant === 'summary' || isSuperAdmin)}
        onOpenChange={(open) => {
          if (!open) { setReportModalEnquiry(null); setPreview(''); }
        }}
      >
        <DialogContent className="max-h-[96vh] w-[96vw] max-w-5xl overflow-y-auto border-hair bg-card p-4 text-primary sm:p-6">
          <DialogHeader>
            <DialogTitle className="break-all pr-8 text-left text-primary">
              {variant === 'detailed' ? 'Detailed audit · Superadmin only' : 'Audit summary'}
              <span className="mt-1 block text-xs font-normal text-muted">{reportModalEnquiry?.website}</span>
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            {isSuperAdmin && (
              <div className="flex rounded-lg border border-hair p-1">
                {(['summary', 'detailed'] as const).map(kind => (
                  <button key={kind} aria-pressed={kind === variant} disabled={Boolean(busy)}
                    onClick={() => reportModalEnquiry && kind !== variant && showReport(reportModalEnquiry, kind)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold ${kind === variant ? 'bg-accent/15 text-accent' : 'text-muted'}`}>
                    {kind === 'summary' ? 'Summary' : 'Detailed report'}
                  </button>
                ))}
              </div>
            )}
            <button onClick={download} disabled={Boolean(busy)}
              className="ml-auto inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-bold text-[#20140d] disabled:opacity-60">
              <Download className="h-4 w-4" />
              {busy === 'downloading' ? 'Preparing PDF…' : busy === 'loading' ? 'Loading…' : 'Download PDF'}
            </button>
          </div>
          <div className="h-[70vh] w-full overflow-hidden rounded-lg border border-hair bg-white">
            <iframe
              title="Enquiry Audit Report Preview"
              sandbox=""
              srcDoc={preview}
              className="h-full w-full border-0"
            />
          </div>
        </DialogContent>
      </Dialog>

      <ConfirmActionDialog
        open={pendingAction !== null}
        onOpenChange={(open) => {
          if (!open) setPendingAction(null);
        }}
        title={
          pendingAction?.type === 'delete'
            ? 'Delete Enquiry'
            : pendingAction?.type === 'status'
              ? 'Update Enquiry Status'
              : 'Save Follow-Up Notes'
        }
        description={
          pendingAction?.type === 'delete'
            ? `Are you sure you want to permanently delete the enquiry from "${pendingAction.enquiry.name}" (${pendingAction.enquiry.email})? This action cannot be undone.`
            : pendingAction?.type === 'status'
              ? `Change status for "${pendingAction.enquiry.name}" from "${pendingAction.enquiry.status}" to "${pendingAction.nextStatus}"?`
              : `Save updated follow-up notes for "${pendingAction?.enquiry.name || ''}"?`
        }
        confirmLabel={
          pendingAction?.type === 'delete'
            ? 'Yes, Delete'
            : pendingAction?.type === 'status'
              ? 'Yes, Update Status'
              : 'Yes, Save Notes'
        }
        destructive={pendingAction?.type === 'delete'}
        loading={confirming}
        onConfirm={executePendingAction}
      />
    </div>
  );
}

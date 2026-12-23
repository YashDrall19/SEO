'use client';

import { useState } from 'react';
import { Edit2, Plus, Star, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useAppDispatch } from '@/store/hooks';
import {
  createAdminTestimonial,
  deleteAdminTestimonial,
  updateAdminTestimonial,
} from '@/store/slices/adminSlice';
import type { PublicTestimonial } from '@/store/slices/publicSlice';
import { ConfirmActionDialog } from '@/components/ui/confirm-action-dialog';

const inputClass =
  'h-10 w-full rounded-md border border-hair bg-base px-3 text-sm text-primary outline-none focus:border-accent';

type PendingTestimonialAction =
  | { type: 'edit'; id: string; payload: Omit<PublicTestimonial, 'id'> }
  | { type: 'delete'; item: PublicTestimonial }
  | null;

export function AdminTestimonialsTab({ items }: { items: PublicTestimonial[] }) {
  const dispatch = useAppDispatch();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [industry, setIndustry] = useState('');
  const [quote, setQuote] = useState('');
  const [rating, setRating] = useState(5);
  const [displayOrder, setDisplayOrder] = useState(1);
  const [isActive, setIsActive] = useState(true);

  const [pendingAction, setPendingAction] = useState<PendingTestimonialAction>(null);
  const [confirming, setConfirming] = useState(false);

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setRole('');
    setIndustry('');
    setQuote('');
    setRating(5);
    setDisplayOrder(items.length + 1);
    setIsActive(true);
  };

  const startEdit = (t: PublicTestimonial) => {
    setEditingId(t.id);
    setName(t.name);
    setRole(t.role);
    setIndustry(t.industry);
    setQuote(t.quote);
    setRating(t.rating);
    setDisplayOrder(t.display_order);
    setIsActive(t.is_active);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name,
      role,
      industry,
      quote,
      rating,
      display_order: displayOrder,
      is_active: isActive,
    };

    if (editingId) {
      setPendingAction({ type: 'edit', id: editingId, payload });
      return;
    }

    try {
      await dispatch(createAdminTestimonial(payload)).unwrap();
      toast.success('Testimonial added.');
      resetForm();
    } catch {
      toast.error('Unable to save testimonial.');
    }
  };

  const executePendingAction = async () => {
    if (!pendingAction) return;
    setConfirming(true);
    try {
      if (pendingAction.type === 'edit') {
        await dispatch(
          updateAdminTestimonial({ id: pendingAction.id, data: pendingAction.payload }),
        ).unwrap();
        toast.success('Testimonial updated.');
        resetForm();
      } else {
        await dispatch(deleteAdminTestimonial(pendingAction.item.id)).unwrap();
        if (editingId === pendingAction.item.id) resetForm();
        toast.success('Testimonial removed.');
      }
      setPendingAction(null);
    } catch {
      toast.error(
        pendingAction.type === 'edit'
          ? 'Unable to update testimonial.'
          : 'Unable to delete testimonial.',
      );
    } finally {
      setConfirming(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight text-primary">Testimonials Management</h2>
        <p className="text-sm text-muted">
          Create, edit, reorder, or hide client testimonials shown on the RankPilot home page.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-2xl border border-hair bg-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-primary">
            {editingId ? 'Edit Testimonial' : 'Add New Testimonial'}
          </h3>
          {editingId && (
            <button type="button" onClick={resetForm} className="text-xs font-semibold text-accent hover:underline">
              Cancel edit
            </button>
          )}
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Client name (e.g. Priya N.)" className={inputClass} />
          <input required value={role} onChange={(e) => setRole(e.target.value)} placeholder="Role (e.g. Head of Growth)" className={inputClass} />
          <input required value={industry} onChange={(e) => setIndustry(e.target.value)} placeholder="Industry (e.g. FinTech)" className={inputClass} />
        </div>
        <textarea
          required
          rows={3}
          value={quote}
          onChange={(e) => setQuote(e.target.value)}
          placeholder="Client testimonial quote…"
          className="w-full rounded-md border border-hair bg-base p-3 text-sm text-primary outline-none focus:border-accent"
        />
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 text-xs font-medium text-muted">
            Rating
            <input
              type="number"
              min={1}
              max={5}
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="h-9 w-16 rounded-md border border-hair bg-base px-2 text-sm text-primary"
            />
          </label>
          <label className="flex items-center gap-2 text-xs font-medium text-muted">
            Order
            <input
              type="number"
              min={0}
              value={displayOrder}
              onChange={(e) => setDisplayOrder(Number(e.target.value))}
              className="h-9 w-16 rounded-md border border-hair bg-base px-2 text-sm text-primary"
            />
          </label>
          <label className="flex items-center gap-2 text-xs font-medium text-primary">
            <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} className="accent-orange-500" />
            Active on website
          </label>
          <button
            type="submit"
            className="ml-auto inline-flex h-10 items-center gap-1.5 rounded-md bg-accent px-5 text-xs font-semibold text-[#F8FAFC]"
          >
            <Plus className="h-4 w-4" />
            {editingId ? 'Save Changes' : 'Add Testimonial'}
          </button>
        </div>
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((t) => (
          <div key={t.id} className="flex flex-col justify-between rounded-2xl border border-hair bg-card p-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 text-accent">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    t.is_active ? 'bg-accent/15 text-accent' : 'bg-base-2 text-muted'
                  }`}
                >
                  {t.is_active ? 'Active' : 'Hidden'} · #{t.display_order}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-primary">“{t.quote}”</p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-hair pt-3">
              <div>
                <p className="text-sm font-bold text-primary">{t.name}</p>
                <p className="text-xs text-muted">{t.role} · {t.industry}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => startEdit(t)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-hair text-muted hover:border-accent hover:text-accent"
                  aria-label="Edit testimonial"
                >
                  <Edit2 className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setPendingAction({ type: 'delete', item: t })}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-hair text-muted hover:border-red-500 hover:text-red-400"
                  aria-label="Delete testimonial"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ConfirmActionDialog
        open={pendingAction !== null}
        onOpenChange={(open) => {
          if (!open) setPendingAction(null);
        }}
        title={
          pendingAction?.type === 'delete'
            ? 'Delete Testimonial'
            : 'Save Testimonial Changes'
        }
        description={
          pendingAction?.type === 'delete'
            ? `Are you sure you want to permanently delete the testimonial from "${pendingAction.item.name}"? This action cannot be undone.`
            : `Are you sure you want to update "${pendingAction?.payload.name || ''}"'s testimonial on the website?`
        }
        confirmLabel={pendingAction?.type === 'delete' ? 'Yes, Delete' : 'Yes, Save Changes'}
        destructive={pendingAction?.type === 'delete'}
        loading={confirming}
        onConfirm={executePendingAction}
      />
    </div>
  );
}

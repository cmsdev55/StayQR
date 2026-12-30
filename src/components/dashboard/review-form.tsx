"use client";

import { useState, useTransition } from "react";
import { deleteReviewAction, saveReviewAction } from "@/app/dashboard/review/actions";
import { Button } from "@/components/ui/button";
import { useDialog } from "@/components/ui/dialog";
import { fieldClass, Input } from "@/components/ui/input";
import type { MyReview } from "@/lib/server/reviews";
import { cn } from "@/lib/utils";

const G2_URL = "https://www.g2.com/products/endureqr/reviews";
const STATUS: Record<MyReview["status"], string> = {
  pending: "Waiting for a quick check before it appears on endureqr.com.",
  approved: "Published on endureqr.com.",
  rejected: "Not published. Reply to any EndureQR email if you'd like to know why.",
};

function Stars({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <fieldset>
      <legend className="text-body-sm font-medium text-fg">Your rating</legend>
      <div className="mt-2 flex gap-1" role="radiogroup" aria-label="Rating out of 5">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
            onClick={() => onChange(n)}
            className={cn("grid size-10 place-items-center rounded-sm border border-line transition-colors hover:border-line-strong", n <= value ? "text-accent-text" : "text-fg-subtle")}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill={n <= value ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden>
              <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />
            </svg>
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function ReviewForm({ initial, defaultName }: { initial: MyReview | null; defaultName: string }) {
  const [rating, setRating] = useState(initial?.rating ?? 0);
  const [title, setTitle] = useState(initial?.title ?? "");
  const [body, setBody] = useState(initial?.body ?? "");
  const [displayName, setDisplayName] = useState(initial?.displayName ?? defaultName);
  const [role, setRole] = useState(initial?.role ?? "");
  const [consent, setConsent] = useState(!!initial);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState<MyReview["status"] | null>(initial?.status ?? null);
  const [justSent, setJustSent] = useState(false);
  const [busy, start] = useTransition();
  const dialog = useDialog();

  const submit = () =>
    start(async () => {
      setError(null);
      const r = await saveReviewAction({ rating, title, body, displayName, role, consent });
      if (!r.ok) return setError(r.error);
      setSaved("pending");
      setJustSent(true);
    });

  if (justSent)
    return (
      <section className="mt-6 rounded-md border border-line bg-bg-raised p-5 sm:p-6" role="status">
        <h2 className="font-semibold text-fg">Thank you for your review</h2>
        <p className="mt-1 text-fg-muted">We check every review for spam before it goes on endureqr.com, usually within a day or two. We publish low ratings as well as high ones.</p>
        <p className="mt-4 text-fg-muted">Have one more minute? A review on G2 also helps other small businesses find EndureQR.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a href={G2_URL} target="_blank" rel="noopener" className="inline-flex h-10 items-center rounded-sm border border-line px-4 font-medium text-fg hover:bg-glass-strong">Review us on G2</a>
          <Button size="sm" variant="ghost" onClick={() => setJustSent(false)}>Edit my review</Button>
        </div>
      </section>
    );

  return (
    <section className="mt-6 rounded-md border border-line bg-bg-raised p-5 sm:p-6" aria-label="Review form">
      {saved && <p className="mb-5 rounded-sm border border-line bg-glass-strong px-3 py-2 text-body-sm text-fg-muted">{STATUS[saved]} Saving changes sends it for a quick check again.</p>}
      <div className="grid gap-5">
        <Stars value={rating} onChange={setRating} />
        <Input size="sm" label="Headline" value={title} maxLength={80} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Finally, QR codes that don't expire" />
        <div className="flex flex-col gap-2">
          <label htmlFor="review-body" className="text-body-sm font-medium text-fg">Your review</label>
          <textarea
            id="review-body"
            value={body}
            maxLength={1000}
            rows={6}
            onChange={(e) => setBody(e.target.value)}
            placeholder="What do you use EndureQR for? What works well, and what could be better?"
            className={cn(fieldClass, "px-3 py-2.5 text-body-sm")}
          />
          <p className="text-body-sm text-fg-subtle">{body.trim().length} / 1,000 characters (at least 20). No links, please.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input size="sm" label="Name to show" value={displayName} maxLength={40} onChange={(e) => setDisplayName(e.target.value)} hint="A first name is fine." />
          <Input size="sm" label="Role or business (optional)" value={role} maxLength={60} onChange={(e) => setRole(e.target.value)} placeholder="e.g. Café owner" hint="Please leave out your city or address." />
        </div>
        <label className="flex items-start gap-3 text-body-sm text-fg-muted">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 size-4 accent-accent" />
          <span>EndureQR may show this review, with the name and role above, on endureqr.com. My review is honest and about my own experience.</span>
        </label>
        {error && <p className="text-body-sm text-danger" role="alert">{error}</p>}
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" disabled={busy || !rating} onClick={submit}>{busy ? "Sending" : initial ? "Save changes" : "Send review"}</Button>
          {initial && (
            <Button size="sm" variant="ghost" disabled={busy} onClick={async () => {
              const ok = await dialog.confirm({ title: "Delete your review?", body: "It disappears from endureqr.com straight away.", confirmLabel: "Delete review", danger: true });
              if (!ok) return;
              start(async () => {
                await deleteReviewAction();
                location.reload();
              });
            }}>Delete review</Button>
          )}
        </div>
      </div>
    </section>
  );
}

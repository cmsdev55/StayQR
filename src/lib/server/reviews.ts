import "server-only";
import { db } from "./db";

/**
 * On-site customer reviews. Anyone who has paid (or has a plan now) may write one; it shows on the site after an admin
 * approves it. Approval is for spam, abuse and personal data only: honest low ratings are published too.
 */

export type ReviewStatus = "pending" | "approved" | "rejected";
export type ReviewInput = { rating: number; title: string; body: string; displayName: string; role: string; consent: boolean };
export type MyReview = { rating: number; title: string; body: string; displayName: string; role: string; status: ReviewStatus; updatedAt: string };
export type PublicReview = { id: string; rating: number; title: string; body: string; displayName: string; role: string | null; plan: string | null; date: string };
export type AdminReview = PublicReview & { status: ReviewStatus; email: string; userId: string; createdAt: string; updatedAt: string };

export class ReviewError extends Error {}

const clean = (s: unknown, max: number) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, max);
// keep the paragraphs someone wrote, but no runs of blank lines
const cleanBody = (s: unknown) => String(s ?? "").replace(/\r/g, "").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();

/** The plan a reviewer has now, or the last one they paid for; null if they never paid. */
export async function reviewerPlan(userId: string): Promise<string | null> {
  const sql = db();
  const [now] = await sql<{ plan: string }[]>`select plan from public.plan_of(${userId})`;
  if (now) return now.plan;
  const [paid] = await sql<{ plan: string }[]>`
    select s.plan from public.subscriptions s
     where s.user_id = ${userId} and exists (select 1 from public.invoices i where i.user_id = ${userId} and i.status = 'paid' and i.total_cents > 0)
     order by s.updated_at desc limit 1`;
  return paid?.plan ?? null;
}

export async function myReview(userId: string): Promise<MyReview | null> {
  const [r] = await db()<{ rating: number; title: string; body: string; display_name: string; role: string | null; status: ReviewStatus; updated_at: Date }[]>`
    select rating, title, body, display_name, role, status, updated_at from public.reviews where user_id = ${userId}`;
  return r ? { rating: r.rating, title: r.title, body: r.body, displayName: r.display_name, role: r.role ?? "", status: r.status, updatedAt: r.updated_at.toISOString() } : null;
}

/** Create or replace this account's review. An edit goes back to "pending" so the published text is always approved. */
export async function saveReview(userId: string, input: ReviewInput) {
  const plan = await reviewerPlan(userId);
  if (!plan) throw new ReviewError("Reviews are open to EndureQR Pro and Lifetime customers.");
  const rating = Math.round(Number(input.rating));
  const title = clean(input.title, 80);
  const body = cleanBody(input.body);
  const displayName = clean(input.displayName, 40);
  const role = clean(input.role, 60);
  if (!(rating >= 1 && rating <= 5)) throw new ReviewError("Choose a rating from 1 to 5 stars.");
  if (title.length < 3) throw new ReviewError("Add a short headline (at least 3 characters).");
  if (body.length < 20) throw new ReviewError("Write at least 20 characters about your experience.");
  if (body.length > 1000) throw new ReviewError("Keep the review to 1,000 characters or fewer.");
  if (displayName.length < 2) throw new ReviewError("Add the name to show with your review.");
  if (!input.consent) throw new ReviewError("Tick the box so we may show your review on endureqr.com.");
  if (/https?:\/\/|www\./i.test(`${title} ${body} ${role}`)) throw new ReviewError("Please leave links out of the review.");
  await db()`
    insert into public.reviews (user_id, rating, title, body, display_name, role, plan)
    values (${userId}, ${rating}, ${title}, ${body}, ${displayName}, ${role || null}, ${plan})
    on conflict (user_id) do update set rating = excluded.rating, title = excluded.title, body = excluded.body,
      display_name = excluded.display_name, role = excluded.role, plan = excluded.plan,
      status = 'pending', approved_at = null, updated_at = now()`;
}

export async function deleteMyReview(userId: string) {
  await db()`delete from public.reviews where user_id = ${userId}`;
}

type Row = { id: string; rating: number; title: string; body: string; display_name: string; role: string | null; plan: string | null; approved_at: Date | null; created_at: Date };
const toPublic = (r: Row): PublicReview => ({
  id: r.id, rating: r.rating, title: r.title, body: r.body, displayName: r.display_name, role: r.role, plan: r.plan,
  date: (r.approved_at ?? r.created_at).toISOString(),
});

/**
 * Approved reviews, newest first, for public pages. Never throws: a page must still build if the database is
 * unreachable (or the reviews table isn't there yet), it just shows no reviews.
 */
export async function publicReviews(limit = 6): Promise<{ reviews: PublicReview[]; count: number; average: number | null }> {
  try {
    const sql = db();
    const [rows, [agg]] = await Promise.all([
      sql<Row[]>`select id, rating, title, body, display_name, role, plan, approved_at, created_at from public.reviews where status = 'approved' order by approved_at desc nulls last limit ${limit}`,
      sql<{ n: number; avg: string | null }[]>`select count(*)::int as n, avg(rating)::numeric(3,2)::text as avg from public.reviews where status = 'approved'`,
    ]);
    return { reviews: rows.map(toPublic), count: agg.n, average: agg.avg ? Number(agg.avg) : null };
  } catch (e) {
    console.error("public reviews unavailable", (e as Error).message);
    return { reviews: [], count: 0, average: null };
  }
}

export async function adminReviews(status: ReviewStatus | "all" = "all"): Promise<AdminReview[]> {
  const rows = await db()<(Row & { status: ReviewStatus; email: string; user_id: string; updated_at: Date })[]>`
    select r.id, r.rating, r.title, r.body, r.display_name, r.role, r.plan, r.approved_at, r.created_at, r.updated_at, r.status, r.user_id, p.email
      from public.reviews r join public.profiles p on p.id = r.user_id
     where ${status} = 'all' or r.status = ${status}
     order by case r.status when 'pending' then 0 else 1 end, r.updated_at desc`;
  return rows.map((r) => ({ ...toPublic(r), status: r.status, email: r.email, userId: r.user_id, createdAt: r.created_at.toISOString(), updatedAt: r.updated_at.toISOString() }));
}

export async function setReviewStatus(id: string, status: ReviewStatus) {
  const [r] = await db()<{ user_id: string; email: string }[]>`
    update public.reviews r set status = ${status}, approved_at = case when ${status} = 'approved' then now() else null end, updated_at = now()
      from public.profiles p where r.id = ${id} and p.id = r.user_id returning r.user_id, p.email`;
  return r ?? null;
}

export async function deleteReview(id: string) {
  const [r] = await db()<{ user_id: string; email: string }[]>`
    delete from public.reviews r using public.profiles p where r.id = ${id} and p.id = r.user_id returning r.user_id, p.email`;
  return r ?? null;
}

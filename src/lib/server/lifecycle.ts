import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { PRO } from "@/content/plans";
import { db } from "./db";
import { type PaidPlan, renewalReminderEmail, reviewRequestEmail, thanksEmail } from "./email";
import { env } from "./env";

/**
 * Customer emails that go out on their own: a thank-you after buying, one review request about two weeks later, and a
 * reminder before every Pro renewal. public.email_log makes each send happen at most once per (user, kind, ref).
 */

type Kind = "thanks" | "review_request" | "renewal_reminder";

/** Days after the first payment before we ask for a review. */
export const REVIEW_AFTER_DAYS = 14;
/** How far ahead of a renewal the reminder goes out. */
const REMIND_DAYS = { "pro-monthly": 3, "pro-yearly": 7 } as const;
/** Resend's free plan allows 100 emails a day; leave room for sign-up and password emails. */
const MAX_PER_RUN = 60;

/**
 * Claim the send in email_log first, then send; if sending fails the claim is removed so the next run tries again.
 * Returns false when this email already went out.
 */
async function once(userId: string, kind: Kind, ref: string, send: () => Promise<void>) {
  const sql = db();
  const claimed = await sql`insert into public.email_log (user_id, kind, ref) values (${userId}, ${kind}, ${ref}) on conflict do nothing returning id`;
  if (!claimed.length) return false;
  try {
    await send();
    return true;
  } catch (e) {
    await sql`delete from public.email_log where user_id = ${userId} and kind = ${kind} and ref = ${ref}`;
    throw e;
  }
}

// ── Unsubscribe links ───────────────────────────────────────────────────────
// "<user id>.<HMAC>": works without logging in and can't be guessed for someone else. Keyed on CRON_SECRET, which
// production always has; without it no unsubscribe link can be made, so review requests aren't sent.

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const sign = (userId: string) => createHmac("sha256", `unsubscribe:${env.cronSecret}`).update(userId).digest("base64url");

export function unsubscribeLinks(userId: string) {
  if (!env.cronSecret) return null;
  const t = `${userId}.${sign(userId)}`;
  return { url: `${env.siteUrl}/email/unsubscribe?t=${t}`, oneClickUrl: `${env.siteUrl}/api/email/unsubscribe?t=${t}` };
}

/** The user id a token was made for, or null if it isn't a valid token. */
export function userFromUnsubscribeToken(token: unknown): string | null {
  if (!env.cronSecret || typeof token !== "string") return null;
  const [id, mac] = token.split(".");
  if (!id || !mac || !UUID.test(id)) return null;
  const want = Buffer.from(sign(id));
  const got = Buffer.from(mac);
  return want.length === got.length && timingSafeEqual(want, got) ? id : null;
}

export async function unsubscribe(userId: string) {
  await db()`update public.profiles set marketing_opt_out_at = coalesce(marketing_opt_out_at, now()) where id = ${userId}`;
}

// ── Thank-you (called from the Polar webhook) ───────────────────────────────

/**
 * Thank a customer for a new purchase. ref is the subscription id (so renewals and plan switches never send a second
 * one) or the Lifetime order id. Never throws: a failed email must not make Polar retry the payment webhook.
 */
export async function sendThanks(userId: string, plan: PaidPlan, ref: string) {
  try {
    const [p] = await db()<{ email: string; name: string | null }[]>`select email, name from public.profiles where id = ${userId} and suspended_at is null`;
    if (!p) return;
    await once(userId, "thanks", ref, () => thanksEmail(p.email, plan, p.name));
  } catch (e) {
    console.error("thank-you email failed", userId, ref, e);
  }
}

// ── Daily run (cron) ────────────────────────────────────────────────────────

const money = (cents: number, currency: string) => {
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(cents / 100);
  } catch {
    return `${(cents / 100).toFixed(2)} ${currency}`;
  }
};

const day = (d: Date, timeZone: string) => {
  try {
    return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone }).format(d);
  } catch {
    return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(d);
  }
};

/** Pro subscriptions renewing within their reminder window. One reminder per renewal date. */
async function renewalReminders(budget: number) {
  const sql = db();
  const due = await sql<{ id: string; user_id: string; plan: "pro-monthly" | "pro-yearly"; renews_at: Date; email: string; name: string | null; timezone: string }[]>`
    select s.id, s.user_id, s.plan, s.renews_at, p.email, p.name, p.timezone
      from public.subscriptions s
      join public.profiles p on p.id = s.user_id
     where s.status = 'active' and p.suspended_at is null and s.renews_at > now()
       and s.renews_at <= now() + case s.plan when 'pro-yearly' then make_interval(days => ${REMIND_DAYS["pro-yearly"]}) else make_interval(days => ${REMIND_DAYS["pro-monthly"]}) end
     order by s.renews_at
     limit ${budget}`;
  let sent = 0;
  for (const s of due) {
    // the plan's list price: a past invoice can be a prorated switch or include a one-off discount
    const amount = `${money(Math.round((s.plan === "pro-yearly" ? PRO.yearly : PRO.monthly) * 100), "USD")} plus any tax that applies`;
    const ref = `${s.id}:${s.renews_at.toISOString().slice(0, 10)}`;
    try {
      if (await once(s.user_id, "renewal_reminder", ref, () => renewalReminderEmail(s.email, { plan: s.plan, date: day(s.renews_at, s.timezone), amount }, s.name))) sent++;
    } catch (e) {
      console.error("renewal reminder failed", s.id, e);
    }
  }
  return sent;
}

/** Paying customers whose first payment was REVIEW_AFTER_DAYS ago, who haven't reviewed, been asked, or opted out. */
async function reviewRequests(budget: number) {
  const sql = db();
  const due = await sql<{ id: string; email: string; name: string | null; plan: PaidPlan }[]>`
    select p.id, p.email, p.name, x.plan
      from public.profiles p
     cross join lateral public.plan_of(p.id) x
     where p.suspended_at is null and p.marketing_opt_out_at is null
       and x.status in ('active', 'on_trial', 'cancelled')
       and not exists (select 1 from public.reviews r where r.user_id = p.id)
       and not exists (select 1 from public.email_log l where l.user_id = p.id and l.kind = 'review_request')
       and (select min(i.created_at) from public.invoices i where i.user_id = p.id and i.status = 'paid' and i.total_cents > 0)
           <= now() - make_interval(days => ${REVIEW_AFTER_DAYS})
     order by p.created_at
     limit ${budget}`;
  let sent = 0;
  for (const u of due) {
    const links = unsubscribeLinks(u.id);
    if (!links) break;
    try {
      if (await once(u.id, "review_request", "", () => reviewRequestEmail(u.email, u.plan, links, u.name))) sent++;
    } catch (e) {
      console.error("review request failed", u.id, e);
    }
  }
  return sent;
}

/** One daily pass. Renewal reminders go first: they're time-sensitive, a review request can wait a day. */
export async function runLifecycle() {
  const reminders = await renewalReminders(MAX_PER_RUN);
  const reviews = await reviewRequests(Math.max(0, MAX_PER_RUN - reminders));
  return { reminders, reviews };
}

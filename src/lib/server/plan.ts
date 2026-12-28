import "server-only";
import { cache } from "react";
import { FREE_CARDS, FREE_DYNAMIC_CODES } from "@/content/plans";
import type { BillingSource, Plan } from "@/lib/dashboard-types";
import { db } from "./db";

type Row = { tier: "pro" | "lifetime"; plan: Plan["plan"]; status: string; renews_at: Date | null; ends_at: Date | null; subscription_id: string | null };

/** In-app purchases (db/migrations/0004_mobile.sql) carry "app_store:" or "play_store:" ids; everything else is the web. */
const sourceOf = (id: string | null): BillingSource => (id?.startsWith("app_store:") ? "app_store" : id?.startsWith("play_store:") ? "play_store" : "web");

/** What this user may do right now (one SQL function decides: public.plan_of). */
export const getPlan = cache(async (userId: string): Promise<Plan> => {
  const sql = db();
  const [p] = await sql<Row[]>`select tier, plan, status, renews_at, ends_at, subscription_id from public.plan_of(${userId})`;
  if (p) return { tier: p.tier, plan: p.plan, status: p.status, renewsAt: p.renews_at?.toISOString() ?? null, endsAt: p.ends_at?.toISOString() ?? null, pro: true, canEdit: true, canCreate: true, canEditCards: true, canCreateCard: true, lapsed: false, source: sourceOf(p.subscription_id) };
  // no current plan: did they ever have one (on the web or in an app store)? And how much of the free allowance is used?
  const [[last], [{ n, cards }]] = await Promise.all([
    sql<{ ends_at: Date | null; plan: Plan["plan"] }[]>`
      select ends_at, plan from (
        select coalesce(ends_at, updated_at) as ends_at, plan from public.subscriptions where user_id = ${userId}
        union all
        select coalesce(ends_at, updated_at), plan from public.store_subscriptions where user_id = ${userId}
      ) x order by ends_at desc limit 1`,
    // business cards have their own free allowance, so they don't use up the free dynamic code
    sql<{ n: number; cards: number }[]>`select count(*) filter (where not design ? 'card')::int as n, count(*) filter (where design ? 'card')::int as cards from public.codes where user_id = ${userId}`,
  ]);
  return {
    tier: "free",
    plan: last?.plan ?? null,
    status: last ? "expired" : null,
    renewsAt: null,
    endsAt: last?.ends_at?.toISOString() ?? null,
    pro: false,
    canEdit: n <= FREE_DYNAMIC_CODES,
    canCreate: n < FREE_DYNAMIC_CODES,
    canEditCards: cards <= FREE_CARDS,
    canCreateCard: cards < FREE_CARDS,
    lapsed: !!last,
    source: null,
  };
});

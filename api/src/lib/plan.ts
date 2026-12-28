import { db } from "../db.js";
import { ApiError } from "./http.js";

/** From stayqr src/content/plans.ts: keep in step with the website. */
export const FREE_DYNAMIC_CODES = 1;
export const FREE_CARDS = 1;
export const PRICES_USD = { "pro-monthly": 3.99, "pro-yearly": 29, lifetime: 79 } as const;

export type PlanKey = "pro-monthly" | "pro-yearly" | "lifetime";
export type BillingSource = "web" | "app_store" | "play_store";

export type Plan = {
  tier: "free" | "pro" | "lifetime";
  plan: PlanKey | null;
  status: string | null;
  renewsAt: string | null;
  endsAt: string | null;
  /** Where the current plan was bought, so the app knows where it can be managed. */
  source: BillingSource | null;
  manageUrl: string | null;
  pro: boolean;
  canEdit: boolean;
  canCreate: boolean;
  canEditCards: boolean;
  canCreateCard: boolean;
  lapsed: boolean;
  usage: { codes: number; cards: number; freeCodes: number; freeCards: number };
};

const MANAGE: Record<BillingSource, string> = {
  web: "https://endureqr.com/dashboard/billing",
  app_store: "https://apps.apple.com/account/subscriptions",
  play_store: "https://play.google.com/store/account/subscriptions",
};

const sourceOf = (subscriptionId: string | null): BillingSource => {
  if (subscriptionId?.startsWith("app_store:")) return "app_store";
  if (subscriptionId?.startsWith("play_store:")) return "play_store";
  return "web"; // Polar subscription, or a Lifetime order (subscription_id null)
};

/** What this user may do right now. public.plan_of decides paid access, exactly as on the website. */
export async function getPlan(userId: string): Promise<Plan> {
  const sql = db();
  const [[p], [usage]] = await Promise.all([
    sql<{ tier: "pro" | "lifetime"; plan: PlanKey; status: string; renews_at: Date | null; ends_at: Date | null; subscription_id: string | null }[]>`
      select tier, plan, status, renews_at, ends_at, subscription_id from public.plan_of(${userId})`,
    // business cards have their own free allowance, so they don't use up the free dynamic code
    sql<{ n: number; cards: number }[]>`
      select count(*) filter (where not design ? 'card')::int as n, count(*) filter (where design ? 'card')::int as cards
        from public.codes where user_id = ${userId}`,
  ]);
  const used = { codes: usage.n, cards: usage.cards, freeCodes: FREE_DYNAMIC_CODES, freeCards: FREE_CARDS };
  if (p) {
    const source = sourceOf(p.subscription_id);
    return {
      tier: p.tier, plan: p.plan, status: p.status, renewsAt: p.renews_at?.toISOString() ?? null, endsAt: p.ends_at?.toISOString() ?? null,
      source, manageUrl: p.tier === "lifetime" && source === "web" ? null : MANAGE[source],
      pro: true, canEdit: true, canCreate: true, canEditCards: true, canCreateCard: true, lapsed: false, usage: used,
    };
  }
  // no current plan: did they ever have one, on the web or in a store?
  const [last] = await sql<{ ends_at: Date | null; plan: PlanKey }[]>`
    select ends_at, plan from (
      select coalesce(ends_at, updated_at) as ends_at, plan from public.subscriptions where user_id = ${userId}
      union all
      select coalesce(ends_at, updated_at), plan from public.store_subscriptions where user_id = ${userId}
    ) x order by ends_at desc limit 1`;
  return {
    tier: "free", plan: last?.plan ?? null, status: last ? "expired" : null, renewsAt: null, endsAt: last?.ends_at?.toISOString() ?? null,
    source: null, manageUrl: null, pro: false,
    canEdit: usage.n <= FREE_DYNAMIC_CODES,
    canCreate: usage.n < FREE_DYNAMIC_CODES,
    canEditCards: usage.cards <= FREE_CARDS,
    canCreateCard: usage.cards < FREE_CARDS,
    lapsed: !!last,
    usage: used,
  };
}

const FREE_LIMIT = `The free plan includes ${FREE_DYNAMIC_CODES} dynamic code. Upgrade to Pro for unlimited codes.`;
const FREE_CARD_LIMIT = `The free plan includes ${FREE_CARDS} business card. Upgrade to Pro for unlimited cards.`;

/** Same rules as the website's dashboard: "edit" an existing code, "create" a new one, "pro" for folders and bulk. */
export async function allow(userId: string, need: "edit" | "create" | "pro", kind: "code" | "card" = "code") {
  const plan = await getPlan(userId);
  const upgrade = (message: string) => new ApiError(403, plan.lapsed ? "plan_ended" : "upgrade_required", message);
  if (need === "pro" && !plan.pro) throw upgrade(plan.lapsed ? "Your plan has ended. Resume a plan to use folders and bulk create." : "Folders and bulk create are part of Pro.");
  const [canCreate, canEdit, limit] = kind === "card" ? [plan.canCreateCard, plan.canEditCards, FREE_CARD_LIMIT] : [plan.canCreate, plan.canEdit, FREE_LIMIT];
  if (need === "create" && !canCreate) throw upgrade(plan.lapsed ? "Your plan has ended. Your codes keep working; resume a plan to add more." : limit);
  if (!canEdit) throw upgrade(plan.lapsed ? "Your plan has ended. Your codes keep working; resume a plan to edit them." : limit);
  return plan;
}
export const limitMessage = (kind: "code" | "card") => (kind === "card" ? FREE_CARD_LIMIT : FREE_LIMIT);

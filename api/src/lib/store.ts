import { createHash } from "node:crypto";
import { db } from "../db.js";
import type { PlanKey } from "./plan.js";

/**
 * RevenueCat webhook → public.store_subscriptions. The app calls Purchases.logIn(<profile id>) after sign-in, so
 * app_user_id is our user id. plan_of() reads this table, so a store purchase unlocks Pro on the website as well.
 * https://www.revenuecat.com/docs/integrations/webhooks/event-types-and-fields
 */
type RcEvent = {
  id: string;
  type: string;
  app_user_id?: string;
  original_app_user_id?: string;
  aliases?: string[];
  product_id?: string;
  store?: string;
  environment?: "SANDBOX" | "PRODUCTION";
  original_transaction_id?: string;
  transaction_id?: string;
  expiration_at_ms?: number | null;
  event_timestamp_ms?: number;
  cancel_reason?: string;
  transferred_from?: string[];
  transferred_to?: string[];
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const STORES: Record<string, "app_store" | "play_store"> = { APP_STORE: "app_store", PLAY_STORE: "play_store" };

/** Product ids are set in App Store Connect / Play Console; any id containing month, year/annual or life maps here. */
export function planForProduct(productId: string): PlanKey | null {
  const p = productId.toLowerCase();
  if (/life/.test(p)) return "lifetime";
  if (/year|annual/.test(p)) return "pro-yearly";
  if (/month/.test(p)) return "pro-monthly";
  return null;
}

const userOf = (e: RcEvent) => [e.app_user_id, e.original_app_user_id, ...(e.aliases ?? [])].find((v): v is string => !!v && UUID.test(v)) ?? null;

export async function handleRevenueCat(payload: { event?: RcEvent }): Promise<string> {
  const e = payload.event;
  if (!e?.id || !e.type) return "ignored: no event";
  const sql = db();
  const eventId = "rc:" + createHash("sha256").update(e.id).digest("hex");
  const [fresh] = await sql<{ id: string }[]>`
    insert into public.webhook_events (id, event_name, payload) values (${eventId}, ${"revenuecat." + e.type}, ${sql.json(payload as never)})
    on conflict (id) do nothing returning id`;
  if (!fresh) return "duplicate";

  const done = async (note: string) => {
    await sql`update public.webhook_events set processed_at = now(), error = ${note.startsWith("ignored") ? note : null} where id = ${eventId}`;
    return note;
  };

  if (e.type === "TEST") return done("ignored: test event");

  if (e.type === "TRANSFER") {
    // purchases moved to another account (restore on a different sign-in)
    const to = e.transferred_to?.find((v) => UUID.test(v));
    const from = (e.transferred_from ?? []).filter((v) => UUID.test(v));
    if (!to || !from.length) return done("ignored: transfer without our user ids");
    const [exists] = await sql`select 1 from public.profiles where id = ${to}`;
    if (!exists) return done("ignored: transfer to unknown user");
    await sql`update public.store_subscriptions set user_id = ${to}, updated_at = now() where user_id = any(${from}::uuid[])`;
    return done("transferred");
  }

  const store = e.store ? STORES[e.store] : undefined;
  if (!store) return done(`ignored: store ${e.store ?? "none"}`);
  const userId = userOf(e);
  if (!userId) return done("ignored: anonymous app user");
  const [profile] = await sql`select 1 from public.profiles where id = ${userId}`;
  if (!profile) return done("ignored: unknown user");
  const plan = e.product_id ? planForProduct(e.product_id) : null;
  if (!plan) return done(`ignored: unknown product ${e.product_id ?? ""}`);
  const txn = e.original_transaction_id ?? e.transaction_id;
  if (!txn) return done("ignored: no transaction id");

  const expires = e.expiration_at_ms ? new Date(e.expiration_at_ms) : null;
  const at = new Date(e.event_timestamp_ms ?? Date.now());
  let status: "active" | "past_due" | "cancelled" | "expired";
  let renews: Date | null = null;
  let ends: Date | null = null;
  switch (e.type) {
    case "INITIAL_PURCHASE":
    case "RENEWAL":
    case "UNCANCELLATION":
    case "NON_RENEWING_PURCHASE":
    case "SUBSCRIPTION_EXTENDED":
    case "TEMPORARY_ENTITLEMENT_GRANT":
      status = "active";
      renews = plan === "lifetime" ? null : expires;
      break;
    case "BILLING_ISSUE":
      status = "past_due"; // the store retries during its grace period
      renews = expires;
      break;
    case "CANCELLATION":
    case "SUBSCRIPTION_PAUSED":
      // a refund ends access at once; otherwise it runs to the end of the paid period
      if (e.cancel_reason === "CUSTOMER_SUPPORT" || plan === "lifetime") { status = "expired"; ends = new Date(); }
      else { status = "cancelled"; ends = expires; }
      break;
    case "EXPIRATION":
      status = "expired";
      ends = expires ?? new Date();
      break;
    default:
      return done(`ignored: ${e.type}`); // PRODUCT_CHANGE takes effect with the next RENEWAL, which carries the new product
  }

  await sql`
    insert into public.store_subscriptions (id, user_id, store, product_id, plan, status, renews_at, ends_at, sandbox, event_at, updated_at)
    values (${`${store}:${txn}`}, ${userId}, ${store}, ${e.product_id!}, ${plan}, ${status}, ${renews}, ${ends}, ${e.environment === "SANDBOX"}, ${at}, now())
    on conflict (id) do update set user_id = excluded.user_id, product_id = excluded.product_id, plan = excluded.plan, status = excluded.status,
      renews_at = excluded.renews_at, ends_at = excluded.ends_at, event_at = excluded.event_at, updated_at = now()
    where store_subscriptions.event_at <= excluded.event_at`;
  return done(`${e.type} → ${status}`);
}

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { endSession, getUser, requireUser } from "@/lib/server/auth";
import { cancelSubscription, portalUrl, resumeSubscription, switchPlan } from "@/lib/server/billing";
import { FREE_CARDS, FREE_DYNAMIC_CODES } from "@/content/plans";
import * as codes from "@/lib/server/codes";
import { db } from "@/lib/server/db";
import { getPlan } from "@/lib/server/plan";
import { STORE_NAME } from "@/lib/dashboard-types";
import { dbZone } from "@/lib/server/timezone";

export type Result<T = undefined> = { ok: true; data?: T } | { ok: false; error: string };

const FREE_LIMIT = `The free plan includes ${FREE_DYNAMIC_CODES} dynamic code. Upgrade to Pro for unlimited codes.`;
const FREE_CARD_LIMIT = `The free plan includes ${FREE_CARDS} business card. Upgrade to Pro for unlimited cards.`;

/**
 * Signed in and allowed to do this; anything else becomes a friendly error. "edit" covers existing codes, "create" a
 * new one (free accounts get FREE_DYNAMIC_CODES), "pro" folders and bulk create.
 */
async function editor(need: "edit" | "create" | "pro" = "edit", kind: "code" | "card" = "code") {
  const user = await requireUser();
  const plan = await getPlan(user.id);
  if (need === "pro" && !plan.pro) throw new codes.InputError(plan.lapsed ? "Your plan has ended. Resume a plan to use folders and bulk create." : "Folders and bulk create are part of Pro.");
  const [canCreate, canEdit, limit] = kind === "card" ? [plan.canCreateCard, plan.canEditCards, FREE_CARD_LIMIT] : [plan.canCreate, plan.canEdit, FREE_LIMIT];
  if (need === "create" && !canCreate) throw new codes.InputError(plan.lapsed ? "Your plan has ended. Your codes keep working; resume a plan to add more." : limit);
  if (!canEdit) throw new codes.InputError(plan.lapsed ? "Your plan has ended. Your codes keep working; resume a plan to edit them." : limit);
  return { user, plan };
}

async function attempt<T>(fn: () => Promise<T>): Promise<Result<T>> {
  try {
    return { ok: true, data: await fn() };
  } catch (e) {
    if (e instanceof codes.InputError) return { ok: false, error: e.message };
    if ((e as { digest?: string }).digest?.startsWith("NEXT_REDIRECT")) throw e;
    console.error(e);
    return { ok: false, error: "Something went wrong on our side. Please try again." };
  }
}

// ── Codes ────────────────────────────────────────────────────────────────

export async function saveCodeAction(id: string | null, input: codes.CodeInput): Promise<Result<string>> {
  return attempt(async () => {
    const kind = input.card ? "card" : "code";
    const { user, plan } = await editor(id ? "edit" : "create", kind);
    if (id) await codes.updateCode(user.id, id, input);
    const savedId = id ?? (await codes.createCode(user.id, input));
    if (!id && !plan.pro) {
      // two free creates racing: keep the first, undo the extra
      const [{ n }] = await db()<{ n: number }[]>`
        select count(*)::int as n from public.codes where user_id = ${user.id} and (design ? 'card') = ${kind === "card"}`;
      if (n > (kind === "card" ? FREE_CARDS : FREE_DYNAMIC_CODES)) {
        await codes.deleteCode(user.id, savedId);
        throw new codes.InputError(kind === "card" ? FREE_CARD_LIMIT : FREE_LIMIT);
      }
    }
    revalidatePath("/dashboard", "layout");
    return savedId;
  });
}

export async function deleteCodeAction(id: string): Promise<Result> {
  return attempt(async () => {
    const user = await requireUser();
    await codes.deleteCode(user.id, id);
    revalidatePath("/dashboard", "layout");
    return undefined;
  });
}

export async function createFolderAction(name: string): Promise<Result<string>> {
  return attempt(async () => {
    const id = await codes.createFolder((await editor("pro")).user.id, name);
    revalidatePath("/dashboard", "layout");
    return id;
  });
}

export async function renameFolderAction(id: string, name: string): Promise<Result> {
  return attempt(async () => {
    await codes.renameFolder((await editor("pro")).user.id, id, name);
    revalidatePath("/dashboard", "layout");
    return undefined;
  });
}

export async function deleteFolderAction(id: string): Promise<Result> {
  return attempt(async () => {
    await codes.deleteFolder((await requireUser()).id, id);
    revalidatePath("/dashboard", "layout");
    return undefined;
  });
}

export async function bulkCreateAction(rows: { name: string; destination: string; folder?: string }[]): Promise<Result<{ slug: string; name: string; shortUrl: string }[]>> {
  return attempt(async () => {
    const created = await codes.bulkCreate((await editor("pro")).user.id, rows);
    revalidatePath("/dashboard", "layout");
    return created;
  });
}

// ── Billing ──────────────────────────────────────────────────────────────

async function ownSub() {
  const user = await requireUser();
  // a plan bought in the app is cancelled or changed only in the phone's settings; never touch an old web row instead
  const { source } = await getPlan(user.id);
  if (source === "app_store" || source === "play_store") {
    throw new codes.InputError(`Your plan is billed through ${STORE_NAME[source]}. Manage or cancel it in your phone's subscription settings.`);
  }
  const [s] = await db()<{ id: string }[]>`
    select id from public.subscriptions where user_id = ${user.id} and status not in ('expired') order by updated_at desc limit 1`;
  if (!s) throw new codes.InputError("You don't have a subscription to change.");
  return { user, id: s.id };
}

export async function cancelPlanAction(): Promise<Result> {
  return attempt(async () => {
    const { user, id } = await ownSub();
    await cancelSubscription(user.id, id);
    revalidatePath("/dashboard", "layout");
    return undefined;
  });
}

export async function resumePlanAction(): Promise<Result> {
  return attempt(async () => {
    const { user, id } = await ownSub();
    await resumeSubscription(user.id, id);
    revalidatePath("/dashboard", "layout");
    return undefined;
  });
}

export async function switchPlanAction(plan: "pro-monthly" | "pro-yearly"): Promise<Result> {
  return attempt(async () => {
    const { user, id } = await ownSub();
    await switchPlan(user.id, id, plan);
    revalidatePath("/dashboard", "layout");
    return undefined;
  });
}

/** Polar's customer portal: card, invoices, billing address. */
export async function portalAction() {
  const { user, id } = await ownSub();
  redirect(await portalUrl(user.id, id));
}

// ── Account ──────────────────────────────────────────────────────────────

export async function setTimezoneAction(tz: string) {
  const user = await getUser();
  if (!user || typeof tz !== "string" || tz.length > 64) return;
  // store a name Postgres accepts (browsers can report aliases such as America/Indianapolis)
  const zone = await dbZone(tz);
  if (user.timezone === zone || (zone === "UTC" && tz !== "UTC")) return;
  await db()`update public.profiles set timezone = ${zone} where id = ${user.id}`;
  revalidatePath("/dashboard", "layout");
}

export async function updateNameAction(name: string): Promise<Result> {
  return attempt(async () => {
    const user = await requireUser();
    await db()`update public.profiles set name = ${name.trim().slice(0, 80) || null} where id = ${user.id}`;
    revalidatePath("/dashboard", "layout");
    return undefined;
  });
}

/**
 * Delete the account (Privacy: "How long we keep it"). Subscriptions are cancelled first. Link codes are detached, not
 * deleted, so printed codes keep redirecting; business cards are deleted, as they hold personal details; sessions, folders, billing mirrors and the profile go with the account.
 */
export async function deleteAccountAction(confirm: string): Promise<Result> {
  return attempt(async () => {
    if (confirm !== "DELETE") throw new codes.InputError('Type DELETE to confirm.');
    const user = await requireUser();
    const subs = await db()<{ id: string }[]>`select id from public.subscriptions where user_id = ${user.id} and status in ('active', 'on_trial', 'past_due')`;
    for (const s of subs) await cancelSubscription(user.id, s.id);
    await endSession();
    // business cards hold personal details, so they go with the account instead of staying online (Privacy)
    await db()`delete from public.codes where user_id = ${user.id} and design ? 'card'`;
    await db()`delete from public.profiles where id = ${user.id}`; // sessions, tokens, folders and billing rows cascade
    redirect("/?account=deleted");
  });
}

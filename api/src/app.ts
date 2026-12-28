import { Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import { secureHeaders } from "hono/secure-headers";
import { timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { db } from "./db.js";
import { env } from "./env.js";
import { getAnalytics, scansCsv } from "./lib/analytics.js";
import { clearAttempts, endSession, issueToken, normaliseEmail, requireAuth, slowDown, startSession, tooMany, validEmail, type Client, type Vars } from "./lib/auth.js";
import * as codes from "./lib/codes.js";
import { resetEmail, verifyEmail } from "./lib/email.js";
import { ApiError, bad, body, clientIp } from "./lib/http.js";
import { accountFor, verifyApple, verifyGoogle } from "./lib/identity.js";
import { DUMMY_HASH, hashPassword, passwordProblem, verifyPassword } from "./lib/password.js";
import { allow, FREE_CARDS, FREE_DYNAMIC_CODES, getPlan, limitMessage, PRICES_USD } from "./lib/plan.js";
import { cancelPolarSubscription } from "./lib/polar.js";
import { checkLink } from "./lib/scan.js";
import { handleRevenueCat } from "./lib/store.js";
import { dbZone } from "./lib/timezone.js";
import type { Range } from "./lib/types.js";

export const app = new Hono<Vars>();

app.use("*", secureHeaders());
// logos and card photos arrive as data URLs (≤ 300 KB and ≤ 120 KB), so allow a little over that
app.use("/v1/*", bodyLimit({ maxSize: 1024 * 1024, onError: () => { throw new ApiError(413, "too_large", "That's too big to upload. Try a smaller logo or photo."); } }));

app.onError((err, c) => {
  if (err instanceof ApiError) return c.json({ error: { code: err.code, message: err.message, ...err.extra } }, err.status);
  if (err instanceof codes.InputError) return c.json({ error: { code: "invalid_input", message: err.message } }, 422);
  console.error(err);
  return c.json({ error: { code: "server_error", message: "Something went wrong on our side. Please try again." } }, 500);
});
app.notFound((c) => c.json({ error: { code: "not_found", message: "No such endpoint." } }, 404));

app.get("/health", async (c) => {
  await db()`select 1`;
  return c.json({ ok: true });
});

// ── Public ───────────────────────────────────────────────────────────────

/** What the app needs before sign-in: whether this build must update, prices to show, free-plan limits. */
app.get("/v1/config", (c) =>
  c.json({
    minAppVersion: env.minAppVersion,
    siteUrl: env.siteUrl,
    free: { dynamicCodes: FREE_DYNAMIC_CODES, cards: FREE_CARDS },
    webPricesUsd: PRICES_USD,
    signIn: { google: env.googleClientIds.length > 0, apple: env.appleAudiences.length > 0 },
    links: { terms: `${env.siteUrl}/terms`, privacy: `${env.siteUrl}/privacy`, help: `${env.siteUrl}/contact` },
  }));

/** Scanner: where does this link really go, and is it safe? Works signed out, so it is rate limited per IP. */
const scanHits = new Map<string, number[]>();
app.post("/v1/scan/check", async (c) => {
  const ip = clientIp(c);
  const now = Date.now();
  const recent = (scanHits.get(ip) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= 30) throw slowDown();
  recent.push(now);
  scanHits.set(ip, recent);
  if (scanHits.size > 50_000) scanHits.clear();
  const { url } = await body(c, z.object({ url: z.string().min(1).max(4096) }));
  let parsed: URL;
  try {
    parsed = new URL(url.trim());
  } catch {
    throw bad("That isn't a web link.", "not_a_link");
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") throw bad("Only web links can be checked.", "not_a_link");
  return c.json(await checkLink(parsed.toString()));
});

// ── Auth ─────────────────────────────────────────────────────────────────

const client = z.enum(["ios", "android"]);
const ua = (c: { req: { header(n: string): string | undefined } }) => c.req.header("user-agent") ?? null;

/** `app=1` tells the website's verify page the account was made in the app, so it offers "Open the EndureQR app". */
async function sendVerification(userId: string, email: string, name: string | null) {
  const token = await issueToken(userId, "verify");
  await verifyEmail(email, `${env.siteUrl}/auth/verify?token=${token}&app=1`, name).catch((e) => console.error("verify email failed", e));
}

async function signedIn(userId: string, platform: Client, userAgent: string | null, created = false) {
  const session = await startSession(userId, platform, userAgent);
  const [u] = await db()<{ id: string; email: string; name: string | null }[]>`select id, email, name from public.profiles where id = ${userId}`;
  return { token: session.token, expiresInDays: session.expiresInDays, created, user: u, plan: await getPlan(userId) };
}

/** Same rules as the website: the account opens once the emailed link is clicked, then the user signs in. */
app.post("/v1/auth/signup", async (c) => {
  const b = await body(c, z.object({ email: z.string(), password: z.string(), name: z.string().max(200).optional() }));
  const email = normaliseEmail(b.email);
  const name = b.name?.trim().slice(0, 80) || null;
  if (!validEmail(email)) throw bad("Enter a valid email address.");
  const weak = passwordProblem(b.password);
  if (weak) throw bad(weak, "weak_password");
  if (await tooMany([{ key: `signup:ip:${clientIp(c)}`, max: 8 }], 60)) throw slowDown();
  const [user] = await db()<{ id: string }[]>`
    insert into public.profiles (email, name, password_hash) values (${email}, ${name}, ${await hashPassword(b.password)})
    on conflict ((lower(email))) do nothing returning id`;
  if (!user) throw new ApiError(409, "email_taken", "There's already an account with this email. Sign in, or reset your password.");
  await sendVerification(user.id, email, name);
  return c.json({ needsVerification: true, email }, 201);
});

/**
 * `quiet`: the app's "Check your email" screen tries to sign in each time it comes back to the front, to
 * pick up the moment the link was clicked. Those tries must not send another email each time.
 */
app.post("/v1/auth/login", async (c) => {
  const b = await body(c, z.object({ email: z.string(), password: z.string().max(200), platform: client, quiet: z.boolean().optional() }));
  const email = normaliseEmail(b.email);
  if (!validEmail(email) || !b.password) throw bad("Enter your email and password.");
  const emailKey = `login:email:${email}`;
  if (await tooMany([{ key: emailKey, max: 10 }, { key: `login:ip:${clientIp(c)}`, max: 40 }], 15)) throw slowDown();
  const [user] = await db()<{ id: string; name: string | null; password_hash: string | null; google_sub: string | null; apple_sub: string | null; verified: boolean }[]>`
    select id, name, password_hash, google_sub, apple_sub, email_verified_at is not null as verified from public.profiles where lower(email) = ${email}`;
  const ok = await verifyPassword(b.password, user?.password_hash ?? DUMMY_HASH); // same work whether or not the account exists
  if (!user || !ok) {
    const social = user && !user.password_hash ? (user.apple_sub ? "Apple" : user.google_sub ? "Google" : null) : null;
    throw new ApiError(401, "wrong_password", social ? `This account uses ${social} sign-in. Use “Continue with ${social}”.` : "That email and password don't match.");
  }
  await clearAttempts(emailKey);
  if (!user.verified) {
    if (b.quiet) throw new ApiError(403, "email_unverified", `Confirm your email first: open the link we sent to ${email}.`, { email });
    if (!(await tooMany([{ key: `verify:email:${email}`, max: 3 }], 60))) await sendVerification(user.id, email, user.name);
    throw new ApiError(403, "email_unverified", `Confirm your email first. We sent a new link to ${email}.`, { email });
  }
  return c.json(await signedIn(user.id, b.platform, ua(c)));
});

app.post("/v1/auth/google", async (c) => {
  const b = await body(c, z.object({ idToken: z.string().min(20).max(8192), platform: client }));
  if (await tooMany([{ key: `oauth:ip:${clientIp(c)}`, max: 60 }], 15)) throw slowDown();
  const { userId, created } = await accountFor(await verifyGoogle(b.idToken));
  return c.json(await signedIn(userId, b.platform, ua(c), created));
});

/** Apple shares the name only on the very first sign-in, so the app sends it along. */
app.post("/v1/auth/apple", async (c) => {
  const b = await body(c, z.object({ identityToken: z.string().min(20).max(8192), nonce: z.string().max(200).optional(), name: z.string().max(200).optional(), platform: client }));
  if (await tooMany([{ key: `oauth:ip:${clientIp(c)}`, max: 60 }], 15)) throw slowDown();
  const { userId, created } = await accountFor(await verifyApple(b.identityToken, b.nonce, b.name ?? null));
  return c.json(await signedIn(userId, b.platform, ua(c), created));
});

/** Always answers the same way, so it can't be used to find out who has an account. The link opens the website. */
app.post("/v1/auth/forgot", async (c) => {
  const b = await body(c, z.object({ email: z.string() }));
  const email = normaliseEmail(b.email);
  if (!validEmail(email)) throw bad("Enter your email address first.");
  if (await tooMany([{ key: `reset:email:${email}`, max: 3 }, { key: `reset:ip:${clientIp(c)}`, max: 10 }], 60)) throw slowDown();
  const [user] = await db()<{ id: string; name: string | null }[]>`select id, name from public.profiles where lower(email) = ${email}`;
  if (user) {
    const token = await issueToken(user.id, "reset");
    await resetEmail(email, `${env.siteUrl}/auth/reset?token=${token}`, user.name).catch((e) => console.error("reset email failed", e));
  }
  return c.json({ message: "If that email has an account, a reset link is on its way. It works for one hour." });
});

app.post("/v1/auth/resend-verification", async (c) => {
  const b = await body(c, z.object({ email: z.string() }));
  const email = normaliseEmail(b.email);
  if (!validEmail(email)) throw bad("Enter a valid email address.");
  if (await tooMany([{ key: `verify:email:${email}`, max: 3 }, { key: `verify:ip:${clientIp(c)}`, max: 10 }], 60)) throw slowDown();
  const [user] = await db()<{ id: string; name: string | null }[]>`select id, name from public.profiles where lower(email) = ${email} and email_verified_at is null`;
  if (user) await sendVerification(user.id, email, user.name);
  return c.json({ message: `If ${email} still needs confirming, a new link is on its way. It works for 24 hours.` });
});

// ── Signed in ────────────────────────────────────────────────────────────

const me = new Hono<Vars>();
me.use("*", requireAuth);

me.post("/auth/logout", async (c) => {
  await endSession(c.get("user").sid);
  await db()`delete from public.push_tokens where user_id = ${c.get("user").id} and token = ${c.req.header("x-push-token") ?? ""}`;
  return c.json({ ok: true });
});

me.get("/me", async (c) => {
  const u = c.get("user");
  return c.json({ user: { id: u.id, email: u.email, name: u.name, timezone: u.timezone, verified: u.verified, hasPassword: u.hasPassword }, plan: await getPlan(u.id) });
});

me.patch("/me", async (c) => {
  const u = c.get("user");
  const b = await body(c, z.object({ name: z.string().max(200).nullable().optional(), timezone: z.string().max(64).optional() }));
  if (b.name !== undefined) await db()`update public.profiles set name = ${b.name?.trim().slice(0, 80) || null} where id = ${u.id}`;
  if (b.timezone) {
    const zone = await dbZone(b.timezone);
    if (!(zone === "UTC" && b.timezone !== "UTC")) await db()`update public.profiles set timezone = ${zone} where id = ${u.id}`;
  }
  return c.json({ ok: true });
});

me.post("/me/password", async (c) => {
  const u = c.get("user");
  const b = await body(c, z.object({ current: z.string().max(200).optional(), password: z.string() }));
  const [row] = await db()<{ password_hash: string | null }[]>`select password_hash from public.profiles where id = ${u.id}`;
  if (row.password_hash && !(await verifyPassword(b.current ?? "", row.password_hash))) throw new ApiError(403, "wrong_password", "Your current password isn't right.");
  const weak = passwordProblem(b.password);
  if (weak) throw bad(weak, "weak_password");
  await db()`update public.profiles set password_hash = ${await hashPassword(b.password)} where id = ${u.id}`;
  await db()`delete from public.sessions where user_id = ${u.id} and id <> ${u.sid}`;
  return c.json({ message: row.password_hash ? "Password changed. Other devices have been signed out." : "Password set. You can now sign in with email too." });
});

/**
 * Delete the account (App Store rule 5.1.1(v) requires this in the app). Same as the website: web subscriptions are
 * cancelled, link codes are detached so printed codes keep working, business cards are deleted. Store subscriptions
 * can only be cancelled by the user in their phone's settings, so the response says when one is still running.
 */
me.delete("/me", async (c) => {
  const u = c.get("user");
  const b = await body(c, z.object({ confirm: z.literal("DELETE") }));
  void b;
  const sql = db();
  const web = await sql<{ id: string }[]>`select id from public.subscriptions where user_id = ${u.id} and status in ('active', 'on_trial', 'past_due')`;
  if (web.length && !env.polarToken) throw new ApiError(503, "not_configured", "Cancel your plan at endureqr.com/dashboard/billing first, then delete the account.");
  for (const s of web) await cancelPolarSubscription(s.id);
  const [store] = await sql<{ store: string }[]>`
    select store from public.store_subscriptions where user_id = ${u.id} and status in ('active', 'past_due') and plan <> 'lifetime' limit 1`;
  await sql`delete from public.codes where user_id = ${u.id} and design ? 'card'`;
  await sql`delete from public.profiles where id = ${u.id}`; // sessions, tokens, folders, push tokens and billing rows cascade
  return c.json({ deleted: true, storeSubscriptionStillActive: store?.store ?? null });
});

// ── Codes ────────────────────────────────────────────────────────────────

const codeInput = z.object({
  name: z.string().max(500).optional(),
  destination: z.string().max(4096).optional(),
  iosUrl: z.string().max(4096).nullable().optional(),
  androidUrl: z.string().max(4096).nullable().optional(),
  folderId: z.string().uuid().nullable().optional(),
  paused: z.boolean().optional(),
  pauseMessage: z.string().max(500).nullable().optional(),
  pauseUntil: z.string().max(10).nullable().optional(),
  design: z.record(z.string(), z.unknown()).optional(),
  card: z.record(z.string(), z.unknown()).optional(),
});
type CodeBody = z.infer<typeof codeInput>;

const toInput = (b: CodeBody, base?: codes.CodeInput): codes.CodeInput => ({
  name: b.name ?? base?.name ?? "",
  destination: b.destination ?? base?.destination ?? "",
  iosUrl: b.iosUrl === null ? "" : (b.iosUrl ?? base?.iosUrl),
  androidUrl: b.androidUrl === null ? "" : (b.androidUrl ?? base?.androidUrl),
  folderId: b.folderId === undefined ? base?.folderId : b.folderId,
  paused: b.paused ?? base?.paused,
  pauseMessage: b.pauseMessage === null ? "" : (b.pauseMessage ?? base?.pauseMessage),
  pauseUntil: b.pauseUntil === null ? "" : (b.pauseUntil ?? base?.pauseUntil),
  design: (b.design as codes.CodeInput["design"]) ?? base?.design,
  card: (b.card as codes.CodeInput["card"]) ?? base?.card,
});

const uuid = (id: string) => {
  if (!/^[0-9a-f-]{36}$/i.test(id)) throw new ApiError(404, "not_found", "That code doesn't exist any more.");
  return id;
};
async function found(userId: string, id: string, tz: string) {
  const code = await codes.getCode(userId, uuid(id), tz);
  if (!code) throw new ApiError(404, "not_found", "That code doesn't exist any more.");
  return code;
}

me.get("/codes", async (c) => {
  const u = c.get("user");
  const q = c.req.query("q")?.trim().toLowerCase();
  const folder = c.req.query("folder");
  const kind = c.req.query("kind");
  let list = await codes.listCodes(u.id, u.timezone);
  if (kind === "card" || kind === "link") list = list.filter((x) => x.kind === kind);
  if (folder) list = list.filter((x) => (folder === "none" ? !x.folderId : x.folderId === folder));
  if (q) list = list.filter((x) => `${x.name} ${x.destination} ${x.slug} ${x.card ? `${x.card.first} ${x.card.last} ${x.card.company}` : ""}`.toLowerCase().includes(q));
  return c.json({ codes: list });
});

me.post("/codes", async (c) => {
  const u = c.get("user");
  const input = toInput(await body(c, codeInput));
  const kind = input.card ? "card" : "code";
  const plan = await allow(u.id, "create", kind);
  const id = await codes.createCode(u.id, input);
  if (!plan.pro) {
    // two free creates racing: keep the first, undo the extra (as the website does)
    const [{ n }] = await db()<{ n: number }[]>`select count(*)::int as n from public.codes where user_id = ${u.id} and (design ? 'card') = ${kind === "card"}`;
    if (n > (kind === "card" ? FREE_CARDS : FREE_DYNAMIC_CODES)) {
      await codes.deleteCode(u.id, id);
      throw new ApiError(403, "upgrade_required", limitMessage(kind));
    }
  }
  return c.json({ code: await codes.getCode(u.id, id, u.timezone) }, 201);
});

me.get("/codes/:id", async (c) => c.json({ code: await found(c.get("user").id, c.req.param("id"), c.get("user").timezone) }));

/** Partial update: send only what changed. The printed QR never changes, only where it leads. */
me.patch("/codes/:id", async (c) => {
  const u = c.get("user");
  const cur = await found(u.id, c.req.param("id"), u.timezone);
  const patch = await body(c, codeInput);
  await allow(u.id, "edit", cur.card ? "card" : "code");
  const base: codes.CodeInput = {
    name: cur.name, destination: cur.destination, iosUrl: cur.iosUrl ?? "", androidUrl: cur.androidUrl ?? "", folderId: cur.folderId,
    paused: cur.paused, pauseMessage: cur.pauseMessage ?? "", pauseUntil: cur.pauseUntil ?? "", design: cur.design, card: cur.card ?? undefined,
  };
  await codes.updateCode(u.id, cur.id, toInput(patch, base));
  return c.json({ code: await codes.getCode(u.id, cur.id, u.timezone) });
});

me.delete("/codes/:id", async (c) => {
  await codes.deleteCode(c.get("user").id, uuid(c.req.param("id")));
  return c.json({ ok: true });
});

const range = (v: string | undefined): Range => (v === "7" ? 7 : v === "90" ? 90 : 30);

/** Analytics for all codes (?code=all) or one; a lapsed plan's numbers stop at its end date, as on the website. */
me.get("/analytics", async (c) => {
  const u = c.get("user");
  const plan = await getPlan(u.id);
  return c.json(await getAnalytics(u.id, { range: range(c.req.query("range")), code: c.req.query("code") ?? "all", tz: u.timezone, until: plan.lapsed ? plan.endsAt : null }));
});

me.get("/scans.csv", async (c) => {
  const u = c.get("user");
  const days = Math.min(366, Math.max(1, Number(c.req.query("days") ?? 90) || 90));
  return c.body(await scansCsv(u.id, c.req.query("code") ?? "all", days), 200, {
    "content-type": "text/csv; charset=utf-8",
    "content-disposition": `attachment; filename="endureqr-scans.csv"`,
  });
});

me.post("/codes/bulk", async (c) => {
  const u = c.get("user");
  await allow(u.id, "pro");
  const b = await body(c, z.object({ rows: z.array(z.object({ name: z.string().max(500).default(""), destination: z.string().max(4096), folder: z.string().max(200).optional() })).max(codes.BULK_LIMIT + 1) }));
  return c.json({ created: await codes.bulkCreate(u.id, b.rows) }, 201);
});

// ── Folders (Pro) ────────────────────────────────────────────────────────

me.get("/folders", async (c) => c.json({ folders: await codes.listFolders(c.get("user").id) }));
me.post("/folders", async (c) => {
  const u = c.get("user");
  await allow(u.id, "pro");
  const { name } = await body(c, z.object({ name: z.string().max(200) }));
  return c.json({ id: await codes.createFolder(u.id, name) }, 201);
});
me.patch("/folders/:id", async (c) => {
  const u = c.get("user");
  await allow(u.id, "pro");
  const { name } = await body(c, z.object({ name: z.string().max(200) }));
  await codes.renameFolder(u.id, uuid(c.req.param("id")), name);
  return c.json({ ok: true });
});
me.delete("/folders/:id", async (c) => {
  await codes.deleteFolder(c.get("user").id, uuid(c.req.param("id")));
  return c.json({ ok: true });
});

// ── Billing and push ─────────────────────────────────────────────────────

me.get("/billing", async (c) => c.json({ plan: await getPlan(c.get("user").id), webPricesUsd: PRICES_USD }));

me.post("/push-tokens", async (c) => {
  const u = c.get("user");
  const b = await body(c, z.object({ token: z.string().min(10).max(300), platform: client }));
  await db()`
    insert into public.push_tokens (token, user_id, platform) values (${b.token}, ${u.id}, ${b.platform})
    on conflict (token) do update set user_id = excluded.user_id, platform = excluded.platform, last_seen_at = now()`;
  return c.json({ ok: true });
});

app.route("/v1", me);

// ── Webhooks ─────────────────────────────────────────────────────────────

app.post("/webhooks/revenuecat", async (c) => {
  const want = env.revenuecatWebhookAuth;
  const got = c.req.header("authorization") ?? "";
  if (!want || got.length !== want.length || !timingSafeEqual(Buffer.from(got), Buffer.from(want))) return c.json({ error: "unauthorized" }, 401);
  const result = await handleRevenueCat(await c.req.json());
  return c.json({ ok: true, result });
});

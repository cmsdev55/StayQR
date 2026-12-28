// End-to-end tests against a throwaway database that has the website's migrations plus db/0004_mobile.sql.
//   TEST_DATABASE_URL=postgres://localhost:54329/endureqr_api_test npm test
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { after, before, test } from "node:test";
import postgres from "postgres";

const DB = process.env.TEST_DATABASE_URL;
if (!DB) throw new Error("Set TEST_DATABASE_URL to a throwaway database");
const PORT = 8799, BASE = `http://localhost:${PORT}`, RC = "Bearer rc-test-secret";
const sql = postgres(DB, { max: 2, onnotice: () => {} });
let server;

before(async () => {
  await sql`truncate public.profiles, public.codes, public.auth_attempts, public.webhook_events cascade`;
  server = spawn("npx", ["tsx", "src/index.ts"], {
    env: { ...process.env, PORT: String(PORT), DATABASE_URL: DB, SITE_URL: "https://endureqr.com", REVENUECAT_WEBHOOK_AUTH: RC, RESEND_API_KEY: "", GOOGLE_SAFE_BROWSING_KEY: "" },
    stdio: ["ignore", "pipe", "inherit"],
  });
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(`${BASE}/health`)).ok) return; } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error("server didn't start");
});
after(async () => { server?.kill(); await sql.end(); });

const call = async (method, path, { token, body, headers } = {}) => {
  const res = await fetch(BASE + path, {
    method,
    headers: { ...(body ? { "content-type": "application/json" } : {}), ...(token ? { authorization: `Bearer ${token}` } : {}), ...headers },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json; try { json = JSON.parse(text); } catch { json = text; }
  return { status: res.status, json };
};
const rc = (event) => call("POST", "/webhooks/revenuecat", { headers: { authorization: RC }, body: { api_version: "1.0", event } });

let token, userId, codeId, cardId, slug;
const email = "mobile-test@example.com", password = "correct horse battery";

test("health and config", async () => {
  assert.equal((await call("GET", "/health")).status, 200);
  const cfg = await call("GET", "/v1/config");
  assert.equal(cfg.json.free.dynamicCodes, 1);
  assert.equal(cfg.json.signIn.google, false);
});

test("sign up, confirm email, sign in", async () => {
  assert.equal((await call("POST", "/v1/auth/signup", { body: { email, password: "short" } })).json.error.code, "weak_password");
  const su = await call("POST", "/v1/auth/signup", { body: { email: "Mobile-Test@Example.com", password, name: "Sam Test" } });
  assert.equal(su.status, 201);
  assert.equal((await call("POST", "/v1/auth/signup", { body: { email, password } })).status, 409);
  const [tok] = await sql`select count(*)::int as n from public.auth_tokens where kind = 'verify'`;
  assert.equal(tok.n, 1, "verification link issued in the website's table");
  const linkId = async () => (await sql`select id from public.auth_tokens where kind = 'verify'`)[0].id;
  const first = await linkId();
  const quiet = await call("POST", "/v1/auth/login", { body: { email, password, platform: "ios", quiet: true } });
  assert.equal(quiet.status, 403);
  assert.equal(quiet.json.error.code, "email_unverified");
  assert.equal(await linkId(), first, "a quiet check sends no new link");
  const early = await call("POST", "/v1/auth/login", { body: { email, password, platform: "ios" } });
  assert.equal(early.status, 403);
  assert.equal(early.json.error.code, "email_unverified");
  assert.notEqual(await linkId(), first, "a real sign-in try sends a fresh link");
  assert.equal((await call("POST", "/v1/auth/login", { body: { email, password: "wrong password", platform: "ios" } })).status, 401);
  await sql`update public.profiles set email_verified_at = now() where lower(email) = ${email}`;
  const ok = await call("POST", "/v1/auth/login", { body: { email, password, platform: "ios" } });
  assert.equal(ok.status, 200);
  token = ok.json.token; userId = ok.json.user.id;
  assert.equal(ok.json.plan.tier, "free");
  const [s] = await sql`select client from public.sessions where user_id = ${userId}`;
  assert.equal(s.client, "ios");
});

test("auth required", async () => {
  assert.equal((await call("GET", "/v1/me")).status, 401);
  assert.equal((await call("GET", "/v1/me", { token: "nope" })).status, 401);
  const me = await call("GET", "/v1/me", { token });
  assert.equal(me.json.user.email, email);
  assert.equal(me.json.plan.canCreate, true);
});

test("codes: validation, create, free limit, edit", async () => {
  assert.equal((await call("POST", "/v1/codes", { token, body: { destination: "javascript:alert(1)" } })).status, 422);
  assert.equal((await call("POST", "/v1/codes", { token, body: { destination: "https://endureqr.com/r/abcd" } })).status, 422);
  const made = await call("POST", "/v1/codes", { token, body: { name: "Menu", destination: "cafe-luna.com/menu", design: { fg: "#112233", dots: "dots", evil: "x" } } });
  assert.equal(made.status, 201, JSON.stringify(made.json));
  const code = made.json.code;
  codeId = code.id; slug = code.slug;
  assert.equal(code.kind, "link");
  assert.equal(code.destination, "https://cafe-luna.com/menu");
  assert.equal(code.qrValue, `https://endureqr.com/r/${slug}`);
  assert.equal(code.design.fg, "#112233");
  assert.equal(code.design.evil, undefined, "unknown design fields dropped");
  const second = await call("POST", "/v1/codes", { token, body: { destination: "example.com" } });
  assert.equal(second.status, 403);
  assert.equal(second.json.error.code, "upgrade_required");
  const edited = await call("PATCH", `/v1/codes/${codeId}`, { token, body: { destination: "cafe-luna.com/winter", iosUrl: "apps.apple.com/app/id1" } });
  assert.equal(edited.status, 200, JSON.stringify(edited.json));
  assert.equal(edited.json.code.destination, "https://cafe-luna.com/winter");
  assert.equal(edited.json.code.name, "Menu", "untouched fields kept");
  assert.equal(edited.json.code.slug, slug, "printed QR unchanged");
  const paused = await call("PATCH", `/v1/codes/${codeId}`, { token, body: { paused: true, pauseMessage: "Back in spring" } });
  assert.equal(paused.json.code.paused, true);
  assert.equal(paused.json.code.iosUrl, "https://apps.apple.com/app/id1");
  assert.equal((await call("GET", "/v1/codes/00000000-0000-0000-0000-000000000000", { token })).status, 404);
});

test("business card: separate free allowance, can't turn into a link", async () => {
  const card = { first: "Aisha", last: "Rahman", title: "Designer", company: "Northwind", email: "aisha@example.com", accent: "#B6FF3B" };
  const made = await call("POST", "/v1/codes", { token, body: { name: "My card", card } });
  assert.equal(made.status, 201, JSON.stringify(made.json));
  cardId = made.json.code.id;
  assert.equal(made.json.code.kind, "card");
  assert.equal(made.json.code.pageUrl, `https://endureqr.com/c/${made.json.code.slug}`);
  assert.equal(made.json.code.destination, made.json.code.pageUrl);
  assert.equal((await call("POST", "/v1/codes", { token, body: { card } })).status, 403);
  const list = await call("GET", "/v1/codes?kind=card", { token });
  assert.equal(list.json.codes.length, 1);
  assert.equal((await call("GET", "/v1/codes?q=luna", { token })).json.codes.length, 1);
});

test("analytics read the website's scans table", async () => {
  await sql`insert into public.scans (code_id, os, device, city, country) values (${codeId}, 'ios', 'mobile', 'Austin', 'US'), (${codeId}, 'android', 'mobile', 'Austin', 'US'), (${codeId}, 'ios', 'mobile', 'Lahore', 'PK')`;
  const a = await call("GET", `/v1/analytics?range=7&code=${codeId}`, { token });
  assert.equal(a.status, 200);
  assert.equal(a.json.total, 3);
  assert.equal(a.json.devices[0].value, 2);
  assert.equal(a.json.cities[0].label, "Austin");
  const list = await call("GET", "/v1/codes", { token });
  assert.equal(list.json.codes.find((c) => c.id === codeId).scans30, 3);
  const csv = await call("GET", "/v1/scans.csv?days=7", { token });
  assert.match(csv.json, /^scanned_at_utc,code_name/);
});

test("folders and bulk are Pro", async () => {
  assert.equal((await call("POST", "/v1/folders", { token, body: { name: "Shop" } })).json.error.code, "upgrade_required");
  assert.equal((await call("POST", "/v1/codes/bulk", { token, body: { rows: [{ destination: "a.com" }] } })).status, 403);
});

test("RevenueCat: purchase unlocks Pro everywhere, out-of-order and duplicate events are ignored", async () => {
  assert.equal((await call("POST", "/webhooks/revenuecat", { headers: { authorization: "Bearer wrong" }, body: {} })).status, 401);
  const t0 = Date.now();
  const base = { app_user_id: userId, product_id: "endureqr_pro_yearly", store: "APP_STORE", environment: "SANDBOX", original_transaction_id: "1000001", expiration_at_ms: t0 + 365 * 86400_000 };
  const buy = await rc({ ...base, id: "evt-1", type: "INITIAL_PURCHASE", event_timestamp_ms: t0 });
  assert.equal(buy.json.result, "INITIAL_PURCHASE → active");
  assert.equal((await rc({ ...base, id: "evt-1", type: "INITIAL_PURCHASE", event_timestamp_ms: t0 })).json.result, "duplicate");
  const me = await call("GET", "/v1/me", { token });
  assert.equal(me.json.plan.tier, "pro");
  assert.equal(me.json.plan.plan, "pro-yearly");
  assert.equal(me.json.plan.source, "app_store");
  assert.equal(me.json.plan.manageUrl, "https://apps.apple.com/account/subscriptions");
  const [p] = await sql`select tier from public.plan_of(${userId})`;
  assert.equal(p.tier, "pro", "the website's plan_of sees it too");
  // folders now allowed
  assert.equal((await call("POST", "/v1/folders", { token, body: { name: "Shop" } })).status, 201);
  // a stale event (older timestamp) must not overwrite newer state
  await rc({ ...base, id: "evt-old", type: "EXPIRATION", event_timestamp_ms: t0 - 60_000 });
  assert.equal((await call("GET", "/v1/me", { token })).json.plan.tier, "pro");
  // cancel: keeps Pro until the period ends
  await rc({ ...base, id: "evt-2", type: "CANCELLATION", cancel_reason: "UNSUBSCRIBE", event_timestamp_ms: t0 + 1000 });
  const cancelled = (await call("GET", "/v1/me", { token })).json.plan;
  assert.equal(cancelled.tier, "pro");
  assert.equal(cancelled.status, "cancelled");
  // expiry: back to free, marked lapsed, editing the over-limit codes paused
  await rc({ ...base, id: "evt-3", type: "EXPIRATION", expiration_at_ms: t0, event_timestamp_ms: t0 + 2000 });
  const lapsed = (await call("GET", "/v1/me", { token })).json.plan;
  assert.equal(lapsed.tier, "free");
  assert.equal(lapsed.lapsed, true);
  // unknown users and other stores are acknowledged but ignored
  assert.match((await rc({ ...base, id: "evt-4", type: "RENEWAL", app_user_id: "$RCAnonymousID:abc", aliases: [] })).json.result, /^ignored/);
  assert.match((await rc({ ...base, id: "evt-5", type: "RENEWAL", store: "STRIPE" })).json.result, /^ignored/);
});

test("plan_of unchanged for website subscribers", async () => {
  const [u] = await sql`insert into public.profiles (email) values ('web-sub@example.com') returning id`;
  await sql`insert into public.subscriptions (id, user_id, customer_id, variant_id, plan, status, renews_at) values ('polar_1', ${u.id}, 'c1', 'v1', 'pro-monthly', 'active', now() + interval '20 days')`;
  const [p] = await sql`select tier, plan, subscription_id from public.plan_of(${u.id})`;
  assert.deepEqual({ ...p }, { tier: "pro", plan: "pro-monthly", subscription_id: "polar_1" });
  await sql`insert into public.orders (id, user_id, variant_id, plan, status, total_cents, currency) values ('o1', ${u.id}, 'v', 'lifetime', 'paid', 7900, 'USD')`;
  const [l] = await sql`select tier from public.plan_of(${u.id})`;
  assert.equal(l.tier, "lifetime", "lifetime still wins");
});

test("scanner link check", async () => {
  assert.equal((await call("POST", "/v1/scan/check", { body: { url: "WIFI:S:home;T:WPA;P:x;;" } })).status, 422);
  const own = await call("POST", "/v1/scan/check", { body: { url: `https://endureqr.com/r/${slug}` } });
  assert.equal(own.status, 200);
  assert.equal(own.json.endureqr.slug, slug);
  assert.equal(own.json.endureqr.paused, true);
  const local = await call("POST", "/v1/scan/check", { body: { url: "http://127.0.0.1:80/admin" } });
  assert.ok(local.json.warnings.some((w) => /private network/.test(w)), JSON.stringify(local.json));
  const metadata = await call("POST", "/v1/scan/check", { body: { url: "http://169.254.169.254/latest/meta-data" } });
  assert.ok(metadata.json.warnings.some((w) => /private network/.test(w)));
  const rebind = await call("POST", "/v1/scan/check", { body: { url: "http://localhost/" } });
  assert.ok(rebind.json.warnings.some((w) => /private network/.test(w)), "names that resolve to private IPs are blocked too");
});

test("password change signs out other devices; logout ends the session", async () => {
  const other = (await call("POST", "/v1/auth/login", { body: { email, password, platform: "android" } })).json.token;
  assert.equal((await call("POST", "/v1/me/password", { token, body: { current: "wrong", password: "another good pass" } })).status, 403);
  assert.equal((await call("POST", "/v1/me/password", { token, body: { current: password, password: "another good pass" } })).status, 200);
  assert.equal((await call("GET", "/v1/me", { token: other })).status, 401);
  assert.equal((await call("POST", "/v1/auth/logout", { token })).status, 200);
  assert.equal((await call("GET", "/v1/me", { token })).status, 401);
  token = (await call("POST", "/v1/auth/login", { body: { email, password: "another good pass", platform: "ios" } })).json.token;
});

test("delete account: link codes keep redirecting, card and personal data go", async () => {
  assert.equal((await call("DELETE", "/v1/me", { token, body: { confirm: "yes" } })).status, 422);
  const del = await call("DELETE", "/v1/me", { token, body: { confirm: "DELETE" } });
  assert.equal(del.status, 200);
  const [link] = await sql`select user_id from public.codes where id = ${codeId}`;
  assert.equal(link.user_id, null, "printed link code still exists");
  assert.equal((await sql`select 1 from public.codes where id = ${cardId}`).length, 0);
  assert.equal((await sql`select 1 from public.store_subscriptions where user_id = ${userId}`).length, 0);
  assert.equal((await call("GET", "/v1/me", { token })).status, 401);
});

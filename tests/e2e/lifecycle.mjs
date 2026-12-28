// Customer emails (thank-you, renewal reminder, review request), unsubscribe, and reviews, against a local production
// build started as in webhooks.mjs (same env, plus ADMIN_EMAILS=admin-e2e@example.com), with its log in $SERVER_LOG.
// Without RESEND_API_KEY the server prints each email instead of sending it, so the log shows what would go out.
import { createHash, createHmac, randomBytes, randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const req = createRequire(process.cwd() + "/package.json");
const postgres = req("postgres");
const { chromium } = req("playwright");
const sql = postgres(process.env.DATABASE_URL ?? "postgres://localhost:54329/endureqr", { onnotice: () => {} });
const BASE = process.env.BASE ?? "http://localhost:3200";
const LOG = process.env.SERVER_LOG;
const CRON = process.env.CRON_SECRET ?? "cron_test";
const SECRET = "whsec_" + Buffer.from("test-secret-for-e2e").toString("base64");
const ok = (c, m) => { console.log(c ? "• ok  " + m : "✗ FAIL: " + m); if (!c) process.exitCode = 1; };
const n = Date.now() % 1e9;
const day = 864e5;
const log = () => (LOG ? readFileSync(LOG, "utf8") : "");
const mails = (to) => log().split("✉️").filter((b) => b.includes(`to=${to}`));

async function user(tag, extra = {}) {
  const id = randomUUID(), email = `lc-${tag}-${n}@example.com`;
  await sql`insert into public.profiles (id, email, name, email_verified_at) values (${id}, ${email}, ${"Sara Khan"}, now())`;
  if (extra.optOut) await sql`update public.profiles set marketing_opt_out_at = now() where id = ${id}`;
  return { id, email };
}
const subFor = (u, plan, renewsInDays, status = "active") =>
  sql`insert into public.subscriptions (id, user_id, customer_id, variant_id, plan, status, renews_at)
      values (${`sub_lc_${u.id.slice(0, 8)}`}, ${u.id}, 'c', 'v', ${plan}, ${status}, ${new Date(Date.now() + renewsInDays * day)})`;
const invoiceFor = (u, daysAgo, cents = 399) =>
  sql`insert into public.invoices (id, user_id, description, total_cents, currency, status, created_at)
      values (${`inv_lc_${randomUUID().slice(0, 8)}`}, ${u.id}, 'EndureQR Pro · monthly', ${cents}, 'USD', 'paid', ${new Date(Date.now() - daysAgo * day)})`;
const logged = async (u, kind) => (await sql`select ref from public.email_log where user_id = ${u.id} and kind = ${kind}`).map((r) => r.ref);

// ── 1. Thank-you from the Polar webhook ───────────────────────────────────
const sign = (id, t, raw) => "v1," + createHmac("sha256", Buffer.from(SECRET.slice(6), "base64")).update(`${id}.${t}.${raw}`).digest("base64");
let evt = 0;
const post = async (type, data) => {
  const raw = JSON.stringify({ type, timestamp: new Date().toISOString(), data }), id = `msg_lc_${n}_${evt++}`, t = Math.floor(Date.now() / 1000);
  return (await fetch(`${BASE}/api/webhooks/polar`, { method: "POST", body: raw, headers: { "content-type": "application/json", "webhook-id": id, "webhook-timestamp": String(t), "webhook-signature": sign(id, t, raw) } })).status;
};
const buyer = await user("buyer");
const SUB = `sub_lcw_${n}`;
const cust = { id: `cust_lc_${n}`, email: buyer.email, external_id: buyer.id };
await post("subscription.active", { id: SUB, product_id: "prod_m", customer_id: cust.id, customer: cust, status: "active", current_period_end: new Date(Date.now() + 30 * day).toISOString(), cancel_at_period_end: false, metadata: { user_id: buyer.id } });
const order = (id, reason, extra = {}) => ({ id, status: "paid", product_id: "prod_m", subscription_id: SUB, billing_reason: reason, customer_id: cust.id, customer: cust, total_amount: 399, currency: "usd", created_at: new Date().toISOString(), metadata: { user_id: buyer.id }, ...extra });
ok((await post("order.paid", order(`ord_lc1_${n}`, "subscription_create"))) === 200, "first subscription payment accepted");
ok((await logged(buyer, "thanks")).join() === SUB, "thank-you logged once, keyed on the subscription");
ok(mails(buyer.email).some((m) => m.includes("Thank you for subscribing to EndureQR Pro") && m.includes("Hi Sara,")), "thank-you email written (Pro, first name)");
await post("order.paid", order(`ord_lc2_${n}`, "subscription_cycle"));
await post("order.paid", order(`ord_lc3_${n}`, "subscription_update"));
ok((await logged(buyer, "thanks")).length === 1 && mails(buyer.email).filter((m) => m.includes("Thank you for")).length === 1, "renewal and plan switch send no second thank-you");

const lifer = await user("lifetime");
const lcust = { id: `cust_lcl_${n}`, email: lifer.email, external_id: lifer.id };
await post("order.paid", { id: `ord_lcl_${n}`, status: "paid", product_id: "prod_l", subscription_id: null, billing_reason: "purchase", customer_id: lcust.id, customer: lcust, total_amount: 7900, currency: "usd", created_at: new Date().toISOString(), metadata: { user_id: lifer.id } });
ok(mails(lifer.email).some((m) => m.includes("Thank you for buying EndureQR Lifetime")), "Lifetime purchase → Lifetime thank-you");

const late = await user("late");
const latec = { id: `cust_lct_${n}`, email: late.email, external_id: late.id };
await post("order.paid", { id: `ord_lct_${n}`, status: "paid", product_id: "prod_l", subscription_id: null, billing_reason: "purchase", customer_id: latec.id, customer: latec, total_amount: 7900, currency: "usd", created_at: new Date(Date.now() - 10 * day).toISOString(), metadata: { user_id: late.id } });
ok(!(await logged(late, "thanks")).length, "a redelivered 10-day-old order sends no thank-you");

// ── 2. Daily cron: renewal reminders and review requests ──────────────────
const monthlySoon = await user("m-soon"); await subFor(monthlySoon, "pro-monthly", 2);
const monthlyLater = await user("m-later"); await subFor(monthlyLater, "pro-monthly", 10);
const yearlySoon = await user("y-soon"); await subFor(yearlySoon, "pro-yearly", 5);
const cancelling = await user("cancelled"); await subFor(cancelling, "pro-monthly", 2, "cancelled");
const veteran = await user("veteran"); await subFor(veteran, "pro-monthly", 20); await invoiceFor(veteran, 20);
const newbie = await user("newbie"); await subFor(newbie, "pro-monthly", 25); await invoiceFor(newbie, 5);
const optedOut = await user("optout", { optOut: true }); await subFor(optedOut, "pro-monthly", 20); await invoiceFor(optedOut, 30);
const reviewed = await user("reviewed"); await subFor(reviewed, "pro-monthly", 20); await invoiceFor(reviewed, 30);
await sql`insert into public.reviews (user_id, rating, title, body, display_name, plan) values (${reviewed.id}, 5, 'Great', 'Works well for our menus every day.', 'Ali', 'pro-monthly')`;
const lapsed = await user("lapsed"); await subFor(lapsed, "pro-monthly", -5, "expired"); await invoiceFor(lapsed, 60);

const cron = (auth = `Bearer ${CRON}`) => fetch(`${BASE}/api/cron/lifecycle`, { headers: { authorization: auth } });
ok((await cron("Bearer nope")).status === 401, "cron refuses a wrong secret");
const first = await cron();
ok(first.status === 200, "cron runs");
console.log("  cron result:", await first.text());
ok((await logged(monthlySoon, "renewal_reminder")).length === 1, "monthly renewing in 2 days → reminder");
ok(mails(monthlySoon.email).some((m) => m.includes("Your EndureQR Pro plan renews on") && m.includes("$3.99 plus any tax")), "reminder names the date and $3.99");
ok(!(await logged(monthlyLater, "renewal_reminder")).length, "monthly renewing in 10 days → no reminder yet");
ok((await logged(yearlySoon, "renewal_reminder")).length === 1 && mails(yearlySoon.email).some((m) => m.includes("$29.00")), "yearly renewing in 5 days → reminder with $29");
ok(!(await logged(cancelling, "renewal_reminder")).length, "cancelled subscription → no renewal reminder");
ok((await logged(veteran, "review_request")).length === 1, "paid 20 days ago → review request");
const vmail = mails(veteran.email).find((m) => m.includes("How is EndureQR working for you?"));
ok(!!vmail && vmail.includes("/dashboard/review?from=email") && vmail.includes("/email/unsubscribe?t="), "review request links the review page and an unsubscribe page");
ok(!(await logged(newbie, "review_request")).length, "paid 5 days ago → not asked yet");
ok(!(await logged(optedOut, "review_request")).length, "opted out → not asked");
ok(!(await logged(reviewed, "review_request")).length, "already reviewed → not asked");
ok(!(await logged(lapsed, "review_request")).length, "plan ended → not asked");
await cron();
ok((await logged(monthlySoon, "renewal_reminder")).length === 1 && (await logged(veteran, "review_request")).length === 1, "second cron run sends nothing twice");
ok(mails(veteran.email).filter((m) => m.includes("How is EndureQR working for you?")).length === 1, "…and the log shows one review email");

// ── 3. Unsubscribe ─────────────────────────────────────────────────────────
const token = vmail.match(/unsubscribe\?t=([^\s]+)/)[1];
ok((await fetch(`${BASE}/api/email/unsubscribe?t=${token.slice(0, -2)}xx`, { method: "POST" })).status === 400, "tampered token rejected");
const page = await (await fetch(`${BASE}/email/unsubscribe?t=${token}`)).text();
ok(page.includes("Unsubscribe from review requests?"), "unsubscribe page asks first (a GET changes nothing)");
ok(!(await sql`select marketing_opt_out_at from public.profiles where id = ${veteran.id}`)[0].marketing_opt_out_at, "…and the GET didn't unsubscribe");
ok((await fetch(`${BASE}/api/email/unsubscribe?t=${token}`, { method: "POST" })).status === 200, "one-click POST unsubscribes");
ok(!!(await sql`select marketing_opt_out_at from public.profiles where id = ${veteran.id}`)[0].marketing_opt_out_at, "…opt-out recorded");

// ── 4. Writing, approving and showing a review (browser) ──────────────────
const session = async (u) => {
  const t = randomBytes(32).toString("base64url");
  await sql`insert into public.sessions (id, user_id, expires_at) values (${createHash("sha256").update(t).digest("hex")}, ${u.id}, now() + interval '1 day')`;
  return { name: "endureqr_session", value: t, url: BASE };
};
const admin = { id: randomUUID(), email: "admin-e2e@example.com" };
await sql`insert into public.profiles (id, email, email_verified_at) values (${admin.id}, ${admin.email}, now()) on conflict do nothing`;
const [{ id: adminId }] = await sql`select id from public.profiles where email = ${admin.email}`;
admin.id = adminId;

const browser = await chromium.launch();
const ctx = await browser.newContext();
const freeUser = await user("free");
await ctx.addCookies([await session(freeUser)]);
let p = await ctx.newPage();
await p.goto(`${BASE}/dashboard/review`);
ok(await p.getByText("Reviews are for paying customers").isVisible(), "free account can't write a review");
await ctx.clearCookies();
await ctx.addCookies([await session(newbie)]);
await p.goto(`${BASE}/dashboard/review?from=email`);
await p.getByRole("radio", { name: "4 stars" }).click();
await p.getByLabel("Headline").fill(`Menus we can change ${n}`);
await p.getByLabel("Your review").fill("We changed our cafe menu twice without reprinting the table cards. Analytics could be simpler.");
await p.getByLabel("Name to show").fill("Sara");
await p.getByLabel("Role or business (optional)").fill("Cafe owner");
await p.getByRole("button", { name: "Send review" }).click();
ok(await p.getByText("Tick the box", { exact: false }).waitFor({ timeout: 10000 }).then(() => true, () => false), "consent is required");
await p.getByRole("checkbox").check();
await p.getByRole("button", { name: "Send review" }).click();
await p.getByText("Thank you for your review").waitFor({ timeout: 10000 });
ok(true, "review sent from the dashboard");
const [rv] = await sql`select id, status, rating, plan from public.reviews where user_id = ${newbie.id}`;
ok(rv?.status === "pending" && rv.rating === 4 && rv.plan === "pro-monthly", "stored as pending, 4 stars, with the plan");
ok(!(await (await fetch(`${BASE}/pricing`)).text()).includes(`Menus we can change ${n}`), "pending review is not on /pricing");

await ctx.clearCookies();
await ctx.addCookies([await session(admin)]);
await p.goto(`${BASE}/admin/reviews`);
await p.locator("li", { hasText: `Menus we can change ${n}` }).getByRole("button", { name: "Approve and publish" }).click();
// the Approve button goes away once the review is approved (the badge then says "approved")
await p.locator("li", { hasText: `Menus we can change ${n}` }).getByText("approved", { exact: true }).waitFor({ timeout: 10000 });
ok((await sql`select status from public.reviews where id = ${rv.id}`)[0].status === "approved", "admin approves");
ok((await sql`select count(*)::int as n from public.admin_actions where action = 'review.approved' and target_user = ${newbie.id}`)[0].n === 1, "approval is in the admin activity log");
let pricing = "";
for (let i = 0; i < 10 && !pricing.includes(`Menus we can change ${n}`); i++) { await new Promise((r) => setTimeout(r, 1000)); pricing = await (await fetch(`${BASE}/pricing`)).text(); }
ok(pricing.includes(`Menus we can change ${n}`) && pricing.includes("Cafe owner"), "approved review appears on /pricing");
ok(!/"@type":"(Review|AggregateRating)"/.test(pricing), "no self-serving review markup");
await p.screenshot({ path: process.env.SHOT ?? "/tmp/lifecycle-admin.png", fullPage: true });
await browser.close();

// tidy up the rows this run made
await sql`delete from public.profiles where email like ${`lc-%-${n}@example.com`}`;
await sql.end();

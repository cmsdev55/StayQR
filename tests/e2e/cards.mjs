// Digital business cards on a local dev server: create, card page, Save contact (.vcf), scan redirect + count,
// pause, free allowance (one card on top of the one dynamic code). Run like product.mjs (see README.md).
import { createRequire } from "node:module";
const req = createRequire(process.cwd() + "/package.json");
const { chromium } = req("playwright");
const postgres = req("postgres");
const BASE = process.env.BASE ?? "http://localhost:3100";
const PHOTO = process.env.PHOTO; // optional path to a PNG/JPEG to upload
const sql = postgres(process.env.DATABASE_URL ?? "postgres://localhost:54329/endureqr", { onnotice: () => {} });
const ok = (c, m) => { console.log(c ? "• ok  " + m : "✗ FAIL: " + m); if (!c) process.exitCode = 1; };

const email = `cards+${Date.now()}@example.com`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));

await page.goto(`${BASE}/signup`);
await page.fill('input[name="name"]', "Card Owner");
await page.fill('input[name="email"]', email);
await page.fill('input[name="password"]', "correct horse");
await Promise.all([page.waitForURL(/auth\/check-email/, { timeout: 60000 }), page.click('button[type="submit"]')]);
await sql`update public.profiles set email_verified_at = now() where email = ${email}`;
await page.goto(`${BASE}/login`);
await page.fill('input[name="email"]', email);
await page.fill('input[name="password"]', "correct horse");
await Promise.all([page.waitForURL(/\/dashboard/, { timeout: 60000 }), page.click('button[type="submit"]')]);

// empty dashboard offers a business card
await page.goto(`${BASE}/dashboard`);
ok(await page.getByRole("link", { name: "Make a business card" }).isVisible(), "empty dashboard offers a business card");

// create a card
await page.goto(`${BASE}/dashboard/codes/new?type=card`);
ok(await page.getByRole("heading", { name: "New business card" }).isVisible(), "card editor opens");
const fill = (label, v) => page.getByLabel(label, { exact: true }).fill(v);
await fill("First name", "Maria");
await fill("Last name", "López");
await fill("Job title", "Owner");
await fill("Company", "Osteria Rossa");
await page.getByLabel("Short intro").fill("Family trattoria in London.\nOpen Tuesday to Sunday.");
await fill("Phone", "+44 20 7946 0321");
await fill("WhatsApp", "+44 7700 900123");
await fill("Email", "maria@osteria.co");
await fill("Website", "osteria.co");
await fill("LinkedIn", "maria-lopez");
await fill("Instagram", "@osteria.rossa");
await fill("Address", "12 Example Street, London");
if (PHOTO) { await page.setInputFiles("#card-photo", PHOTO); await page.waitForTimeout(800); }
ok(await page.getByText("Family trattoria in London.").first().isVisible(), "live preview shows the intro");
// bad WhatsApp is rejected before saving
await fill("WhatsApp", "123");
await page.getByRole("button", { name: "Create card" }).click();
ok(await page.getByRole("alert").filter({ hasText: "country code" }).waitFor({ timeout: 8000 }).then(() => true, () => false), "bad WhatsApp number is explained");
await fill("WhatsApp", "+44 7700 900123");
await Promise.all([page.waitForURL(/\/dashboard\/codes\/[0-9a-f-]{36}\?created=1/, { timeout: 30000 }), page.getByRole("button", { name: "Create card" }).click()]);
const id = page.url().match(/codes\/([0-9a-f-]{36})/)[1];
const [row] = await sql`select slug, destination, design from public.codes where id = ${id}`;
ok(row && row.design.card?.first === "Maria", "card saved inside the code's design");
ok(row.destination.endsWith(`/c/${row.slug}`), "destination is the card page");
ok(!PHOTO || /^data:image\/jpeg;base64,/.test(row.design.card.photo ?? ""), "photo resized to JPEG");
ok(await page.getByRole("link", { name: "Open card" }).isVisible(), "editor links to the live card");

// public card page
const pub = await browser.newPage({ viewport: { width: 390, height: 844 } });
pub.on("pageerror", (e) => errors.push(e.message));
await pub.goto(`${BASE}/c/${row.slug}`);
ok(await pub.getByRole("heading", { name: "Maria López" }).isVisible(), "card page shows the name");
ok((await pub.locator('a[href="tel:+442079460321"]').count()) === 1, "Call button dials the number");
ok((await pub.locator('a[href="https://wa.me/447700900123"]').count()) === 1, "WhatsApp button opens a chat");
ok((await pub.locator('a[href="https://www.linkedin.com/in/maria-lopez"]').count()) === 1, "LinkedIn button");
ok((await pub.locator('a[href="https://www.instagram.com/osteria.rossa"]').count()) === 1, "Instagram button strips the @");
ok((await pub.locator('meta[name="robots"][content*="noindex"]').count()) === 1, "card page is noindex");
ok(await pub.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), "no sideways scroll on a phone");
await pub.getByText("Show QR code").click();
ok(await pub.getByRole("img", { name: "QR code for this card" }).isVisible(), "card shows its own QR");

// Save contact
const vres = await pub.request.get(`${BASE}/c/${row.slug}/vcard`);
const vcf = await vres.text();
ok(vres.status() === 200 && /text\/vcard/.test(vres.headers()["content-type"]), "vCard download is text/vcard");
ok(/attachment; filename=/.test(vres.headers()["content-disposition"] ?? ""), "vCard downloads as a file");
ok(vcf.includes("FN:Maria López") && vcf.includes("TEL;TYPE=CELL:+442079460321") && vcf.includes("EMAIL;TYPE=INTERNET:maria@osteria.co"), "vCard has name, phone, email");
ok(vcf.includes("URL:https://www.linkedin.com/in/maria-lopez") && vcf.includes(`/c/${row.slug}`), "vCard has LinkedIn and the card link");
ok(vcf.includes("NOTE:Family trattoria in London.\\nOpen Tuesday to Sunday."), "vCard escapes the intro's line break");
ok(!PHOTO || vcf.includes("PHOTO;ENCODING=b;TYPE=JPEG:"), "vCard carries the photo");
ok(vcf.split("\r\n").every((l) => Array.from(l).length <= 75), "vCard lines are folded");

// a scan goes through the short link, is counted, and opens the card
const before = (await sql`select count(*)::int as n from public.scans s join public.codes c on c.id = s.code_id where c.slug = ${row.slug}`)[0].n;
const r = await fetch(`${BASE}/r/${row.slug}`, { redirect: "manual", headers: { "user-agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148" } });
ok(r.status === 302 && (r.headers.get("location") ?? "").endsWith(`/c/${row.slug}`), "short link redirects to the card");
await new Promise((res) => setTimeout(res, 1500));
const after = (await sql`select count(*)::int as n from public.scans s join public.codes c on c.id = s.code_id where c.slug = ${row.slug}`)[0].n;
ok(after === before + 1, "scan counted");

// edit the card: the printed code stays, the page changes
await page.reload();
await page.getByLabel("Job title", { exact: true }).fill("Head chef");
await page.getByRole("button", { name: "Save changes" }).click();
await page.getByText("Saved · live on the next scan").waitFor({ timeout: 15000 }).catch(() => {});
await pub.reload();
ok(await pub.getByText("Head chef").isVisible(), "edits show on the live card");

// pause: the card page and vCard stop
await sql`update public.codes set paused = true where id = ${id}`;
const p1 = await fetch(`${BASE}/c/${row.slug}`, { redirect: "manual" });
ok(p1.status === 307 || p1.status === 308 || p1.status === 303 || (p1.headers.get("location") ?? "").includes(`/p/${row.slug}`), "paused card goes to the paused page");
ok((await fetch(`${BASE}/c/${row.slug}/vcard`)).status === 404, "paused card has no vCard");
await sql`update public.codes set paused = false where id = ${id}`;

// a link code can't be turned into a card and back
await page.goto(`${BASE}/dashboard`);
ok(await page.getByText("Business card ·").first().isVisible(), "list labels the card");

// free allowance: a second card is blocked, but the free dynamic code is still available
// the dashboard streams (loading.tsx), so the redirect to plans happens in the browser
await page.goto(`${BASE}/dashboard/codes/new?type=card`);
ok(await page.waitForURL(/\/dashboard\/billing/, { timeout: 10000 }).then(() => true, () => false), "second free card goes to plans");
await page.goto(`${BASE}/dashboard/codes/new`);
ok(/\/dashboard\/codes\/new/.test(page.url()), "free dynamic code still available after a card");
await page.getByLabel("Link", { exact: true }).fill("https://example.com/menu");
await Promise.all([page.waitForURL(/created=1/, { timeout: 30000 }), page.getByRole("button", { name: "Create code" }).click()]);
ok(true, "free dynamic code created alongside the card");

// unknown and non-card slugs
ok((await fetch(`${BASE}/c/zzzzzz`)).status === 404, "unknown card is 404");
const [link] = await sql`select slug from public.codes c join public.profiles p on p.id = c.user_id where p.email = ${email} and not c.design ? 'card'`;
ok((await fetch(`${BASE}/c/${link.slug}`)).status === 404, "a link code has no card page");

await pub.reload();
await pub.screenshot({ path: process.env.SHOT ?? "/tmp/card-page.png", fullPage: true });

// deleting the account deletes the card (it holds personal details) but keeps the link code redirecting
await page.goto(`${BASE}/dashboard/settings`);
await page.getByLabel("Type DELETE to confirm").fill("DELETE");
await Promise.all([page.waitForURL(/account=deleted/, { timeout: 30000 }), page.locator("section[aria-labelledby='delete-title'] button, [aria-labelledby='delete-title'] ~ * button").filter({ hasText: /delete/i }).first().click()]);
ok((await sql`select 1 from public.codes where slug = ${row.slug}`).length === 0, "account deletion removes the card");
ok((await fetch(`${BASE}/c/${row.slug}`)).status === 404, "deleted card page is gone");
ok((await sql`select 1 from public.codes where slug = ${link.slug}`).length === 1, "account deletion keeps the link code");

ok(errors.length === 0, `no page errors${errors.length ? ": " + errors.join(" | ") : ""}`);
await browser.close();
await sql.end();

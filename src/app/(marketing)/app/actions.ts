"use server";

import { COMPANY } from "@/content/company";
import { clientIp, normaliseEmail, tooMany, validEmail } from "@/lib/server/auth";
import { sendEmail } from "@/lib/server/email";

export type EarlyAccessState = { ok?: boolean; error?: string } | undefined;

/** Where testers join the closed test once their email is on the "EndureQR testers" list in Play Console. */
const OPT_IN = "https://play.google.com/apps/testing/com.endureqr.app";

/**
 * Early access to the Android app: the Google account email someone gives is sent to the hello@ inbox,
 * with Reply-To set to them, so the reply carrying the install link goes straight back. Nothing is stored
 * and nothing is sent to the person here, so the form can't be used to mail strangers.
 */
export async function earlyAccessAction(_: EarlyAccessState, form: FormData): Promise<EarlyAccessState> {
  if (String(form.get("website") ?? "")) return { ok: true }; // honeypot: bots fill every field
  const email = normaliseEmail(String(form.get("email") ?? ""));
  if (!validEmail(email)) return { error: "Enter the email address of your Google account." };
  if (await tooMany([{ key: `early:ip:${await clientIp()}`, max: 5 }, { key: `early:email:${email}`, max: 2 }], 60)) {
    return { error: "We already have that. We'll be in touch soon." };
  }
  const text = [
    `${email} asked to test the EndureQR Android app.`,
    "",
    "1. Play Console > EndureQR > Test and release > Closed testing > Alpha > Testers: add this email to the \"EndureQR testers\" list and save.",
    `2. Reply to this email (it goes to them) with the install link: ${OPT_IN}`,
    "   Tell them to open it on their Android phone, signed in with this Google account, tap \"Become a tester\", then install from Google Play, and keep the app installed for 14 days.",
  ].join("\n");
  const html = text
    .split("\n")
    .map((l) => `<p style="margin:0 0 8px;font:15px/1.5 sans-serif">${l.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!) || "&nbsp;"}</p>`)
    .join("");
  try {
    await sendEmail(COMPANY.email.hello, `Android tester request: ${email}`, text, html, undefined, email);
  } catch (e) {
    console.error("early access email failed", e);
    return { error: `Something went wrong. Email ${COMPANY.email.hello} instead and we'll add you.` };
  }
  return { ok: true };
}

import type { Metadata } from "next";
import { SettingsView } from "@/components/dashboard/settings-view";
import { requireUser } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { getPlan } from "@/lib/server/plan";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const user = await requireUser();
  const [plan, [ids]] = await Promise.all([
    getPlan(user.id),
    db()<{ google: boolean; apple: boolean }[]>`select google_sub is not null as google, apple_sub is not null as apple from public.profiles where id = ${user.id}`,
  ]);
  // accounts made in the app may use Sign in with Apple instead of Google
  const signIn = [ids?.google && "Google", ids?.apple && "Apple"].filter(Boolean).join(" or ") || "Google";
  // a renewing App Store / Google Play plan isn't stopped by deleting the account, so the page warns first
  const store = (plan.source === "app_store" || plan.source === "play_store") && plan.tier === "pro" && plan.status !== "cancelled" ? plan.source : null;
  return <SettingsView name={user.name ?? ""} email={user.email} timezone={user.timezone} hasPassword={user.hasPassword} storePlan={store} signIn={signIn} />;
}

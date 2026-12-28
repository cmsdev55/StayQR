import { env } from "../env.js";

/** Cancel a website subscription at the end of its paid period (account deletion from the app). */
export async function cancelPolarSubscription(id: string) {
  if (!env.polarToken) throw new Error("POLAR_ACCESS_TOKEN is not set");
  const res = await fetch(`${env.polarApi}/subscriptions/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", Accept: "application/json", Authorization: `Bearer ${env.polarToken}` },
    body: JSON.stringify({ cancel_at_period_end: true }),
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`Polar cancel ${id} failed: ${res.status} ${(await res.text()).slice(0, 200)}`);
}

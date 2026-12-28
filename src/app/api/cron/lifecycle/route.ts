import { env } from "@/lib/server/env";
import { runLifecycle } from "@/lib/server/lifecycle";

export const dynamic = "force-dynamic";

/** Daily (vercel.json): renewal reminders and review requests. The thank-you email goes from the Polar webhook. */
export async function GET(req: Request) {
  if (!env.cronSecret || req.headers.get("authorization") !== `Bearer ${env.cronSecret}`) return new Response("Unauthorized", { status: 401 });
  return Response.json(await runLifecycle());
}

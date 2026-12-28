import { unsubscribe, userFromUnsubscribeToken } from "@/lib/server/lifecycle";

export const dynamic = "force-dynamic";

/**
 * RFC 8058 one-click unsubscribe: the mail app POSTs here when someone presses its own Unsubscribe button. The link in
 * the email body goes to /email/unsubscribe instead, which asks first (link scanners open links but don't press buttons).
 */
export async function POST(req: Request) {
  const id = userFromUnsubscribeToken(new URL(req.url).searchParams.get("t"));
  if (!id) return new Response("Invalid link", { status: 400 });
  await unsubscribe(id);
  return new Response("Unsubscribed", { status: 200 });
}

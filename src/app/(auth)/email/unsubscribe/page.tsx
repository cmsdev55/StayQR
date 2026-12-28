import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "@/components/link";
import { Button } from "@/components/ui/button";
import { unsubscribe, userFromUnsubscribeToken } from "@/lib/server/lifecycle";

export const metadata: Metadata = { title: "Unsubscribe", robots: { index: false, follow: false } };

async function confirm(formData: FormData) {
  "use server";
  const t = formData.get("t");
  const id = userFromUnsubscribeToken(t);
  if (!id) redirect("/email/unsubscribe?invalid=1");
  await unsubscribe(id);
  redirect(`/email/unsubscribe?done=1&t=${encodeURIComponent(String(t))}`);
}

/** From the link in a review-request email. Asks before unsubscribing, so a mail scanner opening the link changes nothing. */
export default async function UnsubscribePage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const { t, done } = await searchParams;
  const valid = !!userFromUnsubscribeToken(t);
  return (
    <div>
      <h1 className="font-display text-display-md font-semibold text-fg">{done ? "You're unsubscribed" : valid ? "Unsubscribe from review requests?" : "This link doesn't work"}</h1>
      <p className="mt-3 text-body text-fg-muted">
        {done
          ? "We won't send you review requests or other emails like it. You'll still get emails about your account, such as receipts, renewal reminders and password resets."
          : valid
            ? "You'll stop getting review requests and other emails like it. Emails about your account, such as receipts, renewal reminders and password resets, still come."
            : "The unsubscribe link is incomplete or has been changed. Use the link in the email again, or reply to that email and we'll take you off the list."}
      </p>
      {valid && !done && (
        <form action={confirm} className="mt-6">
          <input type="hidden" name="t" value={t} />
          <Button type="submit">Unsubscribe</Button>
        </form>
      )}
      <p className="mt-8 text-body-sm text-fg-subtle">
        <Link href="/" className="underline decoration-line-strong underline-offset-4 hover:text-fg">Back to EndureQR</Link>
      </p>
    </div>
  );
}

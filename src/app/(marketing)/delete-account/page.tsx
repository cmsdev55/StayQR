import type { Metadata } from "next";
import Link from "@/components/link";
import { Breadcrumbs } from "@/components/content/breadcrumbs";
import { JsonLd, breadcrumbLd, pageGraph, webPageLd } from "@/components/content/json-ld";
import { SectionHeading } from "@/components/ui/section-heading";
import { COMPANY } from "@/content/company";

/** The account-deletion page app stores ask for: how to delete an EndureQR account, and what happens to the data. */
export const metadata: Metadata = {
  title: { absolute: "Delete your EndureQR account: app, website or email" },
  description: "How to delete your EndureQR account in the Android or iPhone app, on endureqr.com or by email, what we delete, what we keep and for how long.",
  alternates: { canonical: "/delete-account" },
};

const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Delete your account", path: "/delete-account" },
];

const WAYS = [
  {
    title: "In the EndureQR app",
    steps: ["Open the EndureQR app and sign in.", "Tap Account at the bottom right.", "Tap Delete account, then confirm."],
  },
  {
    title: "On endureqr.com",
    steps: ["Log in at endureqr.com.", "Open Settings in your dashboard.", "Under Delete account, type DELETE and confirm."],
  },
  {
    title: "By email",
    steps: [`Email ${COMPANY.email.privacy} from the address you signed up with.`, "Ask us to delete your account.", `We confirm and delete it within ${COMPANY.replyWithin}.`],
  },
];

const link = "text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg";

export default function DeleteAccountPage() {
  return (
    <main>
      <JsonLd data={breadcrumbLd(CRUMBS)} />
      <JsonLd data={pageGraph(webPageLd({ path: "/delete-account", name: "Delete your EndureQR account" }))} />
      <section aria-labelledby="delete-title" className="noise bg-grid relative isolate overflow-hidden pb-24 pt-28 sm:pt-36 lg:pb-32">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <Breadcrumbs items={CRUMBS} />
          <SectionHeading
            as="h1"
            id="delete-title"
            immediate
            className="mt-6"
            title="Delete your *EndureQR account.*"
            intro="You can delete your EndureQR account, made in the app or on the website, in any of three ways. It's the same account everywhere, so deleting it once removes it from the app and the website."
          />
          <ol className="mt-14 grid gap-4 md:grid-cols-3 lg:gap-5">
            {WAYS.map((w, i) => (
              <li key={w.title} className="glass flex flex-col rounded-lg p-6 sm:p-8" data-reveal="" style={{ ["--stagger" as string]: i }}>
                <h2 className="font-display text-h4 font-semibold text-fg">{w.title}</h2>
                <ol className="mt-4 grid list-decimal gap-2 pl-5 text-body-sm text-fg-muted">
                  {w.steps.map((s) => <li key={s}>{s}</li>)}
                </ol>
              </li>
            ))}
          </ol>
          <div className="mt-14 grid max-w-[64ch] gap-4 text-body text-fg-muted">
            <h2 className="font-display text-h4 font-semibold text-fg">What we delete</h2>
            <p>Your account: name, email address, password, settings, folders and sign-ins on every device. Your digital business cards and their photos, and any review you wrote.</p>
            <h2 className="mt-4 font-display text-h4 font-semibold text-fg">What we keep, and for how long</h2>
            <p>
              Printed codes keep working. Each dynamic code you made stays as a redirect record (its short link, the address it points to, and the anonymous scan counts it has
              collected), no longer linked to any account, so nobody can edit it again. Scan records never held full IP addresses.
            </p>
            <p>Order records stay for as long as tax law requires, usually up to 7 years. The rest is deleted at once, and is gone from backups within 90 days.</p>
            <h2 className="mt-4 font-display text-h4 font-semibold text-fg">Subscriptions</h2>
            <p>
              Deleting on the website cancels a plan bought on endureqr.com. A plan bought in the app is billed by Google Play or Apple:
              cancel it in the Play Store or in your Apple ID&apos;s subscriptions as well, or it keeps renewing.
            </p>
            <p>
              Scan history in the app stays on your phone and never reaches us; uninstalling the app removes it. For more, see our{" "}
              <Link href="/privacy" className={link}>Privacy Policy</Link> or <Link href="/contact" className={link}>contact us</Link>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

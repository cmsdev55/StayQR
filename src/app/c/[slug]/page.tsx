import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Link from "@/components/link";
import { Card3D } from "@/components/card/card-3d";
import { CardView } from "@/components/card/card-view";
import { cardName } from "@/lib/card";
import { getPublicCard } from "@/lib/server/cards";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getPublicCard((await params).slug);
  const name = c ? cardName(c.card) || c.card.company : "";
  const sub = c ? [c.card.title, c.card.company].filter(Boolean).join(", ") : "";
  // people's cards are private pages: shared by scan or link, never listed in search
  return {
    title: name ? `${name} · Business card` : "Business card",
    description: sub || "Digital business card made with EndureQR.",
    robots: { index: false, follow: false },
    openGraph: name ? { title: name, description: sub || undefined } : undefined,
  };
}

/** A digital business card, opened by scanning its QR code or from a shared link. */
export default async function CardPage({ params }: Props) {
  const c = await getPublicCard((await params).slug);
  if (!c) notFound();
  if (c.paused) redirect(`/p/${c.slug}`);
  if (c.disabled)
    return (
      <main className="grid min-h-[100svh] place-items-center bg-[#F4F5F7] px-4 text-center text-[#0B0D12]">
        <div className="max-w-[380px]">
          <h1 className="font-display text-[24px] font-semibold">This card has been switched off</h1>
          <p className="mt-3 text-[#4B5262]">EndureQR disabled this card after it was reported as harmful.</p>
        </div>
      </main>
    );
  return (
    <main className="min-h-[100svh] bg-[#F4F5F7] px-4 py-8 sm:py-14">
      <Card3D card={c.card} qrData={c.shortUrl} light className="mx-auto mb-8 w-full max-w-[420px]" />
      <CardView card={c.card} shareUrl={c.shortUrl} pageUrl={c.pageUrl} vcardHref={`/c/${c.slug}/vcard`} />
      <p className="mt-6 text-center text-[13px] text-[#6B7280]">
        Free digital business card by{" "}
        <Link href="/digital-business-card" className="font-medium text-[#0B0D12] underline decoration-black/20 underline-offset-4 hover:decoration-black">
          EndureQR
        </Link>
        . Make your own.
      </p>
    </main>
  );
}

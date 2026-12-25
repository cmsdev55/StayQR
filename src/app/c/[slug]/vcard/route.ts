import { cardName, cardVcard } from "@/lib/card";
import { getPublicCard } from "@/lib/server/cards";

export const dynamic = "force-dynamic";

/** "Save contact": the card as a .vcf file, which iPhone and Android open straight into their contacts app. */
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const c = await getPublicCard((await params).slug);
  if (!c || c.paused || c.disabled) return new Response("Not found", { status: 404, headers: { "x-robots-tag": "noindex" } });
  const file = (cardName(c.card) || c.card.company || "contact").replace(/[^\p{L}\p{N} _-]+/gu, "").trim().replace(/\s+/g, "-").slice(0, 60) || "contact";
  return new Response(cardVcard(c.card, c.pageUrl), {
    headers: {
      "content-type": "text/vcard; charset=utf-8",
      "content-disposition": `attachment; filename="${file.replace(/[^\x20-\x7e]/g, "_")}.vcf"; filename*=UTF-8''${encodeURIComponent(file)}.vcf`,
      "cache-control": "private, no-store",
      "x-robots-tag": "noindex",
    },
  });
}

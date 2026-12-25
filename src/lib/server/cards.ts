import "server-only";
import { cache } from "react";
import { cleanCard, type CardData } from "@/lib/card";
import { db } from "./db";
import { env, shortHost } from "./env";

export type PublicCard = { slug: string; card: CardData; paused: boolean; disabled: boolean; shortUrl: string; pageUrl: string };

/** The business card behind a slug, for the public card page and its vCard download. Null if it isn't a card. */
export const getPublicCard = cache(async (rawSlug: string): Promise<PublicCard | null> => {
  const slug = rawSlug.toLowerCase();
  if (!/^[a-z0-9]{4,12}$/.test(slug)) return null;
  const [row] = await db()<{ card: unknown; paused: boolean; disabled_at: Date | null }[]>`
    select design -> 'card' as card, paused, disabled_at from public.codes where slug = ${slug} and design ? 'card'`;
  if (!row) return null;
  return {
    slug,
    card: cleanCard(row.card),
    paused: row.paused,
    disabled: !!row.disabled_at,
    shortUrl: `https://${shortHost()}/r/${slug}`,
    pageUrl: `${env.siteUrl}/c/${slug}`,
  };
});

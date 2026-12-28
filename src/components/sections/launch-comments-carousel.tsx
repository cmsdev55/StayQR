"use client";

import { Marquee } from "@/components/ui/marquee";
import type { LaunchComment } from "@/content/launch-comments";

/** Two initials, from the first and last word ("Duc Huynh Van" → "DV", "Johan" → "J"). */
function initials(name: string) {
  const words = name.replace(/[^\p{L}\s]/gu, "").trim().split(/\s+/);
  return (words[0][0] + (words.length > 1 ? words[words.length - 1][0] : "")).toUpperCase();
}

/** A steady hue per name, so each person keeps the same avatar colour on every visit. */
function hue(name: string) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.codePointAt(0)!) % 360;
  return h;
}

function Card({ c }: { c: LaunchComment }) {
  return (
    <figure className="glass flex w-[300px] shrink-0 flex-col rounded-lg p-6 sm:w-[380px]">
      <svg width="22" height="18" viewBox="0 0 22 18" fill="currentColor" className="text-accent-text" aria-hidden>
        <path d="M0 18V10.6C0 4.9 3 1.4 8.9 0l1 2.3C6.6 3.4 5 5.4 4.8 8.2H9V18H0zm12 0V10.6C12 4.9 15 1.4 20.9 0l1 2.3c-3.3 1.1-4.9 3.1-5.1 5.9H21V18h-9z" />
      </svg>
      <blockquote cite={c.source} className="mt-4 flex-1 whitespace-normal text-body-sm text-fg-muted">
        <p>{c.quote}</p>
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span
          className="grid size-10 shrink-0 place-items-center rounded-full font-mono text-[13px] font-semibold text-white"
          style={{ backgroundColor: `hsl(${hue(c.name)} 45% 40%)` }}
          aria-hidden
        >
          {initials(c.name)}
        </span>
        <span className="text-body-sm font-medium text-fg">{c.name}</span>
      </figcaption>
    </figure>
  );
}

/** Two rows of comment cards moving in opposite directions, slowing on hover (reduced motion: a static grid). */
export function LaunchCommentsCarousel({ items }: { items: LaunchComment[] }) {
  const rows = [items.filter((_, i) => i % 2 === 0), items.filter((_, i) => i % 2 === 1)];
  return (
    <div className="relative">
      <div className="[mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        <Marquee speed={30} gap={16}>
          {rows[0].map((c) => <Card key={c.name} c={c} />)}
        </Marquee>
        <Marquee speed={24} reverse gap={16} className="mt-4">
          {rows[1].map((c) => <Card key={c.name} c={c} />)}
        </Marquee>
      </div>
    </div>
  );
}

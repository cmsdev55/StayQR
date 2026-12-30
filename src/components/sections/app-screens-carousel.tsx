"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { cn } from "@/lib/utils";

export type AppScreen = { src: string; alt: string; title: string; body: string };

/** Page scroll it takes to move one screen along, in viewport heights. */
const PER_SCREEN_VH = 55;

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {dir === "left" ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 6l6 6-6 6" />}
    </svg>
  );
}

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * App screens in phone frames, driven by the page scroll: the section pins to the screen while scrolling down
 * moves the phones from one to the next, then the page carries on. Arrows and dots scroll the page to a screen.
 * Reduced motion: no pinning, just a row you can swipe (the motion-reduce: classes switch the layout in CSS).
 */
export function AppScreensCarousel({
  screens,
  eyebrow,
  title,
  accent,
  id,
}: {
  screens: AppScreen[];
  eyebrow: string;
  /** The heading; `accent` is the part set in the accent colour after it. */
  title: string;
  accent: string;
  id: string;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const last = screens.length - 1;

  // Pinned mode: page scroll → position along the row (0 … last), set straight on the elements every frame.
  useEffect(() => {
    if (reducedMotion()) return;
    const box = outer.current;
    const row = track.current;
    if (!box || !row) return;
    let frame = 0;
    let shown = -1;
    const paint = () => {
      const slides = [...row.children] as HTMLElement[];
      if (slides.length < 2) return;
      const total = box.offsetHeight - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -box.getBoundingClientRect().top / total)) : 0;
      const pos = p * last;
      const step = slides[1].offsetLeft - slides[0].offsetLeft;
      row.style.transform = `translate3d(${-pos * step}px,0,0)`;
      slides.forEach((s, i) => {
        const d = Math.min(1, Math.abs(i - pos));
        const inner = s.firstElementChild as HTMLElement;
        inner.style.transform = `scale(${1 - d * 0.12})`;
        inner.style.opacity = String(1 - d * 0.55);
        inner.style.filter = `saturate(${1 - d * 0.5})`;
      });
      const now = Math.round(pos);
      if (now !== shown) { shown = now; setActive(now); }
    };
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(paint); };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(frame); };
  }, [last]);

  // Swipe mode (reduced motion): which slide is nearest the middle of the row.
  useEffect(() => {
    if (!reducedMotion()) return;
    const row = track.current;
    if (!row) return;
    const onScroll = () => {
      const mid = row.scrollLeft + row.clientWidth / 2;
      let best = 0;
      let dist = Infinity;
      [...row.children].forEach((c, i) => {
        const s = c as HTMLElement;
        const d = Math.abs(s.offsetLeft + s.clientWidth / 2 - mid);
        if (d < dist) { dist = d; best = i; }
      });
      setActive(best);
    };
    row.addEventListener("scroll", onScroll, { passive: true });
    return () => row.removeEventListener("scroll", onScroll);
  }, []);

  const go = useCallback((i: number) => {
    const target = Math.max(0, Math.min(last, i));
    if (reducedMotion()) {
      const row = track.current;
      const slide = row?.children[target] as HTMLElement | undefined;
      if (row && slide) row.scrollTo({ left: slide.offsetLeft - (row.clientWidth - slide.clientWidth) / 2 });
      return;
    }
    const box = outer.current;
    if (!box) return;
    const total = box.offsetHeight - window.innerHeight;
    const top = box.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (total * target) / last + 1, behavior: "smooth" });
  }, [last]);

  const now = screens[active];

  return (
    <div
      ref={outer}
      className="relative motion-reduce:!h-auto"
      style={{ height: `calc(100svh + ${last * PER_SCREEN_VH}svh)` }}
    >
      <div
        role="region"
        aria-roledescription="carousel"
        aria-labelledby={id}
        className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pb-6 pt-20 motion-reduce:static motion-reduce:h-auto motion-reduce:py-20"
      >
        <div className="px-4 text-center">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={id} className="mt-3 font-display text-display-md font-semibold text-fg [text-wrap:balance]">
            {title} <span className="text-accent-text">{accent}</span>
          </h2>
        </div>

        <ul
          ref={track}
          className="mt-6 flex gap-6 px-[calc(50%-var(--w)/2)] will-change-transform sm:gap-10 motion-reduce:snap-x motion-reduce:snap-mandatory motion-reduce:overflow-x-auto motion-reduce:[scrollbar-width:none] motion-reduce:[&::-webkit-scrollbar]:hidden"
          style={{ ["--w" as string]: "min(270px, max(170px, calc((100svh - 380px) * 0.45)))" }}
        >
          {screens.map((s, i) => (
            <li
              key={s.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${screens.length}: ${s.title}`}
              className="w-[var(--w)] shrink-0 motion-reduce:snap-center"
            >
              <div className={cn("origin-center", i !== active && "motion-reduce:scale-[0.88] motion-reduce:opacity-45")}>
                <PhoneFrame src={s.src} alt={s.alt} />
              </div>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-6 flex w-full max-w-[560px] flex-col items-center px-4 text-center">
          <p aria-live="polite" className="min-h-[3.75rem]">
            <span className="block font-display text-h4 font-semibold text-fg sm:text-h3">{now.title}</span>
            <span className="mt-1.5 block text-body-sm text-fg-muted">{now.body}</span>
          </p>
          <div className="mt-4 flex items-center gap-4">
            <button
              type="button"
              onClick={() => go(active - 1)}
              disabled={active === 0}
              aria-label="Previous screen"
              className="glass grid size-11 place-items-center rounded-full border border-line text-fg transition-[border-color,opacity] hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-40"
            >
              <Arrow dir="left" />
            </button>
            <div className="flex items-center gap-1">
              {screens.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show screen ${i + 1}: ${s.title}`}
                  aria-current={i === active ? "true" : undefined}
                  className="grid h-11 w-6 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span className={cn("block h-2 rounded-full transition-all duration-300", i === active ? "w-6 bg-accent" : "w-2 bg-fg-subtle/50")} />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(active + 1)}
              disabled={active === last}
              aria-label="Next screen"
              className="glass grid size-11 place-items-center rounded-full border border-line text-fg transition-[border-color,opacity] hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-40"
            >
              <Arrow dir="right" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

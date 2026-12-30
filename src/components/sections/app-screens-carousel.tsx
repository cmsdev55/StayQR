"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { cn } from "@/lib/utils";

export type AppScreen = { src: string; alt: string; title: string; body: string };

const AUTOPLAY_MS = 4500;

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {dir === "left" ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 6l6 6-6 6" />}
    </svg>
  );
}

/**
 * Swipeable row of app screens in phone frames, the middle one in focus. Arrows and dots move it; it also moves
 * on its own while on screen, and stops for good once someone swipes, clicks, hovers or tabs into it.
 * Reduced motion: no autoplay and no smooth scrolling.
 */
export function AppScreensCarousel({ screens }: { screens: AppScreen[] }) {
  const track = useRef<HTMLUListElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);

  const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const go = useCallback((i: number) => {
    const el = track.current;
    const slide = el?.children[i] as HTMLElement | undefined;
    if (!el || !slide) return;
    el.scrollTo({ left: slide.offsetLeft - (el.clientWidth - slide.clientWidth) / 2, behavior: reduced() ? "auto" : "smooth" });
  }, []);

  // Which slide sits nearest the middle.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const mid = el.scrollLeft + el.clientWidth / 2;
        let best = 0;
        let dist = Infinity;
        [...el.children].forEach((c, i) => {
          const s = c as HTMLElement;
          const d = Math.abs(s.offsetLeft + s.clientWidth / 2 - mid);
          if (d < dist) { dist = d; best = i; }
        });
        setActive(best);
      });
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { el.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(frame); };
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (stopped || hover || !visible || reduced()) return;
    const t = window.setTimeout(() => go((active + 1) % screens.length), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [active, stopped, hover, visible, go, screens.length]);

  const stop = () => setStopped(true);
  const now = screens[active];

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label="Screens from the EndureQR app"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocusCapture={stop}
      onPointerDown={stop}
      onWheel={(e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) stop(); }}
    >
      <ul
        ref={track}
        className="relative flex snap-x snap-mandatory gap-5 overflow-x-auto px-[calc(50%-120px)] pb-8 pt-4 [scrollbar-width:none] sm:gap-8 sm:px-[calc(50%-135px)] [&::-webkit-scrollbar]:hidden"
      >
        {screens.map((s, i) => (
          <li
            key={s.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${screens.length}: ${s.title}`}
            className="w-[240px] shrink-0 snap-center sm:w-[270px]"
          >
            {/* a tap on a side phone brings it to the middle; keyboard users have the dots and arrows */}
            <div
              onClick={() => go(i)}
              className={cn(
                "block w-full cursor-pointer transition-[transform,opacity,filter] duration-500 ease-out motion-reduce:transition-none",
                i === active ? "scale-100 opacity-100" : "scale-[0.88] opacity-45 saturate-50",
              )}
            >
              <PhoneFrame src={s.src} alt={s.alt} />
            </div>
          </li>
        ))}
      </ul>

      <div className="mx-auto flex max-w-[560px] flex-col items-center px-4 text-center">
        <p aria-live="polite" className="min-h-[4.5rem]">
          <span className="block font-display text-h3 font-semibold text-fg">{now.title}</span>
          <span className="mt-2 block text-body-sm text-fg-muted">{now.body}</span>
        </p>
        <div className="mt-6 flex items-center gap-4">
          <button
            type="button"
            onClick={() => { stop(); go((active - 1 + screens.length) % screens.length); }}
            aria-label="Previous screen"
            className="glass grid size-11 place-items-center rounded-full border border-line text-fg transition-colors hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Arrow dir="left" />
          </button>
          <div className="flex items-center gap-1">
            {screens.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => { stop(); go(i); }}
                aria-label={`Show screen ${i + 1}: ${s.title}`}
                aria-current={i === active ? "true" : undefined}
                className="grid h-11 w-6 place-items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-full"
              >
                <span className={cn("block h-2 rounded-full transition-all duration-300", i === active ? "w-6 bg-accent" : "w-2 bg-fg-subtle/50")} />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => { stop(); go((active + 1) % screens.length); }}
            aria-label="Next screen"
            className="glass grid size-11 place-items-center rounded-full border border-line text-fg transition-colors hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Arrow dir="right" />
          </button>
        </div>
      </div>
    </div>
  );
}

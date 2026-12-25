"use client";

import { useEffect, useRef, useState } from "react";
import { cardName, type CardData } from "@/lib/card";
import { CARD_SIZES, drawCardSide, type CardSize } from "@/lib/card-print";
import { cn } from "@/lib/utils";

/**
 * The printed card in 3D: drag (or swipe) to turn it all the way round, let go and it keeps spinning, then settles
 * on the nearest side. Both faces are drawn by the same code that makes the print files, so what you see is what
 * gets printed. Arrow keys turn it, Enter or the Flip button flips it.
 */
export function Card3D({
  card,
  qrData,
  size = "us",
  autoSpin = false,
  light = false,
  className,
}: {
  card: CardData;
  qrData: string;
  size?: CardSize;
  /** Slowly turn on its own until someone touches it (landing page). */
  autoSpin?: boolean;
  /** Controls for a light page background (the public card page). */
  light?: boolean;
  className?: string;
}) {
  const dim = CARD_SIZES.find((s) => s.value === size)!;
  const wrap = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const front = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLDivElement>(null);
  const sheen = useRef<HTMLDivElement>(null);
  const state = useRef({ y: autoSpin ? -18 : 0, x: 0, vy: 0, tiltX: 0, tiltY: 0, drag: false, lastX: 0, lastY: 0, lastT: 0, target: null as number | null, spin: autoSpin, raf: 0 });
  const [side, setSide] = useState<"front" | "back">("front");
  const [ready, setReady] = useState(false);

  // draw both faces (debounced while typing in the editor)
  useEffect(() => {
    let live = true;
    const t = setTimeout(async () => {
      const w = wrap.current?.clientWidth || 360;
      const scale = (w * Math.min(2.5, window.devicePixelRatio || 1)) / dim.w;
      const [f, b] = await Promise.all([
        drawCardSide(card, { size, side: "front", scale, qrData }),
        drawCardSide(card, { size, side: "back", scale, qrData }),
      ]);
      if (!live) return;
      for (const [el, cv] of [[front.current, f], [back.current, b]] as const) {
        if (!el) continue;
        cv.className = "absolute inset-0 size-full";
        cv.setAttribute("aria-hidden", "true");
        el.replaceChildren(cv);
      }
      setReady(true);
    }, ready ? 160 : 0);
    return () => {
      live = false;
      clearTimeout(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [card, qrData, size]);

  // animation loop: spin, momentum, settle, tilt
  useEffect(() => {
    const s = state.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) s.spin = false;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (wrap.current) io.observe(wrap.current);
    const tick = () => {
      if (visible) {
        if (s.spin && !s.drag) s.y += 0.35;
        else if (!s.drag) {
          if (Math.abs(s.vy) > 0.15 && !reduced) {
            s.y += s.vy;
            s.vy *= 0.94;
          } else {
            s.vy = 0;
            const goal = s.target ?? Math.round(s.y / 180) * 180;
            const d = goal - s.y;
            s.y += Math.abs(d) < 0.05 ? d : d * (reduced ? 1 : 0.12);
            if (Math.abs(d) < 0.05) s.target = null;
          }
          s.x += (0 - s.x) * 0.1;
        }
        const ry = s.y + s.tiltY, rx = s.x + s.tiltX;
        if (body.current) body.current.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        // light sweeps across the card as it turns
        if (sheen.current) {
          const a = ((ry % 360) + 360) % 360;
          sheen.current.style.setProperty("--sheen", `${(((a + 90) % 180) / 180) * 140 - 20}%`);
        }
        const facing = Math.cos((ry * Math.PI) / 180) >= 0 ? "front" : "back";
        setSide((cur) => (cur === facing ? cur : facing));
      }
      s.raf = requestAnimationFrame(tick);
    };
    s.raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(s.raf);
      io.disconnect();
    };
  }, []);

  const s = state.current;
  const onDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    Object.assign(s, { drag: true, spin: false, target: null, vy: 0, lastX: e.clientX, lastY: e.clientY, lastT: performance.now(), tiltX: 0, tiltY: 0 });
  };
  const onMove = (e: React.PointerEvent) => {
    if (s.drag) {
      const dx = e.clientX - s.lastX, dy = e.clientY - s.lastY;
      const now = performance.now();
      s.y += dx * 0.5;
      s.x = Math.max(-28, Math.min(28, s.x - dy * 0.3));
      s.vy = (dx * 0.5 * 16) / Math.max(8, now - s.lastT);
      Object.assign(s, { lastX: e.clientX, lastY: e.clientY, lastT: now });
    } else if (e.pointerType === "mouse" && wrap.current) {
      // gentle tilt towards the cursor while hovering
      const r = wrap.current.getBoundingClientRect();
      s.tiltY = ((e.clientX - r.left) / r.width - 0.5) * 16;
      s.tiltX = -((e.clientY - r.top) / r.height - 0.5) * 12;
    }
  };
  const onUp = () => {
    s.drag = false;
  };
  const flip = () => {
    s.spin = false;
    s.vy = 0;
    s.target = (Math.round(s.y / 180) + 1) * 180;
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      s.spin = false;
      s.target = (Math.round(s.y / 180) + (e.key === "ArrowRight" ? 1 : -1)) * 180;
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      flip();
    }
  };

  const name = cardName(card) || card.company || "Business card";
  return (
    <div className={cn("select-none", className)}>
      <div
        ref={wrap}
        tabIndex={0}
        role="group"
        aria-roledescription="3D business card"
        aria-label={`${name}: printed business card, showing the ${side}. Drag, or use the arrow keys, to turn it.`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerLeave={() => Object.assign(s, { tiltX: 0, tiltY: 0 })}
        onKeyDown={onKey}
        className="relative cursor-grab touch-pan-y rounded-[14px] outline-none [perspective:1100px] focus-visible:ring-2 focus-visible:ring-accent active:cursor-grabbing"
        style={{ aspectRatio: `${dim.w} / ${dim.h}` }}
      >
        <div ref={body} className="absolute inset-0 [transform-style:preserve-3d]">
          {/* front */}
          <div className="absolute inset-0 overflow-hidden rounded-[3.5%/6%] bg-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)] [backface-visibility:hidden]">
            <div ref={front} className="absolute inset-0" />
            <div ref={sheen} className="pointer-events-none absolute inset-0 [background:linear-gradient(105deg,transparent_calc(var(--sheen,50%)-18%),rgba(255,255,255,0.45)_var(--sheen,50%),transparent_calc(var(--sheen,50%)+18%))] mix-blend-soft-light" />
          </div>
          {/* back, turned half a revolution so it faces the other way */}
          <div className="absolute inset-0 overflow-hidden rounded-[3.5%/6%] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)] [backface-visibility:hidden] [transform:rotateY(180deg)]" style={{ background: card.accent }}>
            <div ref={back} className="absolute inset-0" />
          </div>
        </div>
        {!ready && <div className={cn("absolute inset-0 animate-pulse rounded-[14px]", light ? "bg-black/5" : "bg-glass-strong")} aria-hidden />}
      </div>
      <div className="mt-4 flex items-center justify-center gap-3">
        <p className={cn("font-mono text-[11px] uppercase tracking-[0.08em]", light ? "text-[#6B7280]" : "text-fg-subtle")} aria-hidden>
          Drag to turn · {side}
        </p>
        <button type="button" onClick={flip} className={cn("h-8 rounded-full border px-3 text-body-sm font-medium transition-colors", light ? "border-black/15 text-[#0B0D12] hover:bg-black/[0.04]" : "border-line text-fg hover:border-line-strong hover:bg-glass-strong")}>
          Flip card
        </button>
      </div>
    </div>
  );
}

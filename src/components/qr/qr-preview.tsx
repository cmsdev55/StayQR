"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import type QRCodeStyling from "qr-code-styling";
import { stylingOptions, type QrDesign } from "@/lib/qr-design";
import { paintSvg } from "@/components/qr/qr-canvas";
import { downloadQr } from "@/lib/qr-export";
import { cn } from "@/lib/utils";

export type QrPreviewHandle = {
  /** Export at print size with a quiet zone. */
  download: (ext: "svg" | "png" | "jpeg" | "pdf", name?: string) => Promise<void>;
};

/**
 * Live qr-code-styling preview. The library is fetched only when the preview nears the viewport;
 * until then (and on the server) the `placeholder` matrix is drawn so the box never shifts.
 * Every change crossfades from a ghost of the previous render.
 * The code is painted on a <canvas>, never put in the DOM as SVG: session recordings (Microsoft Clarity) copy the DOM,
 * so an SVG of someone's WiFi or contact code could be scanned from a replay; canvas pixels are not recorded.
 */
export const QrPreview = forwardRef<QrPreviewHandle, {
  data: string;
  design: QrDesign;
  size: number;
  placeholder: string[];
  className?: string;
  onRender?: () => void;
}>(function QrPreview({ data, design, size, placeholder, className, onRender }, ref) {
  const box = useRef<HTMLDivElement>(null);
  const live = useRef<HTMLCanvasElement>(null);
  const ghost = useRef<HTMLCanvasElement>(null);
  const qr = useRef<QRCodeStyling | null>(null);
  const [ready, setReady] = useState(false);
  // the placeholder stays until the first real frame is painted, so the box never flashes empty
  const [painted, setPainted] = useState(false);
  const latest = useRef({ data, design });
  latest.current = { data, design };

  // load the library when we're close to view
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let dead = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        import("qr-code-styling").then(({ default: Q }) => {
          if (dead || !live.current) return;
          // never appended: the SVG stays off the page and only its pixels are shown (see above)
          qr.current = new Q({ ...stylingOptions(latest.current.data, latest.current.design, size), type: "svg" });
          setReady(true);
        });
      },
      { rootMargin: "600px" },
    );
    io.observe(el);
    return () => {
      dead = true;
      io.disconnect();
    };
  }, [size]);

  // live updates, with a crossfade from the previous frame
  useEffect(() => {
    if (!ready || !qr.current || !live.current || !ghost.current) return;
    let stale = false;
    const t = setTimeout(async () => {
      const q = qr.current!;
      q.update(stylingOptions(data, design, size));
      let svg: Blob | null = null;
      try {
        svg = (await q.getRawData("svg")) as Blob | null;
      } catch {
        return;
      }
      if (stale || !svg || !live.current || !ghost.current) return;
      const l = live.current;
      const g = ghost.current;
      // ghost = the frame on screen now, so the new one can fade in over it
      g.width = l.width;
      g.height = l.height;
      if (l.width > 0) g.getContext("2d")?.drawImage(l, 0, 0);
      g.style.transition = "none";
      g.style.opacity = "1";
      try {
        await paintSvg(l, svg, size, size);
      } catch {
        return;
      }
      if (stale) return;
      requestAnimationFrame(() => {
        g.style.transition = "";
        g.style.opacity = "0";
      });
      setPainted(true);
      onRender?.();
    }, 110);
    return () => {
      stale = true;
      clearTimeout(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, data, design.dots, design.corners, design.fg, design.bg, design.logo, design.logoSize, design.ecl, size]);

  useImperativeHandle(ref, () => ({
    async download(ext, name = "endureqr-code") {
      // same pipeline as the free generator: frame, quiet zone and formats included
      await downloadQr(latest.current.data, latest.current.design, ext, 1024, name);
    },
  }));

  const n = placeholder.length;
  return (
    <div ref={box} className={cn("relative", className)} style={{ width: size, height: size }} aria-hidden>
      {!painted && n > 0 && (
        <svg viewBox={`0 0 ${n} ${n}`} width={size} height={size} className="absolute inset-0" shapeRendering="crispEdges">
          <rect width={n} height={n} fill={design.bg} />
          {placeholder.flatMap((row, r) =>
            [...row].map((ch, c) => (ch === "1" ? <rect key={`${r}-${c}`} x={c + 0.06} y={r + 0.06} width={0.88} height={0.88} rx={0.3} fill={design.fg} /> : null)),
          )}
        </svg>
      )}
      <canvas ref={live} width={0} height={0} className="absolute inset-0 block size-full" />
      <canvas ref={ghost} width={0} height={0} className="pointer-events-none absolute inset-0 block size-full opacity-0 transition-opacity duration-base ease-stay" />
    </div>
  );
});

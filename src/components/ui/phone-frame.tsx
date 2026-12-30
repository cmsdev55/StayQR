import { cn } from "@/lib/utils";

/**
 * A plain Android phone drawn in CSS around a real app screen (1080×2400 captures, shown at 600 px wide).
 * Every size is a share of the phone's width, so it can be any width the layout gives it.
 */
export function PhoneFrame({
  src,
  alt,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  /** Load straight away (the first phone people see). */
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative rounded-[15%/6.8%] bg-[#101217] p-[3.2%] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.10),inset_0_0_0_1px_rgba(255,255,255,0.06)]",
        className,
      )}
    >
      {/* power and volume keys */}
      <span aria-hidden className="absolute -right-[1.4%] top-[22%] h-[9%] w-[1.6%] rounded-r-sm bg-[#1b1e25]" />
      <span aria-hidden className="absolute -right-[1.4%] top-[34%] h-[14%] w-[1.6%] rounded-r-sm bg-[#1b1e25]" />
      <div className="relative overflow-hidden rounded-[12.5%/5.6%] bg-black" style={{ aspectRatio: "600 / 1333", containerType: "inline-size" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          width={600}
          height={1333}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* a clean status bar (the captures' own one is painted out) */}
        <div aria-hidden className="absolute inset-x-0 top-0 flex h-[3.4%] items-center justify-between px-[8%] pt-[1.2%] font-medium text-white/90" style={{ fontSize: "3.3cqw" }}>
          <span>9:41</span>
          <span className="flex items-center gap-[1.2cqw]">
            <svg viewBox="0 0 16 12" className="h-[2.6cqw] w-auto" fill="currentColor"><path d="M8 11.5 0.6 3.6a10.5 10.5 0 0 1 14.8 0z" /></svg>
            <svg viewBox="0 0 12 12" className="h-[2.6cqw] w-auto" fill="currentColor"><path d="M12 0v12H0z" /></svg>
            <svg viewBox="0 0 22 12" className="h-[2.6cqw] w-auto" fill="none" stroke="currentColor"><rect x="0.5" y="0.5" width="18" height="11" rx="3" /><rect x="2.5" y="2.5" width="12" height="7" rx="1.5" fill="currentColor" stroke="none" /><path d="M20.5 4v4" strokeLinecap="round" /></svg>
          </span>
        </div>
        {/* the punch-hole camera */}
        <span aria-hidden className="absolute left-1/2 top-[1.25%] aspect-square w-[3.6%] -translate-x-1/2 rounded-full bg-[#050608] ring-1 ring-white/10" />
      </div>
    </div>
  );
}

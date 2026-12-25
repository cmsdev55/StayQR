"use client";

import { useState } from "react";

/** Share the card link with the phone's share sheet, or copy it where sharing isn't available. */
export function CardShare({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    try {
      if (navigator.share) return await navigator.share({ title: title || "Business card", url });
    } catch (e) {
      if ((e as Error).name === "AbortError") return;
    }
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <button
      type="button"
      onClick={share}
      className="flex w-full items-center justify-center gap-2 border-t border-black/[0.07] px-6 py-4 text-[15px] font-medium text-[#0B0D12] transition-colors hover:bg-black/[0.03]"
      aria-live="polite"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v13" /></svg>
      {copied ? "Link copied" : "Share this card"}
    </button>
  );
}

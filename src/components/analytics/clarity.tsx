"use client";

import Link from "@/components/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

/**
 * Microsoft Clarity (session recordings and heatmaps) on public pages only, behind a consent choice.
 * - EEA, UK and Switzerland: nothing loads until the visitor accepts (Clarity enforces consent there too).
 * - Elsewhere: Clarity runs unless the visitor opts out in Cookie settings or sends Global Privacy Control.
 * The choice is kept in localStorage. Tool inputs and results carry data-clarity-mask, so recordings hide them.
 * Set NEXT_PUBLIC_CLARITY_ID to "" in an environment to switch it off there.
 */
// public id from the Clarity project page (it ships in the tag URL anyway); the env var can override it
const PROJECT_ID = process.env.NEXT_PUBLIC_CLARITY_ID ?? "zszzlv4x2g";
const STORE = "endureqr_analytics_consent";
const REGION = "endureqr_consent_region";
export const COOKIE_SETTINGS_EVENT = "endureqr:cookie-settings";
export const clarityEnabled = Boolean(PROJECT_ID);

type Choice = "granted" | "denied";
type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[][] };
type W = Window & { clarity?: ClarityFn };

const readChoice = (): Choice | null => {
  try {
    const v = localStorage.getItem(STORE);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
};
const saveChoice = (c: Choice) => {
  try {
    localStorage.setItem(STORE, c);
  } catch {}
};

function consent(analytics: Choice) {
  (window as W).clarity?.("consentv2", { ad_Storage: "denied", analytics_Storage: analytics });
}

function startClarity() {
  const w = window as W;
  if (!w.clarity) {
    // Microsoft's loader: a queue that holds calls until the tag arrives
    const q: ClarityFn = (...args: unknown[]) => {
      (q.q = q.q || []).push(args);
    };
    w.clarity = q;
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.clarity.ms/tag/${PROJECT_ID}`;
    document.head.appendChild(s);
  }
  consent("granted");
}

async function needsConsent(): Promise<boolean> {
  try {
    const cached = sessionStorage.getItem(REGION);
    if (cached) return cached === "1";
  } catch {}
  try {
    const r = await fetch("/api/consent-region", { cache: "no-store" });
    const { consentRequired } = (await r.json()) as { consentRequired: boolean };
    try {
      sessionStorage.setItem(REGION, consentRequired ? "1" : "0");
    } catch {}
    return consentRequired;
  } catch {
    return true;
  }
}

// Set when this component unmounts while Clarity runs; a remount (React Strict Mode) cancels it.
let leaveTimer: number | undefined;

export function Clarity() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (leaveTimer !== undefined) {
      window.clearTimeout(leaveTimer);
      leaveTimer = undefined;
    }
    if (!PROJECT_ID) return;
    const show = () => setOpen(true);
    window.addEventListener(COOKIE_SETTINGS_EVENT, show);
    const choice = readChoice();
    if (choice === "granted") startClarity();
    else if (choice === null) {
      const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
      needsConsent().then((required) => {
        if (required) setOpen(true);
        else if (!gpc) startClarity();
      });
    }
    return () => {
      window.removeEventListener(COOKIE_SETTINGS_EVENT, show);
      // This component lives only in the public-pages layout. A client-side move to the dashboard,
      // admin or login would leave the tag recording there, so reload once to drop it.
      if ((window as W).clarity) leaveTimer = window.setTimeout(() => window.location.reload(), 50);
    };
  }, []);

  if (!open) return null;

  const choose = (c: Choice) => {
    saveChoice(c);
    setOpen(false);
    if (c === "granted") startClarity();
    else if ((window as W).clarity) {
      // it was running: delete its cookies, then reload so the script is gone from this tab too
      consent("denied");
      window.setTimeout(() => window.location.reload(), 300);
    }
  };

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-text"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-lg border border-line-strong bg-bg-raised p-5 shadow-2xl sm:inset-x-6 sm:bottom-6 sm:p-6"
    >
      <h2 id="cookie-title" className="text-body font-semibold text-fg">
        Help us improve EndureQR?
      </h2>
      <p id="cookie-text" className="mt-2 text-body-sm text-fg-muted">
        With your OK, Microsoft Clarity records how visitors use our pages (clicks, scrolling, the pages you view) so we can see what to fix. It sets cookies only if you
        accept. What you type into our tools is hidden from recordings. See our{" "}
        <Link href="/privacy#cookies" className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">
          privacy policy
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button size="sm" variant="secondary" onClick={() => choose("denied")}>
          Reject
        </Button>
        <Button size="sm" onClick={() => choose("granted")}>
          Accept
        </Button>
      </div>
    </div>
  );
}

/** Footer link that reopens the choice; hidden while Clarity is off. */
export function CookieSettingsLink({ className }: { className?: string }) {
  if (!PROJECT_ID) return null;
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT))} className={className}>
      Cookie settings
    </button>
  );
}

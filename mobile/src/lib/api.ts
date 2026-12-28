/** EndureQR mobile API client (stayqr/api). Every error arrives as { error: { code, message } }. */
import { Platform } from "react-native";

import type { CardData } from "@/lib/card";
import type { QrDesign } from "@/lib/qr-design";

export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "https://endureqr-api-production.up.railway.app";
export const PLATFORM: "ios" | "android" = Platform.OS === "android" ? "android" : "ios";

export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string, public extra: Record<string, unknown> = {}) {
    super(message);
  }
}

let token: string | null = null;
let onUnauthorized: (() => void) | null = null;
export const setToken = (t: string | null) => {
  token = t;
};
export const setUnauthorizedHandler = (fn: (() => void) | null) => {
  onUnauthorized = fn;
};

export async function api<T>(path: string, init: { method?: string; body?: unknown; auth?: boolean } = {}): Promise<T> {
  const headers: Record<string, string> = { accept: "application/json" };
  if (init.body !== undefined) headers["content-type"] = "application/json";
  if (token && init.auth !== false) headers.authorization = `Bearer ${token}`;
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, { method: init.method ?? (init.body !== undefined ? "POST" : "GET"), headers, body: init.body !== undefined ? JSON.stringify(init.body) : undefined });
  } catch {
    throw new ApiError(0, "offline", "Can't reach EndureQR. Check your connection and try again.");
  }
  const text = await res.text();
  let json: unknown = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    /* not JSON (a proxy error page) */
  }
  if (!res.ok) {
    const e = (json as { error?: { code?: string; message?: string } } | null)?.error;
    if (res.status === 401 && token && init.auth !== false) onUnauthorized?.();
    const { code, message, ...extra } = (e ?? {}) as { code?: string; message?: string };
    throw new ApiError(res.status, code ?? "http_error", message ?? "Something went wrong. Please try again.", extra);
  }
  return json as T;
}

/** A signed-in text download (the scans CSV). */
export async function apiText(path: string): Promise<string> {
  const res = await fetch(`${API_URL}${path}`, { headers: token ? { authorization: `Bearer ${token}` } : {} }).catch(() => {
    throw new ApiError(0, "offline", "Can't reach EndureQR. Check your connection and try again.");
  });
  if (!res.ok) throw new ApiError(res.status, "http_error", "Couldn't download that. Please try again.");
  return res.text();
}

// ── Shapes (match api/src/lib/types.ts and plan.ts) ─────────────────────

export type User = { id: string; email: string; name: string | null; timezone?: string; verified?: boolean; hasPassword?: boolean };
export type BillingSource = "web" | "app_store" | "play_store";
export type Plan = {
  tier: "free" | "pro" | "lifetime";
  plan: "pro-monthly" | "pro-yearly" | "lifetime" | null;
  status: string | null;
  renewsAt: string | null;
  endsAt: string | null;
  source: BillingSource | null;
  manageUrl: string | null;
  pro: boolean;
  canEdit: boolean;
  canCreate: boolean;
  canEditCards: boolean;
  canCreateCard: boolean;
  lapsed: boolean;
  usage: { codes: number; cards: number; freeCodes: number; freeCards: number };
};
export type Session = { token: string; expiresInDays: number; created: boolean; user: User; plan: Plan };

export type DashCode = {
  id: string;
  slug: string;
  kind: "link" | "card";
  name: string;
  folderId: string | null;
  folderName: string | null;
  destination: string;
  shortUrl: string;
  qrValue: string;
  pageUrl: string | null;
  iosUrl: string | null;
  androidUrl: string | null;
  paused: boolean;
  pauseMessage: string | null;
  pauseUntil: string | null;
  disabled: boolean;
  scans30: number;
  delta: number;
  spark: number[];
  created: string;
  updated: string;
  createdAt: string;
  updatedAt: string;
  design: QrDesign;
  card: CardData | null;
};

export type Analytics = {
  range: 7 | 30 | 90;
  code: string;
  series: { date: string; label: string; current: number; previous: number }[];
  total: number;
  previousTotal: number;
  codesScanned: number;
  devices: { label: string; value: number }[];
  cities: { label: string; sub?: string; value: number }[];
  heatmap: number[][];
  top: { id: string; name: string; shortUrl: string; scans: number }[];
  until: string | null;
};

export type ScanReport = {
  url: string;
  finalUrl: string;
  host: string;
  verdict: "safe" | "caution" | "danger" | "unknown";
  hops: { url: string; status: number | null }[];
  https: boolean;
  safeBrowsing: "clean" | "flagged" | "not_checked";
  threats: string[];
  warnings: string[];
  endureqr: { slug: string; paused: boolean; disabled: boolean } | null;
};

export type AppConfig = {
  minAppVersion: string;
  siteUrl: string;
  free: { dynamicCodes: number; cards: number };
  webPricesUsd: Record<string, number>;
  signIn: { google: boolean; apple: boolean };
  links: { terms: string; privacy: string; help: string };
};

export type CodeInput = {
  name?: string;
  destination?: string;
  iosUrl?: string | null;
  androidUrl?: string | null;
  folderId?: string | null;
  paused?: boolean;
  pauseMessage?: string | null;
  pauseUntil?: string | null;
  design?: QrDesign;
  card?: CardData;
};

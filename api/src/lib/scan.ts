import { lookup as dnsLookup, type LookupAddress } from "node:dns";
import { BlockList, isIP } from "node:net";
import { Agent, fetch as ufetch } from "undici";
import { db } from "../db.js";
import { env, shortHost } from "../env.js";

/**
 * "Is this QR safe to open?" for the scanner. Follows the link's redirects (HEAD only, never reading pages), checks
 * every hop with Google Safe Browsing, and adds plain-language warnings. EndureQR short links are resolved from the
 * database. Requests can never reach private or internal addresses: the IP is checked when the socket connects.
 */
const PRIVATE = new BlockList();
for (const [net, bits] of [["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16], ["172.16.0.0", 12],
  ["192.0.0.0", 24], ["192.168.0.0", 16], ["198.18.0.0", 15], ["224.0.0.0", 4], ["240.0.0.0", 4]] as const) PRIVATE.addSubnet(net, bits, "ipv4");
for (const [net, bits] of [["::", 128], ["::1", 128], ["fc00::", 7], ["fe80::", 10], ["64:ff9b::", 96], ["2001:db8::", 32]] as const) PRIVATE.addSubnet(net, bits, "ipv6");

export function isPrivateIp(ip: string) {
  const v = isIP(ip);
  if (v === 4) return PRIVATE.check(ip, "ipv4");
  if (v === 6) {
    const mapped = ip.toLowerCase().match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
    return mapped ? PRIVATE.check(mapped[1], "ipv4") : PRIVATE.check(ip, "ipv6");
  }
  return true;
}

class BlockedAddress extends Error {}

const agent = new Agent({
  connect: {
    timeout: 3000,
    lookup(hostname: string, options: unknown, cb: (err: Error | null, address: string | LookupAddress[], family?: number) => void) {
      dnsLookup(hostname, { all: true }, (err, addrs) => {
        if (err) return cb(err, []);
        const ok = addrs.filter((a) => !isPrivateIp(a.address));
        if (!ok.length || ok.length !== addrs.length) return cb(new BlockedAddress(`blocked ${hostname}`), []);
        if ((options as { all?: boolean })?.all) return cb(null, ok);
        cb(null, ok[0].address, ok[0].family);
      });
    },
  },
});

export type Verdict = "safe" | "caution" | "danger" | "unknown";
export type ScanReport = {
  url: string;
  finalUrl: string;
  host: string;
  verdict: Verdict;
  /** Each step the link takes, first to last. */
  hops: { url: string; status: number | null }[];
  https: boolean;
  safeBrowsing: "clean" | "flagged" | "not_checked";
  threats: string[];
  warnings: string[];
  /** Set when the code is an EndureQR short link. */
  endureqr: { slug: string; paused: boolean; disabled: boolean } | null;
};

const SHORTENERS = new Set(["bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd", "buff.ly", "rebrand.ly", "cutt.ly", "shorturl.at", "rb.gy", "tiny.cc", "s.id", "qrco.de"]);
const THREAT_LABEL: Record<string, string> = {
  MALWARE: "Malware", SOCIAL_ENGINEERING: "Phishing or a scam page", UNWANTED_SOFTWARE: "Unwanted software", POTENTIALLY_HARMFUL_APPLICATION: "Harmful app",
};

async function safeBrowsing(urls: string[]): Promise<{ state: ScanReport["safeBrowsing"]; threats: string[] }> {
  if (!env.safeBrowsingKey) return { state: "not_checked", threats: [] };
  try {
    const res = await fetch(`https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${env.safeBrowsingKey}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        client: { clientId: "endureqr", clientVersion: "1.0" },
        threatInfo: {
          threatTypes: Object.keys(THREAT_LABEL), platformTypes: ["ANY_PLATFORM"], threatEntryTypes: ["URL"],
          threatEntries: urls.map((url) => ({ url })),
        },
      }),
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return { state: "not_checked", threats: [] };
    const body = (await res.json()) as { matches?: { threatType: string }[] };
    const threats = [...new Set((body.matches ?? []).map((m) => THREAT_LABEL[m.threatType] ?? m.threatType))];
    return { state: threats.length ? "flagged" : "clean", threats };
  } catch {
    return { state: "not_checked", threats: [] };
  }
}

/** One hop: the Location it points to, or null at the end of the chain. */
async function hop(url: URL): Promise<{ status: number | null; next: URL | null }> {
  if (url.protocol !== "http:" && url.protocol !== "https:") return { status: null, next: null };
  if (url.port && url.port !== "80" && url.port !== "443") return { status: null, next: null };
  if (isIP(url.hostname.replace(/^\[|\]$/g, "")) && isPrivateIp(url.hostname.replace(/^\[|\]$/g, ""))) throw new BlockedAddress("private literal");
  const go = async (method: "HEAD" | "GET") => {
    const res = await ufetch(url, { method, redirect: "manual", dispatcher: agent, signal: AbortSignal.timeout(3500), headers: { "user-agent": "EndureQR-LinkCheck/1.0 (+https://endureqr.com)" } });
    await res.body?.cancel().catch(() => {});
    return res;
  };
  let res = await go("HEAD");
  if (res.status === 405 || res.status === 501) res = await go("GET");
  const loc = res.status >= 300 && res.status < 400 ? res.headers.get("location") : null;
  return { status: res.status, next: loc ? new URL(loc, url) : null };
}

const cache = new Map<string, { at: number; report: ScanReport }>();

export async function checkLink(raw: string): Promise<ScanReport> {
  const start = new URL(raw);
  const key = start.toString();
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < 10 * 60_000) return hit.report;

  const hops: ScanReport["hops"] = [];
  const warnings: string[] = [];
  let endureqr: ScanReport["endureqr"] = null;
  let current: URL | null = start;
  let reached = true;

  for (let i = 0; current && i < 8; i++) {
    const at: URL = current;
    // our own short links: answer from the database instead of fetching ourselves
    const own: RegExpMatchArray | null = at.host === shortHost() || at.host === `www.${shortHost()}` ? at.pathname.match(/^\/r\/([a-z0-9]{4,12})\/?$/i) : null;
    if (own) {
      const slug = own[1].toLowerCase();
      const rows: { destination: string; paused: boolean; disabled_at: Date | null }[] = await db()<{ destination: string; paused: boolean; disabled_at: Date | null }[]>`
        select destination, paused, disabled_at from public.codes where slug = ${slug}`;
      const row = rows[0];
      hops.push({ url: at.toString(), status: row ? 302 : 404 });
      if (!row) { warnings.push("This EndureQR code doesn't exist."); current = null; break; }
      endureqr = { slug, paused: row.paused, disabled: !!row.disabled_at };
      if (row.disabled_at) { current = null; break; }
      if (row.paused) warnings.push("The owner has paused this code, so it shows a short message instead of the link.");
      current = new URL(row.destination);
      continue;
    }
    try {
      const r = await hop(at);
      hops.push({ url: at.toString(), status: r.status });
      current = r.next;
    } catch (e) {
      hops.push({ url: at.toString(), status: null });
      if (e instanceof BlockedAddress || (e as { cause?: unknown }).cause instanceof BlockedAddress) warnings.push("This link points to a private network address.");
      reached = false;
      current = null;
    }
  }
  if (current) warnings.push("This link redirects many times before it lands, which scam links often do.");

  const final = new URL(hops.at(-1)?.url ?? start.toString());
  const sb = await safeBrowsing([...new Set(hops.map((h) => h.url))].slice(0, 10));
  const hosts = hops.map((h) => new URL(h.url).hostname);

  if (final.protocol === "http:") warnings.push("The page isn't encrypted (http, not https). Don't type passwords or card details there.");
  if (hosts.some((h) => h.startsWith("xn--") || h.includes(".xn--"))) warnings.push("The address uses look-alike characters, which can imitate a real brand.");
  if (hosts.some((h) => isIP(h.replace(/^\[|\]$/g, "")))) warnings.push("The link goes to a bare IP address instead of a named website.");
  if (hosts.some((h) => SHORTENERS.has(h.replace(/^www\./, "")))) warnings.push("A link shortener hides where this goes. We followed it for you.");
  if (start.username || start.password) warnings.push("The link hides its real address behind an @ sign.");
  if (!reached) warnings.push("We couldn't reach the site to check where it goes.");

  const disabled = endureqr?.disabled ?? false;
  if (disabled) warnings.unshift("EndureQR has disabled this code because it was reported as unsafe.");
  const verdict: Verdict = sb.state === "flagged" || disabled ? "danger" : warnings.length ? "caution" : sb.state === "clean" ? "safe" : "unknown";

  const report: ScanReport = {
    url: start.toString(), finalUrl: final.toString(), host: final.hostname, verdict, hops,
    https: final.protocol === "https:", safeBrowsing: sb.state, threats: sb.threats, warnings, endureqr,
  };
  if (cache.size > 2000) cache.delete(cache.keys().next().value!);
  cache.set(key, { at: Date.now(), report });
  return report;
}

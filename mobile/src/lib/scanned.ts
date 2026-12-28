/** What a scanned QR holds, in words people understand: a link, Wi-Fi, a contact, a phone number… */
import { I } from "@/components/icon";

export type ScanKind = "link" | "wifi" | "contact" | "email" | "phone" | "sms" | "event" | "payment" | "location" | "text";

export type Parsed = {
  kind: ScanKind;
  /** "Link found", "Wi-Fi network" */
  label: string;
  /** Big line on the result screen. */
  title: string;
  icon: string;
  /** A web link to safety-check and open. */
  url?: string;
  /** Something the phone can open directly (tel:, mailto:, sms:, upi:). */
  action?: { label: string; href: string };
  /** Label → value pairs to show and copy. */
  fields: { label: string; value: string; secret?: boolean }[];
};

const unescape = (s: string) => s.replace(/\\([\\;,:"])/g, "$1");

function wifi(data: string): Parsed {
  const get = (k: string) => {
    const m = data.match(new RegExp(`[:;]${k}:((?:\\\\.|[^;])*)`, "i"));
    return m ? unescape(m[1]) : "";
  };
  const ssid = get("S");
  const pass = get("P");
  const type = get("T");
  return {
    kind: "wifi", label: "Wi-Fi network", title: ssid || "Wi-Fi", icon: I.wifi,
    fields: [
      { label: "Network", value: ssid },
      ...(pass ? [{ label: "Password", value: pass, secret: true }] : []),
      { label: "Security", value: !type || /nopass/i.test(type) ? "Open network" : type.toUpperCase() },
    ].filter((f) => f.value),
  };
}

function vcard(data: string): Parsed {
  const line = (k: string) => data.match(new RegExp(`^${k}(?:;[^:\\n]*)?:(.*)$`, "im"))?.[1]?.trim() ?? "";
  const clean = (s: string) => s.replace(/\\n/g, " ").replace(/\\([,;\\])/g, "$1");
  const n = line("N").split(";");
  const name = clean(line("FN")) || clean([n[1], n[0]].filter(Boolean).join(" ")) || "Contact";
  const tel = line("TEL");
  const email = line("EMAIL");
  return {
    kind: "contact", label: "Contact card", title: name, icon: I.contact,
    action: tel ? { label: "Call", href: `tel:${tel.replace(/[^\d+]/g, "")}` } : email ? { label: "Email", href: `mailto:${email}` } : undefined,
    fields: [
      { label: "Company", value: clean(line("ORG")) },
      { label: "Job title", value: clean(line("TITLE")) },
      { label: "Phone", value: tel },
      { label: "Email", value: email },
      { label: "Website", value: line("URL") },
    ].filter((f) => f.value),
  };
}

export function describeScan(raw: string): Parsed {
  const data = raw.trim();
  if (/^https?:\/\//i.test(data)) {
    let host = data;
    try {
      host = new URL(data).hostname.replace(/^www\./, "");
    } catch {
      /* keep raw */
    }
    return { kind: "link", label: "Link found", title: host, icon: I.link, url: data, fields: [] };
  }
  if (/^WIFI:/i.test(data)) return wifi(data);
  if (/^BEGIN:VCARD/i.test(data)) return vcard(data);
  if (/^MECARD:/i.test(data)) {
    const name = data.match(/N:([^;]*)/i)?.[1]?.replace(",", " ") ?? "Contact";
    const tel = data.match(/TEL:([^;]*)/i)?.[1] ?? "";
    return { kind: "contact", label: "Contact card", title: name, icon: I.contact, action: tel ? { label: "Call", href: `tel:${tel}` } : undefined, fields: [{ label: "Phone", value: tel }].filter((f) => f.value) };
  }
  if (/^mailto:/i.test(data)) {
    const [to, q] = data.slice(7).split("?");
    const p = new URLSearchParams(q ?? "");
    return {
      kind: "email", label: "Email", title: decodeURIComponent(to), icon: I.share, action: { label: "Write email", href: data },
      fields: [{ label: "Subject", value: p.get("subject") ?? "" }, { label: "Message", value: p.get("body") ?? "" }].filter((f) => f.value),
    };
  }
  if (/^tel:/i.test(data)) return { kind: "phone", label: "Phone number", title: data.slice(4), icon: I.contact, action: { label: "Call", href: data }, fields: [] };
  if (/^(SMSTO|SMS):/i.test(data)) {
    const [, num = "", msg = ""] = data.split(":");
    return { kind: "sms", label: "Text message", title: num, icon: I.share, action: { label: "Send text", href: `sms:${num}${msg ? `${"&"}body=${encodeURIComponent(msg)}` : ""}` }, fields: msg ? [{ label: "Message", value: msg }] : [] };
  }
  if (/^BEGIN:VEVENT|^BEGIN:VCALENDAR/i.test(data)) {
    const get = (k: string) => data.match(new RegExp(`^${k}[^:\\n]*:(.*)$`, "im"))?.[1]?.trim() ?? "";
    return {
      kind: "event", label: "Calendar event", title: get("SUMMARY") || "Event", icon: I.history,
      fields: [{ label: "Starts", value: get("DTSTART") }, { label: "Ends", value: get("DTEND") }, { label: "Where", value: get("LOCATION") }].filter((f) => f.value),
    };
  }
  if (/^upi:\/\//i.test(data)) {
    const p = new URLSearchParams(data.split("?")[1] ?? "");
    return {
      kind: "payment", label: "UPI payment", title: p.get("pn") || p.get("pa") || "UPI payment", icon: I.shield, action: { label: "Pay in a UPI app", href: data },
      fields: [{ label: "UPI ID", value: p.get("pa") ?? "" }, { label: "Amount", value: p.get("am") ? `₹${p.get("am")}` : "" }, { label: "Note", value: p.get("tn") ?? "" }].filter((f) => f.value),
    };
  }
  if (/^geo:/i.test(data)) {
    const q = data.slice(4).split("?")[0];
    return { kind: "location", label: "Location", title: q, icon: I.globe, url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`, fields: [] };
  }
  // a bare domain ("example.com/menu") is still a link
  if (/^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(data) && !/\s/.test(data)) return describeScan(`https://${data}`);
  return { kind: "text", label: "Text", title: data.length > 80 ? `${data.slice(0, 80)}…` : data, icon: I.codes, fields: [] };
}

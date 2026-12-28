// Copied from stayqr src/lib/server/timezone.ts: keep the two in step.
import { db } from "../db.js";

/**
 * Browsers report time zones by their ICU name, and some of those are old IANA aliases ("America/Indianapolis",
 * "Asia/Calcutta"). The production Postgres has no alias table, so `at time zone 'America/Indianapolis'` throws and
 * took down the whole dashboard for that user (18 Dec 2026). Every zone that reaches SQL goes through dbZone():
 * the name itself if Postgres knows it, else a known equivalent, else UTC.
 */
const EQUIVALENTS: Record<string, string[]> = {
  "America/Indianapolis": ["America/Indiana/Indianapolis"],
  "America/Fort_Wayne": ["America/Indiana/Indianapolis"],
  "America/Knox_IN": ["America/Indiana/Knox"],
  "America/Louisville": ["America/Kentucky/Louisville"],
  "America/Buenos_Aires": ["America/Argentina/Buenos_Aires"],
  "America/Catamarca": ["America/Argentina/Catamarca"],
  "America/Cordoba": ["America/Argentina/Cordoba"],
  "America/Jujuy": ["America/Argentina/Jujuy"],
  "America/Mendoza": ["America/Argentina/Mendoza"],
  "America/Godthab": ["America/Nuuk"],
  "America/Nuuk": ["America/Godthab"],
  "America/Coral_Harbour": ["America/Atikokan", "America/Panama"],
  "America/Ciudad_Juarez": ["America/Denver"],
  "America/Coyhaique": ["America/Punta_Arenas"],
  "Asia/Calcutta": ["Asia/Kolkata"],
  "Asia/Katmandu": ["Asia/Kathmandu"],
  "Asia/Saigon": ["Asia/Ho_Chi_Minh"],
  "Asia/Rangoon": ["Asia/Yangon"],
  "Asia/Dacca": ["Asia/Dhaka"],
  "Asia/Thimbu": ["Asia/Thimphu"],
  "Asia/Ujung_Pandang": ["Asia/Makassar"],
  "Asia/Ulan_Bator": ["Asia/Ulaanbaatar"],
  "Europe/Kiev": ["Europe/Kyiv"],
  "Europe/Kyiv": ["Europe/Kiev"],
  "Atlantic/Faeroe": ["Atlantic/Faroe"],
  "Africa/Asmera": ["Africa/Asmara"],
  "Pacific/Truk": ["Pacific/Chuuk"],
  "Pacific/Ponape": ["Pacific/Pohnpei"],
  "Pacific/Enderbury": ["Pacific/Kanton"],
  "Pacific/Kanton": ["Pacific/Enderbury"],
};

const known = new Map<string, string>();

/** A zone name Postgres accepts for `at time zone`, equivalent to `tz` where possible; "UTC" when nothing fits. */
export async function dbZone(tz: string | null | undefined): Promise<string> {
  if (!tz || tz === "UTC") return "UTC";
  const hit = known.get(tz);
  if (hit) return hit;
  const candidates = [tz, ...(EQUIVALENTS[tz] ?? [])];
  let zone = "UTC";
  try {
    const rows = await db()<{ name: string }[]>`select name from pg_timezone_names where name = any(${candidates}::text[])`;
    zone = candidates.find((c) => rows.some((r) => r.name === c)) ?? "UTC";
  } catch {
    // never let a time zone lookup break a page; analytics fall back to UTC
    return "UTC";
  }
  known.set(tz, zone);
  return zone;
}

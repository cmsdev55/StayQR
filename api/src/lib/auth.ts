import { createHash, randomBytes } from "node:crypto";
import type { Context, MiddlewareHandler } from "hono";
import { db } from "../db.js";
import { ApiError } from "./http.js";
import { dbZone } from "./timezone.js";

/**
 * App sessions live in the same public.sessions table as the website's cookies: the app holds a random token
 * (sent as "Authorization: Bearer …"), the database only its SHA-256. Signing out everywhere on the website, a
 * password reset, or account deletion therefore ends app sessions too.
 */
export type ApiUser = { id: string; email: string; name: string | null; timezone: string; verified: boolean; hasPassword: boolean; sid: string };
export type Client = "ios" | "android";

const SESSION_DAYS = 90; // sliding: every day of use pushes it out again
export const sha256 = (v: string) => createHash("sha256").update(v).digest("hex");
export const newToken = () => randomBytes(32).toString("base64url");

export async function startSession(userId: string, client: Client, userAgent: string | null) {
  const [p] = await db()<{ suspended: boolean }[]>`select suspended_at is not null as suspended from public.profiles where id = ${userId}`;
  if (!p) throw new ApiError(401, "no_account", "That account doesn't exist any more.");
  if (p.suspended) throw new ApiError(403, "suspended", "This account is suspended. Contact hello@endureqr.com.");
  const token = newToken();
  await db()`insert into public.sessions (id, user_id, expires_at, user_agent, client)
             values (${sha256(token)}, ${userId}, now() + make_interval(days => ${SESSION_DAYS}), ${userAgent?.slice(0, 300) ?? null}, ${client})`;
  return { token, expiresInDays: SESSION_DAYS };
}

async function userFromToken(token: string): Promise<ApiUser | null> {
  if (!token || token.length > 100) return null;
  const [row] = await db()<{ id: string; email: string; name: string | null; timezone: string; verified_at: Date | null; has_password: boolean; last_seen_at: Date; sid: string }[]>`
    select p.id, p.email, p.name, p.timezone, p.email_verified_at as verified_at, p.password_hash is not null as has_password, s.last_seen_at, s.id as sid
      from public.sessions s join public.profiles p on p.id = s.user_id
     where s.id = ${sha256(token)} and s.expires_at > now() and p.suspended_at is null`;
  if (!row) return null;
  if (Date.now() - row.last_seen_at.getTime() > 86400_000) {
    await db()`update public.sessions set last_seen_at = now(), expires_at = now() + make_interval(days => ${SESSION_DAYS}) where id = ${row.sid}`;
  }
  return { id: row.id, email: row.email, name: row.name, timezone: await dbZone(row.timezone), verified: !!row.verified_at, hasPassword: row.has_password, sid: row.sid };
}

const bearer = (c: Context) => c.req.header("authorization")?.match(/^Bearer\s+(\S+)$/i)?.[1] ?? "";

export type Vars = { Variables: { user: ApiUser } };

/** Routes behind this need a valid session; the user is then c.get("user"). */
export const requireAuth: MiddlewareHandler<Vars> = async (c, next) => {
  const user = await userFromToken(bearer(c));
  if (!user) throw new ApiError(401, "unauthenticated", "Sign in again to continue.");
  c.set("user", user);
  await next();
};

export async function endSession(sid: string) {
  await db()`delete from public.sessions where id = ${sid}`;
}

// ── One-time links (same table and lifetimes as the website, so its /auth/verify and /auth/reset pages accept them)

export async function issueToken(userId: string, kind: "verify" | "reset") {
  const token = newToken();
  const hours = kind === "verify" ? 24 : 1;
  await db()`delete from public.auth_tokens where user_id = ${userId} and kind = ${kind} and used_at is null`;
  await db()`insert into public.auth_tokens (id, user_id, kind, expires_at) values (${sha256(token)}, ${userId}, ${kind}, now() + make_interval(hours => ${hours}))`;
  return token;
}

// ── Throttling (public.auth_attempts; the website's retention cron clears rows older than a day)

export async function tooMany(keys: { key: string; max: number }[], minutes: number) {
  const sql = db();
  const counts = await sql<{ key: string; n: number }[]>`
    select key, count(*)::int as n from public.auth_attempts
     where key = any(${keys.map((k) => k.key)}) and at > now() - make_interval(mins => ${minutes}) group by key`;
  const over = keys.some((k) => (counts.find((c) => c.key === k.key)?.n ?? 0) >= k.max);
  if (!over) await sql`insert into public.auth_attempts ${sql(keys.map((k) => ({ key: k.key })))}`;
  return over;
}
export const slowDown = () => new ApiError(429, "too_many_attempts", "Too many attempts. Wait a few minutes and try again.");

export async function clearAttempts(key: string) {
  await db()`delete from public.auth_attempts where key = ${key}`;
}

export const normaliseEmail = (e: string) => e.trim().toLowerCase();
export const validEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) && e.length <= 254;

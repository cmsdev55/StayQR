import { createHash } from "node:crypto";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { db } from "../db.js";
import { env } from "../env.js";
import { ApiError } from "./http.js";

/**
 * Native sign-in. The app gets an ID token from Google (Android / iOS SDK) or Apple (Sign in with Apple), and we
 * check its signature, issuer, audience and expiry against the provider's published keys. No client secret needed.
 */
const GOOGLE_JWKS = createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"));
const APPLE_JWKS = createRemoteJWKSet(new URL("https://appleid.apple.com/auth/keys"));

type Identity = { provider: "google" | "apple"; sub: string; email: string | null; emailVerified: boolean; name: string | null };

const invalid = () => new ApiError(401, "invalid_token", "Sign-in didn't go through. Please try again.");

export async function verifyGoogle(idToken: string): Promise<Identity> {
  if (!env.googleClientIds.length) throw new ApiError(503, "not_configured", "Google sign-in isn't set up yet.");
  try {
    const { payload } = await jwtVerify(idToken, GOOGLE_JWKS, { issuer: ["https://accounts.google.com", "accounts.google.com"], audience: env.googleClientIds });
    const email = typeof payload.email === "string" ? payload.email.toLowerCase() : null;
    return { provider: "google", sub: String(payload.sub), email, emailVerified: payload.email_verified === true, name: typeof payload.name === "string" ? payload.name : null };
  } catch {
    throw invalid();
  }
}

/** `nonce` is the raw value the app passed to Apple; the token carries its SHA-256, which stops replayed tokens. */
export async function verifyApple(identityToken: string, nonce: string | undefined, name: string | null): Promise<Identity> {
  if (!env.appleAudiences.length) throw new ApiError(503, "not_configured", "Sign in with Apple isn't set up yet.");
  try {
    const { payload } = await jwtVerify(identityToken, APPLE_JWKS, { issuer: "https://appleid.apple.com", audience: env.appleAudiences });
    if (nonce && payload.nonce !== createHash("sha256").update(nonce).digest("hex")) throw new Error("nonce");
    const email = typeof payload.email === "string" ? payload.email.toLowerCase() : null;
    // Apple sends email_verified as true or "true"; relay addresses (…@privaterelay.appleid.com) are verified too
    const verified = payload.email_verified === true || payload.email_verified === "true";
    return { provider: "apple", sub: String(payload.sub), email, emailVerified: verified, name };
  } catch {
    throw invalid();
  }
}

/**
 * The account for this identity: the one already linked to it, else the one with the same verified email (which
 * gets linked), else a new account. Same order as the website's Google callback.
 */
export async function accountFor(id: Identity): Promise<{ userId: string; created: boolean }> {
  const sql = db();
  const col = id.provider === "google" ? sql`google_sub` : sql`apple_sub`;
  const [linked] = await sql<{ id: string }[]>`select id from public.profiles where ${col} = ${id.sub}`;
  if (linked) return { userId: linked.id, created: false };
  if (!id.email || !id.emailVerified) throw new ApiError(422, "email_required", "We need a verified email address to create your account.");
  const [byEmail] = await sql<{ id: string }[]>`
    update public.profiles set ${col} = ${id.sub}, email_verified_at = coalesce(email_verified_at, now())
     where lower(email) = ${id.email} and ${col} is null returning id`;
  if (byEmail) return { userId: byEmail.id, created: false };
  const [created] = await sql<{ id: string }[]>`
    insert into public.profiles (email, name, email_verified_at, google_sub, apple_sub)
    values (${id.email}, ${id.name?.trim().slice(0, 80) || null}, now(), ${id.provider === "google" ? id.sub : null}, ${id.provider === "apple" ? id.sub : null})
    on conflict do nothing returning id`;
  if (!created) throw new ApiError(409, "account_conflict", "This email is already linked to another sign-in. Use the method you used before.");
  return { userId: created.id, created: true };
}

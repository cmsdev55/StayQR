import type { Context } from "hono";

/** An error the app can show as-is (HTTP 4xx). Anything else becomes a generic 500. */
export class ApiError extends Error {
  constructor(public status: 400 | 401 | 403 | 404 | 409 | 413 | 422 | 429 | 503, public code: string, message: string, public extra?: Record<string, unknown>) {
    super(message);
  }
}
export const bad = (message: string, code = "invalid_input") => new ApiError(422, code, message);

/** The caller's IP as Railway's proxy reports it. */
export const clientIp = (c: Context) => (c.req.header("x-forwarded-for")?.split(",")[0] ?? c.req.header("x-real-ip") ?? "unknown").trim();

/** Parse a JSON body against a zod schema; a bad body is a 422 naming the first problem. */
export async function body<T>(c: Context, schema: { safeParse(v: unknown): { success: true; data: T } | { success: false; error: { issues: { path: PropertyKey[]; message: string }[] } } }): Promise<T> {
  let raw: unknown;
  try {
    raw = await c.req.json();
  } catch {
    throw bad("The request body must be JSON.");
  }
  const r = schema.safeParse(raw);
  if (!r.success) {
    const i = r.error.issues[0];
    throw bad(`${i.path.map(String).join(".") || "body"}: ${i.message}`);
  }
  return r.data;
}

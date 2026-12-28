import postgres from "postgres";
import { env } from "./env.js";

/** One small pool for the process. Railway's private network reaches Postgres without leaving the project. */
let sql: postgres.Sql | undefined;
export function db() {
  if (!env.databaseUrl) throw new Error("DATABASE_URL is not set");
  return (sql ??= postgres(env.databaseUrl, { prepare: false, max: 8, idle_timeout: 30, connect_timeout: 10, onnotice: () => {} }));
}
export async function closeDb() {
  await sql?.end({ timeout: 5 });
}

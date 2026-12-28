// Railway pre-deploy: applies db/migrations/*.sql not yet in public._migrations, one transaction per file, exactly
// like the website's scripts/db-migrate.mjs. Extra guard: every user's plan_of() result is recorded before and after
// each file, inside the same transaction; if any differs the transaction rolls back and the deploy stops.
import { readdirSync, readFileSync } from "node:fs";
import postgres from "postgres";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set");
const dir = new URL(process.env.MIGRATIONS_DIR ? `file://${process.env.MIGRATIONS_DIR}/` : "../../db/migrations/", import.meta.url);
const sql = postgres(url, { max: 1, onnotice: () => {} });

const plans = async (tx) => {
  const [fn] = await tx`select 1 from pg_proc where proname = 'plan_of'`;
  if (!fn) return null;
  const rows = await tx`select p.id, pl.tier, pl.plan, pl.status, pl.renews_at, pl.ends_at, pl.subscription_id
                          from public.profiles p left join lateral public.plan_of(p.id) pl on true order by p.id`;
  return JSON.stringify(rows);
};

try {
  await sql`create table if not exists public._migrations (name text primary key, applied_at timestamptz not null default now())`;
  const done = new Set((await sql`select name from public._migrations`).map((r) => r.name));
  const pending = readdirSync(dir).filter((f) => f.endsWith(".sql")).sort().filter((f) => !done.has(f));
  for (const f of pending) {
    const body = readFileSync(new URL(f, dir), "utf8");
    await sql.begin(async (tx) => {
      const before = await plans(tx);
      await tx.unsafe(body);
      const after = await plans(tx);
      if (before !== null && before !== after) throw new Error(`${f} changed someone's plan: rolled back`);
      await tx`insert into public._migrations (name) values (${f})`;
      console.log("applied", f, before === null ? "" : `(plans unchanged for ${JSON.parse(after).length} accounts)`);
    });
  }
  console.log("migrations up to date");
} finally {
  await sql.end();
}

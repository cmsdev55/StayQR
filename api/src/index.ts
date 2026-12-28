import { serve } from "@hono/node-server";
import { app } from "./app.js";
import { closeDb } from "./db.js";
import { env } from "./env.js";

const server = serve({ fetch: app.fetch, port: env.port, hostname: "::" }, (info) => console.log(`endureqr-api listening on :${info.port}`));

for (const sig of ["SIGTERM", "SIGINT"] as const) {
  process.on(sig, () => {
    server.close();
    closeDb().finally(() => process.exit(0));
  });
}

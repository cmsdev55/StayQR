# EndureQR mobile API

The `/v1` API for the iOS and Android app (`../mobile`, coming next): a small Node service on Railway that uses the
same Postgres as the website. It is excluded from the website build (`tsconfig.json`, `.vercelignore`).

Bearer-token REST over the website's tables. Sessions, codes, scans and plans are shared, so a code made in the app
shows up on the website and the other way round, and one subscription (bought on the web, in the App Store or on
Google Play) unlocks Pro everywhere.

| | |
|---|---|
| `GET /health`, `GET /v1/config` | health; min app version, free limits, which sign-ins are on |
| `POST /v1/auth/signup · login · google · apple · forgot · resend-verification` | sign-in; returns `{ token, user, plan }` |
| `POST /v1/auth/logout` | end this session |
| `GET · PATCH · DELETE /v1/me`, `POST /v1/me/password` | profile, plan, account deletion |
| `GET · POST /v1/codes`, `GET · PATCH · DELETE /v1/codes/:id` | dynamic codes and business cards |
| `POST /v1/codes/bulk`, `GET · POST · PATCH · DELETE /v1/folders` | Pro |
| `GET /v1/analytics?range=7\|30\|90&code=all\|<id>`, `GET /v1/scans.csv` | scan analytics |
| `POST /v1/scan/check` | scanner: where a link really goes and whether it's safe (no sign-in) |
| `GET /v1/billing`, `POST /v1/push-tokens` | plan and where to manage it; push registration |
| `POST /webhooks/revenuecat` | App Store / Google Play purchases → `store_subscriptions` |

Errors are `{ "error": { "code", "message" } }`; `message` is written to be shown to the user.

The business rules (URL checks, Safe Browsing, free-plan limits, analytics queries) are copied from the website's
`src/lib/server/*` and marked as such at the top of each file: change both together. `test/shared.test.mjs` fails
if the byte-for-byte copies (card, QR design, password hashing) drift from the website's.

### Run and test locally

```sh
cd api && npm install
createdb -h localhost -p 54329 endureqr_api_test
DATABASE_URL=postgres://localhost:54329/endureqr_api_test node ../scripts/db-migrate.mjs   # all migrations, incl. 0004_mobile
TEST_DATABASE_URL=postgres://localhost:54329/endureqr_api_test npm test
DATABASE_URL=postgres://localhost:54329/endureqr_api_test npm run dev
```

### Deploy

Railway service `endureqr-api` in the `stayqr` project, connected to this repo (`main`). It builds `api/Dockerfile`
from the repo root, so the image holds only `api/` and `db/migrations/`. Watch paths `/api/**` and
`/db/migrations/**`: website-only pushes don't redeploy it. Before each deploy Railway runs `node scripts/migrate.mjs`,
which applies pending migrations and rolls back any that would change a user's plan. Health check `/health`.
Variables are listed in `.env.example`.

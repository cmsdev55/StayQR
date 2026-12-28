# EndureQR mobile app

The iOS and Android app for [EndureQR](https://endureqr.com), built with Expo (SDK 58) and Expo Router.
It talks to the mobile API in [`../api`](../api) (`/v1`, live on Railway), so an account, its codes
and its Pro plan are the same in the app and on the website.

## Run it

Needs Node 22.13 or newer.

```bash
npm install
npx expo start          # scan the QR with Expo Go (SDK 58), or press i / a for a simulator
```

By default the app uses the production API. To point it at a local API, start `../api` and run
`EXPO_PUBLIC_API_URL=http://localhost:8787 npx expo start`.

## Checks

```bash
npm run typecheck       # TypeScript
npm run lint            # Expo ESLint config
npm test                # shared-file drift check + 450 QR scan-back tests
```

`npm test` uses `sharp` and `jsqr` from the website's `node_modules`, so run `npm install` in the
repo root once.

## Layout

- `src/app/`: screens (Expo Router). `(tabs)` is Home / My codes / Card / Account, with the Scan
  button in the middle; `create/` is the make-a-code flow; `code/[id]` is a dynamic code's stats and
  settings.
- `src/lib/`: API client, auth, React Query hooks, QR artwork (`qr-art.ts`), export to
  PNG / JPEG / SVG / PDF.
- `src/lib/qr-types.ts`, `qr-design.ts` and `card.ts` are copies of the website's files in
  `../src/lib`. Change the website's file, then copy it here; `npm test` fails if they differ.

## Not in this build yet

In-app purchase (RevenueCat), Sign in with Apple and Google, and push notifications. They need a
development build (`npx expo run:ios`, or `eas build --profile development`) rather than Expo Go.

# Google Play listing and Play Console answers

Copy these into Play Console. Keep this file in step with what the app really does: Google checks the
Data safety answers against the app.

Package name: `com.endureqr.app` (can never change once uploaded).

## Store listing

**App name** (30 max): `EndureQR: QR Scanner & Maker`

**Short description** (80 max):
`Scan QR codes safely and make QR codes that never expire. No watermark.`

**Full description** (4000 max):

```
EndureQR scans QR codes safely and makes QR codes that keep working.

SCAN WITH A SAFETY CHECK
Point your camera at a QR code, or pick a photo that has one. Before you open a link, EndureQR shows where it really leads, follows any redirects, and warns you about signs of phishing. Wi-Fi codes show the network and let you copy the password, other codes show what's inside before you act, and your scan history stays on your phone.

MAKE ANY KIND OF QR CODE
Links, Wi-Fi, contacts, WhatsApp, email, text, phone, SMS, location, events, app downloads and more: 19 types in all.

DESIGN IT YOUR WAY
Choose the dot style, corner shape and colours, add your logo, and put a frame with a call to action around it. EndureQR warns you if your colours might stop it scanning.

SAVE AND PRINT
Save as PNG, JPEG, SVG or PDF in print quality, share it, or print it straight from your phone. No watermark, ever.

DYNAMIC CODES YOU CAN CHANGE AFTER PRINTING
A dynamic code points to a short link, so you can change where it goes at any time without reprinting. See how many people scan it, and when. Send iPhone and Android users to their own app store, or pause a code for a while. Your first dynamic code is free.

DIGITAL BUSINESS CARD
Make a card with your photo, contact details and links. People scan it and save you to their contacts in one tap.

CODES THAT NEVER EXPIRE
Static codes work forever. Dynamic codes keep redirecting to their last link even if you stop paying.

ONE ACCOUNT EVERYWHERE
Use the same account in the app and on endureqr.com. Your codes, cards and stats are on both.

No ads in the app. No tracking.

Questions? hello@endureqr.com
```

**App category:** Tools. **Tags:** QR code scanner, QR code generator, Barcode scanner (pick the closest Play offers).

**Contact details:** email `hello@endureqr.com`, website `https://endureqr.com`.

**Privacy policy URL:** `https://endureqr.com/privacy`

**Graphics** (in `store/graphics/`): app icon 512 x 512, feature graphic 1024 x 500, phone screenshots 1080 x 1920.

## App content (Policy > App content)

- **Privacy policy:** `https://endureqr.com/privacy`
- **Ads:** No, the app doesn't contain ads.
- **App access:** "All or some functionality is restricted". Scanning and making static codes work without an account; dynamic codes, business cards and the account screens need sign-in. Give Google a test account: email + password, and the instruction "Tap Account, then Sign in."
- **Content rating** (IARC questionnaire): category "All other app types" (Utility / Productivity). Answer No to violence, sexual content, language, controlled substances, gambling. "Can users interact or exchange content?": Yes, users can share a public business card page and links. "Does the app share the user's location?": No. "Can users buy digital goods?": Yes (since 1.1.0: Pro monthly, Pro yearly, Lifetime through Google Play billing). Ratings given (29 Dec 2026): ESRB Everyone, PEGI 3, IARC 3+, USK 16+ and ClassInd 14+ (those two because users interact and the app has no block/report tools), all with "Users Interact" and "In-App Purchases".
- **Target audience:** 18 and over only (the Privacy Policy says EndureQR is not for children under 16). Not designed for children.
- **News app:** No. **COVID-19 app:** No. **Government app:** No. **Financial features:** None. **Health:** None.
- **Data safety:** see below.
- **Advertising ID:** No, the app doesn't use the advertising ID.

## Data safety

Does the app collect or share user data? **Yes, collects.** Shared with third parties: **No** (our providers process data on our behalf, which Google does not count as sharing).
Is all data encrypted in transit? **Yes.** Can users ask for their data to be deleted? **Yes**: in the app (Account > Delete account) and at `https://endureqr.com/delete-account`.

| Data type | Collected | Optional? | Purpose |
|---|---|---|---|
| Personal info > Name | Yes | Optional | Account management, App functionality |
| Personal info > Email address | Yes | Required for an account | Account management, App functionality |
| Personal info > Phone number, address (only what someone types on their business card) | Yes | Optional | App functionality |
| Photos and videos > Photos (business card photo, logo on a saved code) | Yes | Optional | App functionality |
| App activity > Other user-generated content (codes' links and designs, card details) | Yes | Optional | App functionality |
| Web browsing (links scanned, sent once for the safety check, not stored) | Yes, processed ephemerally | Optional | App functionality, Fraud prevention / security |
| App info and performance > Crash logs, Diagnostics | No | | |
| Financial info > Purchase history (Pro purchases, since 1.1.0) | Yes | Optional | App functionality, Account management |
| Location, Contacts, other Financial info, Device IDs, Messages, Audio, Health, Calendar | No | | |

Camera frames and photos picked for scanning are read on the phone and never sent: not collected.
Scan history is stored only on the phone: not collected.

## In-app purchases (since 1.1.0)

Google Play billing through RevenueCat (`src/lib/purchases.ts`, paywall `src/app/pro.tsx`). The RevenueCat webhook
(`/webhooks/revenuecat` on the API) turns purchases into plans; `app_user_id` is our user id.

| Play product | Type | US price | RevenueCat package |
|---|---|---|---|
| `endureqr_pro`, base plan `monthly` | Auto-renewing, monthly | $3.99 | `$rc_monthly` |
| `endureqr_pro`, base plan `yearly` | Auto-renewing, yearly | $28.99 | `$rc_annual` |
| `endureqr_lifetime`, purchase option `lifetime` | One-time, Buy | $79.99 | `$rc_lifetime` |

Play rounds prices to end in .99, so yearly and lifetime differ by a cent from the website ($29, $79).
All three products are attached to the RevenueCat entitlement `pro` and sit in the current offering `default`.
Real-time developer notifications go to the Pub/Sub topic `projects/braided-facet-519114-q0/topics/Play-Store-Notifications`.
License testers: the "EndureQR testers" email list (their test purchases are not charged).

## Release

Personal developer accounts made after 13 Nov 2023 must run a **closed test with at least 12 testers for 14 days** in a row
before Google allows a production release. Organisation accounts skip this.

1. Testing > Internal testing: create a release, upload `app-release.aab`, add your own email as a tester. Install from the opt-in link and check it.
2. Testing > Closed testing: same AAB, add the testers (an email list or a Google Group), and keep them opted in for 14 days.
3. Then Production > Apply for production access, answer Google's questions about the test, and roll out.

Each new upload needs a higher `android.versionCode` in `app.json`.

## Building the upload file (on the Mac, no Expo account needed)

```bash
cd mobile
export PATH=~/.local/node22/bin:$PATH JAVA_HOME="/Applications/Android Studio.app/Contents/jbr/Contents/Home" ANDROID_HOME=~/Library/Android/sdk
npx expo prebuild -p android          # android/ is generated, never committed
cd android && NODE_ENV=production ./gradlew bundleRelease
# -> android/app/build/outputs/bundle/release/app-release.aab
```

Signing: `plugins/with-release-signing.js` signs release builds with the **upload key** in
`~/.endureqr-keys/` (`endureqr-upload.jks` + `upload.properties`, outside the repo). Back that folder up.
If it is lost, Play Console > App integrity can reset the upload key; the app itself stays signed by Google.

Permissions are pinned in `app.json` (`android.blockedPermissions`): the app asks only for the camera.
Check after any new library: `aapt2 dump badging app-release.apk | grep permission`.

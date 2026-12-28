// The app keeps byte-for-byte copies of a few website files (QR types, design rules, card format),
// so codes made in the app and on endureqr.com come out the same. This fails if a copy has drifted.
// Fix by copying the website file over the app's one: cp ../src/lib/<file> src/lib/<file>
import { readFileSync } from "node:fs";

const SHARED = ["qr-types.ts", "qr-design.ts", "card.ts"];
const web = new URL("../../src/lib/", import.meta.url);
const app = new URL("../src/lib/", import.meta.url);

const drifted = SHARED.filter((f) => !readFileSync(new URL(f, web)).equals(readFileSync(new URL(f, app))));
if (drifted.length) {
  console.error(`Out of step with the website: ${drifted.join(", ")}\nCopy each from ../src/lib into src/lib.`);
  process.exit(1);
}
console.log(`Shared files match the website (${SHARED.join(", ")}).`);

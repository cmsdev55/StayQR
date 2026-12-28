// The API keeps byte-for-byte copies of the website's pure modules (Railway builds api/ on its own, so it can't
// import ../src). This fails as soon as one side changes without the other.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

for (const [copy, original] of [["src/shared/card.ts", "../src/lib/card.ts"], ["src/shared/qr-design.ts", "../src/lib/qr-design.ts"], ["src/lib/password.ts", "../src/lib/server/password.ts"]]) {
  test(`${copy} matches the website's ${original.slice(3)}`, () => {
    const strip = (s) => s.replace(/^import "server-only";\n/m, "");
    assert.equal(strip(readFileSync(new URL(`../${copy}`, import.meta.url), "utf8")), strip(readFileSync(new URL(`../${original}`, import.meta.url), "utf8")), `copy ${original} to api/${copy}`);
  });
}

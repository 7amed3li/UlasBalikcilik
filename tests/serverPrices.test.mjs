import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Server-render menu prices: the first HTML must already carry the
// database prices (visible price text on menu cards in all 10
// languages), seeded from the same single source as /api/prices.
// The browser still refreshes from /api/prices after load, and no
// price may be hard-coded anywhere in the chain.
const layout = readFileSync(
  new URL("../src/app/layout.js", import.meta.url),
  "utf8"
);
const context = readFileSync(
  new URL("../src/context/AppContext.jsx", import.meta.url),
  "utf8"
);

test("root layout server-sends database prices to AppProvider", () => {
  assert.match(layout, /getLivePricesMap/);
  assert.match(layout, /initialPrices=\{initialPrices\}/);
  // Database failure must not fail the page: browser fetch fallback.
  assert.match(layout, /catch/);
});

test("AppContext seeds livePrices from initialPrices", () => {
  assert.match(context, /initialPrices = null/);
  assert.match(context, /useState\(initialPrices \|\| \{\}\)/);
});

test("browser still refreshes prices from /api/prices after load", () => {
  assert.match(context, /fetch\("\/api\/prices"/);
  // An empty API map must never wipe the server-seeded prices.
  assert.match(context, /Object\.keys\(result\.data\)\.length > 0/);
});

test("no hard-coded dish price in the server-seed chain", () => {
  for (const src of [layout, context]) {
    assert.doesNotMatch(src, /"?price"?:\s*[0-9]{2,4}\b/);
    assert.doesNotMatch(src, /fallbackPrice/);
  }
});

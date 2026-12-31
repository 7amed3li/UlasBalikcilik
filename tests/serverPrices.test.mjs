import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Server-render menu prices: the first HTML must already carry the
// database prices (visible price text on menu cards in all 10
// languages), seeded from the same single source as /api/prices.
// The browser still refreshes from /api/prices after load, and no
// price may be hard-coded anywhere in the chain.
const layout = readFileSync(
  new URL("../src/components/RootShell.jsx", import.meta.url),
  "utf8"
);
const context = readFileSync(
  new URL("../src/context/AppContext.jsx", import.meta.url),
  "utf8"
);

test("root shell server-sends database prices to AppProvider", () => {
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

// ISR guard (2026-12-29 Vercel quota): request headers in the root
// layout made every page dynamic (private, no-store, CDN MISS). The
// locale now comes from the route segment via three root layouts, the
// price cache window is a week with instant admin tag invalidation,
// and /api/prices is CDN-cached instead of no-store.
const read = (rel) => readFileSync(new URL(rel, import.meta.url), "utf8");

test("no public page or shell reads request headers", () => {
  for (const rel of [
    "../src/components/RootShell.jsx",
    "../src/app/(tr)/layout.js",
    "../src/app/(tr)/page.js",
    "../src/app/(tr)/not-found.js",
    "../src/app/[lang]/layout.js",
    "../src/app/[lang]/page.js",
    "../src/app/[lang]/not-found.js",
  ]) {
    assert.doesNotMatch(read(rel), /next\/headers/, rel);
  }
});

test("root layouts revalidate weekly, home and menu daily", () => {
  assert.match(read("../src/app/(tr)/layout.js"), /revalidate = 604800/);
  assert.match(read("../src/app/[lang]/layout.js"), /revalidate = 604800/);
  assert.match(read("../src/app/(tr)/page.js"), /revalidate = 86400/);
  assert.match(read("../src/app/[lang]/page.js"), /revalidate = 86400/);
  assert.match(read("../src/app/(tr)/menu/layout.js"), /revalidate = 86400/);
  assert.match(read("../src/app/[lang]/menu/layout.js"), /revalidate = 86400/);
});

test("price cache is a week, admin invalidation stays instant", () => {
  const service = read("../src/lib/services/priceService.js");
  assert.match(service, /tags: \["menu-prices"\], revalidate: 604800/);
  // All three admin routes share one invalidation helper so the
  // path list (incl. guides with DB-priced dish cards) cannot drift.
  const helper = read("../src/lib/revalidateMenu.js");
  assert.match(helper, /revalidateTag\("menu-prices"/);
  assert.match(helper, /revalidatePath\("\/api\/prices"\)/);
  assert.match(helper, /revalidatePath\("\/\[lang\]\/dish\/\[id\]", "page"\)/);
  assert.match(helper, /revalidatePath\("\/\[lang\]\/guide\/\[slug\]", "page"\)/);
  for (const rel of [
    "../src/app/api/admin/update-price/route.js",
    "../src/app/api/admin/bulk-prices/route.js",
    "../src/app/api/admin/update-item/route.js",
  ]) {
    assert.match(read(rel), /revalidateMenuPrices\(\)/, rel);
  }
});

test("/api/prices is CDN-cached and the browser does not bypass it", () => {
  const api = read("../src/app/api/prices/route.js");
  assert.match(api, /export const revalidate = 3600/);
  assert.match(api, /s-maxage=3600/);
  assert.doesNotMatch(context, /no-store/);
});

test("unmatched routes keep a localized 404 via global-not-found", () => {
  assert.match(read("../src/app/global-not-found.js"), /NotFoundContent/);
  assert.match(read("../next.config.mjs"), /globalNotFound: true/);
});

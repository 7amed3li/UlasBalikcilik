import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

// Prices live only in the database (public.items via /api/prices).
// No static price may return to content, translation, or component files.
const files = [
  "src/data/menuData.js",
  "src/data/orderMenu.js",
  "src/components/luxury/LuxuryHome.jsx",
  "src/context/AppContext.jsx",
];

test("no static dish prices in content or components", () => {
  for (const file of files) {
    const src = readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
    assert.doesNotMatch(src, /"?price"?:\s*[0-9]{2,4}\b/, file);
    assert.doesNotMatch(src, /fallbackPrice/, file);
    assert.doesNotMatch(src, /fallbackPrices|MENU_FALLBACK|ORDER_FALLBACK/, file);
  }
  assert.equal(
    existsSync(new URL("../src/data/fallbackPrices.js", import.meta.url)),
    false
  );
});

test("order items all carry a database legacyId", () => {
  const src = readFileSync(
    new URL("../src/data/orderMenu.js", import.meta.url),
    "utf8"
  );
  const items = src.match(/\{ id: "[^"]+", categoryId:/g) || [];
  const legacy = src.match(/legacyId: "[^"]+"/g) || [];
  assert.ok(items.length > 0);
  assert.equal(legacy.length, items.length);
});

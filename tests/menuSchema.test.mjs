import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Menu structured data in all 10 languages: the Turkish menu had a
// Menu schema with database prices, the nine localized menus had
// none. Both layouts now build it from one shared builder fed by
// the live database prices map, so no price is hard-coded and every
// language answers a price search with the same real figures.
const builder = readFileSync(
  new URL("../src/lib/menuSchema.js", import.meta.url),
  "utf8"
);
const trLayout = readFileSync(
  new URL("../src/app/(tr)/menu/layout.js", import.meta.url),
  "utf8"
);
const langLayout = readFileSync(
  new URL("../src/app/[lang]/menu/layout.js", import.meta.url),
  "utf8"
);

test("builder covers all 10 menu languages", () => {
  for (const lang of ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"]) {
    assert.match(builder, new RegExp(`@/i18n/menu/${lang}\\.json`));
  }
});

test("offers come only from the live prices map", () => {
  assert.match(builder, /livePrices\[item\.id\]/);
  assert.match(builder, /itemPrice > 0/);
  assert.match(builder, /price: itemPrice/);
  assert.doesNotMatch(builder, /"?price"?:\s*[0-9]{2,4}\b/);
});

test("both menu layouts render the schema and survive a DB failure", () => {
  for (const src of [trLayout, langLayout]) {
    assert.match(src, /buildMenuSchema/);
    assert.match(src, /getLivePricesMap/);
    assert.match(src, /catch/);
    assert.match(src, /application\/ld\+json/);
  }
  assert.match(trLayout, /buildMenuSchema\("tr"/);
  assert.match(langLayout, /buildMenuSchema\(lang/);
});

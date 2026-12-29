import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const locales = readdirSync("src/i18n/locales")
  .filter((f) => f.endsWith(".json"))
  .map((f) => f.replace(".json", ""))
  .sort();
const load = (l) => JSON.parse(readFileSync(`src/i18n/locales/${l}.json`, "utf8"));

test("about page copy exists in all 10 locales", () => {
  assert.equal(locales.length, 10);
  for (const l of locales) {
    const a = load(l).aboutPage;
    for (const k of ["heroLine", "badge", "q1t", "q1d", "q2t", "q2d", "q3t", "q3d", "categories", "items", "newBranch", "mapTitle"]) {
      assert.ok(a[k] && a[k].length > 0, `${l} aboutPage.${k} missing`);
    }
    assert.ok(a.categories.includes("{count}"), `${l} categories needs {count}`);
  }
});

test("about page has no hardcoded Turkish copy", () => {
  const src = readFileSync("src/app/(tr)/about/page.js", "utf8");
  for (const s of ["Günlük Taze Balık Seçimi", "Mutfak Kategorilerimiz", "Yeni Şube", "Şube Konumu", "Karadeniz'in Bereketi", "Fish Restaurant"]) {
    assert.ok(!src.includes(s), `hardcoded in about page: ${s}`);
  }
});

test("home highlight cards are not English outside en", () => {
  for (const l of locales.filter((x) => x !== "en")) {
    const d = load(l);
    assert.notEqual(d.adanaTitle, "Daily Pans & Charcoal Grills", l);
    assert.notEqual(d.pideTitle, "Coastal Mezze Selection", l);
    assert.notEqual(d.breakfastTitle, "Pumpkin Dessert & Warm Halva", l);
    assert.ok(!d.adanaDesc.startsWith("Anchovies, whiting"), l);
  }
});

test("german jeden Nacht typo is gone", () => {
  assert.ok(!readFileSync("src/i18n/locales/de.json", "utf8").includes("jeden Nacht"));
});

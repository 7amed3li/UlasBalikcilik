import test from "node:test";
import assert from "node:assert/strict";
import { MENU_DESCRIPTIONS, CONTACT_DESCRIPTIONS, OG_IMAGE } from "../src/data/pageMeta.js";

const LOCALES = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"];

test("menu and contact meta cover all 10 locales at snippet length", () => {
  for (const descs of [MENU_DESCRIPTIONS, CONTACT_DESCRIPTIONS]) {
    assert.deepEqual(Object.keys(descs).sort(), [...LOCALES].sort());
    for (const lang of LOCALES) {
      const max = lang === "zh" ? 110 : 170;
      assert.ok(descs[lang].length <= max, `${lang}: ${descs[lang].length}`);
      assert.ok(!descs[lang].includes("—"), `${lang} em dash`);
    }
  }
});

test("contact meta keeps both branch phone numbers visible", () => {
  for (const lang of LOCALES) {
    assert.ok(CONTACT_DESCRIPTIONS[lang].includes("+90 212 434 25 02"), lang);
    assert.ok(CONTACT_DESCRIPTIONS[lang].includes("+90 212 813 57 57"), lang);
  }
});

test("menu meta keeps the 136 item count and both branches", () => {
  for (const lang of LOCALES) {
    assert.ok(/136|۱۳۶/.test(MENU_DESCRIPTIONS[lang]), lang);
    assert.ok(MENU_DESCRIPTIONS[lang].includes("1453") || MENU_DESCRIPTIONS[lang].includes("۱۴۵۳"), lang);
  }
});

test("og image declares the real photo dimensions", () => {
  assert.equal(OG_IMAGE.width, 1376);
  assert.equal(OG_IMAGE.height, 768);
});

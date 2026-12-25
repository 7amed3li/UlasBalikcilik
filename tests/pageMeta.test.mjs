import test from "node:test";
import assert from "node:assert/strict";
import { MENU_DESCRIPTIONS, CONTACT_DESCRIPTIONS, ABOUT_DESCRIPTIONS, BRANCHES_DESCRIPTIONS, OG_IMAGE } from "../src/data/pageMeta.js";

const LOCALES = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"];

test("menu and contact meta cover all 10 locales at snippet length", () => {
  for (const descs of [MENU_DESCRIPTIONS, CONTACT_DESCRIPTIONS]) {
    assert.deepEqual(Object.keys(descs).sort(), [...LOCALES].sort());
    for (const lang of LOCALES) {
      const max = lang === "zh" ? 110 : 160;
      const min = lang === "zh" ? 50 : 140;
      assert.ok(descs[lang].length <= max, `${lang}: ${descs[lang].length}`);
      assert.ok(descs[lang].length >= min, `${lang}: ${descs[lang].length}`);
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

test("about and branches meta cover all 10 locales at snippet length", () => {
  for (const descs of [ABOUT_DESCRIPTIONS, BRANCHES_DESCRIPTIONS]) {
    assert.deepEqual(Object.keys(descs).sort(), [...LOCALES].sort());
    for (const lang of LOCALES) {
      const max = lang === "zh" ? 110 : 160;
      const min = lang === "zh" ? 50 : 140;
      assert.ok(descs[lang].length <= max, `${lang}: ${descs[lang].length}`);
      assert.ok(descs[lang].length >= min, `${lang}: ${descs[lang].length}`);
      assert.ok(!descs[lang].includes("\u2014"), `${lang} em dash`);
      assert.ok(descs[lang].includes("1453") || descs[lang].includes("\u06f1\u06f4\u06f5\u06f3"), lang);
    }
  }
});

test("branches meta keeps both documented ratings and WhatsApp", () => {
  for (const lang of LOCALES) {
    assert.ok(/[4\u06f4][.,][8\u06f8]/.test(BRANCHES_DESCRIPTIONS[lang]), lang);
    assert.ok(/[4\u06f4][.,][9\u06f9]/.test(BRANCHES_DESCRIPTIONS[lang]), lang);
    assert.ok(BRANCHES_DESCRIPTIONS[lang].includes("WhatsApp") || lang === "ar" || lang === "fa", lang);
  }
});

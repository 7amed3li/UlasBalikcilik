import test from "node:test";
import assert from "node:assert/strict";
import { HOME_TITLES, HOME_DESCRIPTIONS } from "../src/data/homeMeta.js";

const LOCALES = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"];

test("home meta covers all 10 locales", () => {
  assert.deepEqual(Object.keys(HOME_TITLES).sort(), [...LOCALES].sort());
  assert.deepEqual(Object.keys(HOME_DESCRIPTIONS).sort(), [...LOCALES].sort());
});

test("home descriptions are snippet length with no vague rating numbers", () => {
  for (const lang of LOCALES) {
    const desc = HOME_DESCRIPTIONS[lang];
    // Chinese glyphs render double width, so its character count is lower
    // for the same snippet width.
    const [min, max] = lang === "zh" ? [80, 110] : [145, 165];
    assert.ok(desc.length >= min && desc.length <= max, `${lang}: ${desc.length}`);
    assert.ok(!/4[.,][89]/.test(desc), `${lang} carries a rating number`);
    assert.ok(/WhatsApp|واتساب|واتس‌اپ/.test(desc), `${lang} missing WhatsApp call`);
    assert.ok(desc.includes("1453") || desc.includes("۱۴۵۳"), `${lang} missing Maslak 1453`);
  }
});

test("home titles carry the Latin brand and stay short", () => {
  for (const lang of LOCALES) {
    assert.ok(HOME_TITLES[lang].includes("Ulaş Balıkçılık"), lang);
    assert.ok(HOME_TITLES[lang].length <= 70, `${lang}: ${HOME_TITLES[lang].length}`);
  }
});

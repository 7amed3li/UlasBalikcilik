import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { GUIDE_SLUGS, GUIDE_LABELS } from "../src/data/guideLinks.js";
import { GUIDE_EXPANSION, GUIDE_EXPANSION_IMAGES } from "../src/data/guideExpansion.js";
import { buildWhatsAppDishUrl, buildWhatsAppDirectReservationUrl } from "../src/lib/whatsappOrder.js";
import { ULAS_CONFIG } from "../src/data/ulasConfig.js";

const LANGS = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"];

test("ten guides, labels and expansion copy in all ten languages", () => {
  assert.equal(GUIDE_SLUGS.length, 10);
  for (const slug of GUIDE_SLUGS) {
    for (const lang of LANGS) assert.ok(GUIDE_LABELS[slug][lang], `${slug}.${lang}`);
  }
  for (const slug of ["taksim-beyoglu-fish-restaurant", "whatsapp-fish-order-discount", "how-to-choose-fish-istanbul"]) {
    for (const lang of LANGS) {
      const c = GUIDE_EXPANSION[slug][lang];
      assert.ok(c.title.length <= 75, `${slug}.${lang} title ${c.title.length}`);
      assert.ok(c.description.length >= 100 && c.description.length <= 190, `${slug}.${lang} desc ${c.description.length}`);
      assert.equal(c.sections.length, 3);
      assert.equal(c.faq.length, 3);
      assert.ok(!JSON.stringify(c).includes("—"), `${slug}.${lang} em dash`);
    }
    for (const img of GUIDE_EXPANSION_IMAGES[slug]) {
      assert.ok(existsSync(new URL(`../public${img}`, import.meta.url)), img);
    }
  }
});

test("dish WhatsApp carries Turkish name, branch, quantity and DB price only when present", () => {
  const url = buildWhatsAppDishUrl({ branch: "maslak", dishNameTr: "Levrek Izgara", priceTRY: 1250, langLabel: "Arapça" });
  const text = new URL(url).searchParams.get("text");
  assert.match(url, /phone=905015541920/);
  assert.match(text, /Maslak 1453/);
  assert.match(text, /Ürün: Levrek Izgara/);
  assert.match(text, /Adet:/);
  assert.match(text, /Birim Fiyat: ₺1\.250,00/);
  assert.ok(text.endsWith("Dil: Arapça"));
  const noPrice = new URL(buildWhatsAppDishUrl({ branch: "cihangir", dishNameTr: "Hamsi Tava", priceTRY: null })).searchParams.get("text");
  assert.doesNotMatch(noPrice, /Birim Fiyat/);
});

test("direct reservation carries date time party placeholders", () => {
  const text = new URL(buildWhatsAppDirectReservationUrl("cihangir", "Türkçe")).searchParams.get("text");
  assert.match(text, /Tarih:\nSaat:\nKişi Sayısı:/);
});

test("Yeni Ağaoğlu Maslak 1453 proper name is never translated", () => {
  assert.match(ULAS_CONFIG.branches.maslak.address, /^Yeni Ağaoğlu Maslak 1453,/);
  for (const lang of LANGS) {
    assert.doesNotMatch(ULAS_CONFIG.branches.maslak.name[lang], /\(/, lang);
  }
});

test("hreflang has a single source: root shell emits no alternates", () => {
  const shell = readFileSync(new URL("../src/components/RootShell.jsx", import.meta.url), "utf8");
  assert.doesNotMatch(shell, /alternates\s*:/);
  assert.match(shell, /https:\/\/www\.ulasbalikcilik\.com/);
});

test("offer banner states the exact 15 percent condition in all ten languages", () => {
  const banner = readFileSync(new URL("../src/components/OfferBanner.jsx", import.meta.url), "utf8");
  for (const lang of LANGS) assert.match(banner, new RegExp(`^  ${lang}:`, "m"), lang);
  assert.match(banner, /1\.000 TL/);
  assert.match(banner, /TRY 1,000/);
  assert.doesNotMatch(banner, /line-through/);
});

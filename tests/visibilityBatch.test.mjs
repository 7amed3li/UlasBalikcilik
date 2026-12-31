import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { GUIDE_SLUGS, GUIDE_LABELS } from "../src/data/guideLinks.js";
import { GUIDE_EXPANSION, GUIDE_EXPANSION_IMAGES } from "../src/data/guideExpansion.js";
import { GUIDE_EXPANSION_2, GUIDE_EXPANSION_2_IMAGES } from "../src/data/guideExpansion2.js";
import { GUIDE_DISHES } from "../src/data/guideRichData.js";
import { menuData } from "../src/data/menuData.js";
import { buildWhatsAppDishUrl, buildWhatsAppDirectReservationUrl } from "../src/lib/whatsappOrder.js";
import { ULAS_CONFIG } from "../src/data/ulasConfig.js";

const LANGS = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"];

test("sixteen guides, labels and expansion copy in all ten languages", () => {
  assert.equal(GUIDE_SLUGS.length, 16);
  assert.equal(new Set(GUIDE_SLUGS).size, 16);
  for (const slug of GUIDE_SLUGS) {
    for (const lang of LANGS) assert.ok(GUIDE_LABELS[slug][lang], `${slug}.${lang}`);
  }
  const expansions = [
    [GUIDE_EXPANSION, GUIDE_EXPANSION_IMAGES],
    [GUIDE_EXPANSION_2, GUIDE_EXPANSION_2_IMAGES],
  ];
  for (const [copy, images] of expansions) {
    for (const slug of Object.keys(copy)) {
      assert.ok(GUIDE_SLUGS.includes(slug), slug);
      for (const lang of LANGS) {
        const c = copy[slug][lang];
        assert.ok(c, `${slug}.${lang}`);
        assert.ok(c.title.length <= 75, `${slug}.${lang} title ${c.title.length}`);
        assert.ok(c.description.length >= 100 && c.description.length <= 190, `${slug}.${lang} desc ${c.description.length}`);
        assert.ok(c.sections.length >= 3, `${slug}.${lang} sections`);
        assert.ok(c.faq.length >= 3, `${slug}.${lang} faq`);
        assert.ok(!JSON.stringify(c).includes("—"), `${slug}.${lang} em dash`);
        const headings = c.sections.map(([h]) => h);
        assert.equal(new Set(headings).size, headings.length, `${slug}.${lang} duplicate headings`);
      }
      for (const img of images[slug]) {
        assert.ok(existsSync(new URL(`../public${img}`, import.meta.url)), img);
      }
    }
  }
  // Titles and H1s are unique per language across expansion topics, so no
  // two guides compete with identical metadata.
  for (const lang of LANGS) {
    const all = [...Object.values(GUIDE_EXPANSION), ...Object.values(GUIDE_EXPANSION_2)];
    assert.equal(new Set(all.map((v) => v[lang].title)).size, all.length, `${lang} duplicate titles`);
    assert.equal(new Set(all.map((v) => v[lang].h1)).size, all.length, `${lang} duplicate h1`);
  }
  // Every guide carries six database-priced dish cards with real menu ids.
  const menuIds = new Set(menuData.flatMap((c) => c.items.map((i) => i.id)));
  for (const slug of GUIDE_SLUGS) {
    assert.equal(GUIDE_DISHES[slug].length, 6, slug);
    for (const id of GUIDE_DISHES[slug]) assert.ok(menuIds.has(id), `${slug} ${id}`);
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

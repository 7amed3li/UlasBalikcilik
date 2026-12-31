import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import {
  RESERVATION_TITLES,
  RESERVATION_DESCRIPTIONS,
  PRIVACY_TITLES,
  PRIVACY_DESCRIPTIONS,
  localizedAlternates,
  localizedPageMetadata,
} from "../src/data/pageMeta.js";
import {
  RESERVATION_PAGE_COPY,
  RESERVATION_NAV_LABELS,
} from "../src/data/reservationPageCopy.js";
import { PRIVACY_COPY, PRIVACY_UPDATED } from "../src/data/privacyCopy.js";
import { ULAS_CONFIG } from "../src/data/ulasConfig.js";

const LANGS = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"];
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("reservation and kvkk routes exist for Turkish root and prefixed locales", () => {
  for (const path of [
    "src/app/(tr)/reservation/page.js",
    "src/app/(tr)/reservation/layout.js",
    "src/app/[lang]/reservation/page.js",
    "src/app/(tr)/kvkk/page.js",
    "src/app/(tr)/kvkk/layout.js",
    "src/app/[lang]/kvkk/page.js",
  ]) {
    assert.ok(existsSync(new URL(`../${path}`, import.meta.url)), path);
  }
  // Proxy must not soft-404 the new roots or their aliases.
  const proxy = read("src/proxy.js");
  for (const root of ["reservation", "rezervasyon", "kvkk", "privacy", "gizlilik"]) {
    assert.match(proxy, new RegExp(`"${root}"`), root);
  }
});

test("metadata exists x10 and alternates are exactly 11 with self canonical", () => {
  for (const lang of LANGS) {
    assert.ok(RESERVATION_TITLES[lang]?.length > 10, `reservation title ${lang}`);
    assert.ok(RESERVATION_DESCRIPTIONS[lang]?.length > 40, `reservation desc ${lang}`);
    assert.ok(PRIVACY_TITLES[lang]?.length > 10, `privacy title ${lang}`);
    assert.ok(PRIVACY_DESCRIPTIONS[lang]?.length > 40, `privacy desc ${lang}`);
  }
  for (const slug of ["reservation", "kvkk"]) {
    for (const lang of LANGS) {
      const alternates = localizedAlternates(slug, lang);
      assert.equal(Object.keys(alternates.languages).length, 11, `${slug} ${lang}`);
      const expected =
        lang === "tr"
          ? `https://www.ulasbalikcilik.com/${slug}`
          : `https://www.ulasbalikcilik.com/${lang}/${slug}`;
      assert.equal(alternates.canonical, expected);
      assert.equal(alternates.languages[lang], expected);
      assert.equal(
        alternates.languages["x-default"],
        `https://www.ulasbalikcilik.com/${slug}`
      );
    }
    const meta = localizedPageMetadata({
      slug,
      lang: "ar",
      titles: slug === "reservation" ? RESERVATION_TITLES : PRIVACY_TITLES,
      descriptions:
        slug === "reservation" ? RESERVATION_DESCRIPTIONS : PRIVACY_DESCRIPTIONS,
    });
    assert.equal(meta.openGraph.url, meta.alternates.canonical);
    assert.ok(meta.openGraph.images?.[0]?.url, "og image");
  }
});

test("reservation page copy is complete x10 with honest confirmation", () => {
  for (const lang of LANGS) {
    const copy = RESERVATION_PAGE_COPY[lang];
    assert.ok(copy, lang);
    for (const key of ["kicker", "heading", "intro", "stepsTitle", "confirmationNote", "branchesTitle", "menuCta", "share", "copied", "optional", "call"]) {
      assert.ok(copy[key]?.length > 1, `${lang}.${key}`);
    }
    assert.equal(copy.steps.length, 3, `${lang}.steps`);
    assert.ok(RESERVATION_NAV_LABELS[lang], `nav ${lang}`);
    assert.doesNotMatch(copy.intro + copy.confirmationNote, /—/, `${lang} em dash`);
  }
  // The page must never promise an instant/confirmed booking.
  const form = read("src/components/ReservationForm.jsx");
  assert.match(form, /confirmationNote/);
  assert.doesNotMatch(form, /instantly confirmed|anında onay|hemen onaylanır/i);
});

test("reservation form fields are optional and carry the kvkk notice, no checkbox", () => {
  const form = read("src/components/ReservationForm.jsx");
  assert.doesNotMatch(form, /\brequired\b/);
  assert.doesNotMatch(form, /type="checkbox"/);
  for (const field of ["branch", "name", "date", "time", "guests", "notes"]) {
    assert.match(form, new RegExp(`idPrefix\\}-${field}`), field);
  }
  assert.match(form, /privacy\.formNotice/);
  assert.match(form, /\/kvkk/);
  assert.match(form, /buildWhatsAppDirectReservationUrl/);
  assert.match(form, /buildWhatsAppReservationUrl/);
  // Modal is kept and reuses the same form.
  const modal = read("src/components/ReservationModal.jsx");
  assert.match(modal, /ReservationForm/);
  assert.match(modal, /role="dialog"/);
  // Order form carries the same notice without a consent checkbox.
  const order = read("src/components/OrderFlow.jsx");
  assert.match(order, /privacyCopy\(lang\)\.formNotice/);
  assert.match(order, /\/kvkk/);
});

test("privacy copy is complete x10, same shape, Turkish prevails", () => {
  const shape = PRIVACY_COPY.tr.sections.map((s) => s.p.length);
  assert.equal(PRIVACY_COPY.tr.turkishPrevails, "");
  for (const lang of LANGS) {
    const copy = PRIVACY_COPY[lang];
    assert.ok(copy, lang);
    for (const key of ["title", "intro", "updatedLabel", "controllerHeading", "controllerIntro", "formNotice", "formNoticeLink", "footerLabel"]) {
      assert.ok(copy[key]?.length > 1, `${lang}.${key}`);
    }
    assert.deepEqual(copy.sections.map((s) => s.p.length), shape, `${lang} shape`);
    for (const section of copy.sections) {
      assert.ok(section.h.length > 1, `${lang} heading`);
      for (const paragraph of section.p) assert.ok(paragraph.length > 15, `${lang} paragraph`);
    }
    if (lang !== "tr") {
      assert.ok(copy.turkishPrevails.length > 20, `${lang} turkishPrevails`);
      assert.ok(copy.turkishLinkLabel.length > 2, `${lang} turkishLinkLabel`);
    }
  }
  assert.match(PRIVACY_UPDATED, /^\d{4}-\d{2}-\d{2}$/);
});

test("privacy notice invents no legal identity, email, KEP or placeholder", () => {
  const all = JSON.stringify(PRIVACY_COPY);
  assert.doesNotMatch(all, /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/, "email");
  assert.doesNotMatch(all, /\bKEP\b|kep\.tr/i, "KEP");
  assert.doesNotMatch(all, /A\.Ş\.|Ltd\.|Şti\.|MERSİS|vergi no/i, "legal identity");
  assert.doesNotMatch(all, /TODO|XXX|lorem|placeholder|\{\w+\}/i, "placeholder");
  // Published identity only: name plus both branch addresses/phones,
  // rendered from the central config.
  const page = read("src/components/PrivacyPage.jsx");
  assert.match(page, /ULAS_CONFIG\.branches/);
  assert.match(page, /branch\.address/);
  assert.match(page, /branch\.confirmedPhoneDisplay/);
  assert.equal(ULAS_CONFIG.branches.cihangir.confirmedPhoneDisplay, "+90 212 434 25 02");
  assert.equal(ULAS_CONFIG.branches.maslak.confirmedPhoneDisplay, "+90 212 813 57 57");
  assert.match(ULAS_CONFIG.branches.cihangir.address, /Liva Sk\. No: 15\/A/);
  assert.match(ULAS_CONFIG.branches.maslak.address, /^Yeni Ağaoğlu Maslak 1453,/);
});

test("privacy notice covers the actual flows", () => {
  const tr = JSON.stringify(PRIVACY_COPY.tr);
  for (const term of ["WhatsApp", "Vercel", "Google", "Nominatim", "Supabase", "90 gün", "11. maddesi", "çerez", "yerel depolama", "konum"]) {
    assert.match(tr, new RegExp(term), term);
  }
});

test("header, footer, sitemap, redirects and llms link the new pages", () => {
  assert.match(read("src/components/HeaderControls.jsx"), /\/reservation/);
  const footer = read("src/components/Footer.jsx");
  assert.match(footer, /\/reservation/);
  assert.match(footer, /\/kvkk/);
  const sitemap = read("src/app/sitemap.js");
  assert.match(sitemap, /path: "\/reservation"/);
  assert.match(sitemap, /path: "\/kvkk"/);
  const config = read("next.config.mjs");
  assert.match(config, /source: "\/rezervasyon", destination: "\/reservation"/);
  assert.match(config, /source: "\/privacy", destination: "\/kvkk"/);
  assert.doesNotMatch(config, /reservation", destination: "\/contact"/);
  assert.doesNotMatch(config, /rezervasyon", destination: "\/contact"/);
  const llms = read("public/llms.txt");
  assert.match(llms, /ulasbalikcilik\.com\/reservation/);
  assert.match(llms, /ulasbalikcilik\.com\/kvkk/);
  // Reservation page carries the offer card and a menu link.
  const page = read("src/components/ReservationPage.jsx");
  assert.match(page, /OfferBanner/);
  assert.match(page, /\/menu/);
});

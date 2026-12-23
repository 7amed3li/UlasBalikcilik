import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildWhatsAppDirectReservationUrl,
  buildWhatsAppReservationUrl,
  BRANCH_WHATSAPP_NUMBERS,
} from "../src/lib/whatsappOrder.js";
import { RESERVATION_COPY, RESERVATION_LANG_LABELS_TR } from "../src/data/reservationCopy.js";

const LANGS = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"];

test("direct reservation link routes to each branch WhatsApp with no form", () => {
  for (const branch of ["cihangir", "maslak"]) {
    const url = buildWhatsAppDirectReservationUrl(branch, "Arapça");
    assert.ok(url.startsWith(`https://api.whatsapp.com/send?phone=${BRANCH_WHATSAPP_NUMBERS[branch]}&text=`));
    const text = decodeURIComponent(url.split("&text=")[1]);
    assert.match(text, /masa rezervasyonu yapmak istiyorum/);
    assert.match(text, /Dil: Arapça$/);
  }
  assert.equal(buildWhatsAppDirectReservationUrl("nope"), null);
});

test("reservation form fields are all optional: empty form still books", () => {
  const url = buildWhatsAppReservationUrl({ branch: "cihangir", name: "", date: "", time: "", guests: "", notes: "" });
  assert.ok(url);
  const text = decodeURIComponent(url.split("&text=")[1]);
  assert.match(text, /Şube: Cihangir/);
  assert.doesNotMatch(text, /İsim:|Tarih:|Saat:/);
});

test("filled form fields are included, empty ones omitted", () => {
  const url = buildWhatsAppReservationUrl({
    branch: "maslak", name: "Ahmet", date: "2026-12-31", time: "20:00", guests: "4", notes: "", langLabel: "Türkçe",
  });
  const text = decodeURIComponent(url.split("&text=")[1]);
  assert.match(text, /İsim: Ahmet/);
  assert.match(text, /Tarih: 31\.12\.2026/);
  assert.match(text, /Saat: 20:00/);
  assert.match(text, /Kişi Sayısı: 4/);
});

test("no-conditions copy exists in all ten languages", () => {
  for (const lang of LANGS) {
    const copy = RESERVATION_COPY[lang];
    assert.ok(copy, lang);
    for (const key of ["line", "whatsappReserve", "formOptional"]) {
      assert.ok(copy[key] && copy[key].length > 5, `${lang}.${key}`);
    }
    assert.ok(RESERVATION_LANG_LABELS_TR[lang], lang);
  }
});

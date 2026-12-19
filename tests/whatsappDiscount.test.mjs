import test from "node:test";
import assert from "node:assert/strict";
import { calculateWhatsAppDiscount } from "../src/lib/whatsappDiscount.js";
import { buildWhatsAppOrderUrl } from "../src/lib/whatsappOrder.js";

test("boundary: 1176.46 does not qualify, 1176.47 pays exactly 1000", () => {
  const below = calculateWhatsAppDiscount(1176.46);
  assert.equal(below.qualifies, false);
  assert.equal(below.remainingSubtotalTRY, 0.01);

  const at = calculateWhatsAppDiscount(1176.47);
  assert.equal(at.qualifies, true);
  assert.equal(at.discountTRY, 176.47);
  assert.equal(at.payableTRY, 1000);
  assert.equal(at.minimumSubtotalTRY, 1176.47);
});

test("realistic menu baskets cross the threshold both ways", () => {
  // Levrek Deniz Izgara 1100 + one 75 item = 1175, still short.
  const short = calculateWhatsAppDiscount(1100 + 75);
  assert.equal(short.qualifies, false);
  assert.equal(short.remainingSubtotalTRY, 1.47);

  // Levrek Deniz Izgara 1100 + Coca-Cola 90 = 1190.
  const over = calculateWhatsAppDiscount(1100 + 90);
  assert.equal(over.qualifies, true);
  assert.equal(over.discountTRY, 178.5);
  assert.equal(over.payableTRY, 1011.5);

  // Removing the drink drops back below the threshold.
  assert.equal(calculateWhatsAppDiscount(1100).qualifies, false);
});

function orderMessage({ branch, prices }) {
  const url = buildWhatsAppOrderUrl({
    cart: prices.map((price, i) => ({ id: `item${i}`, qty: 1, price })),
    getItemName: (id) => `Yemek ${id}`,
    getPrice: (item) => item.price,
    branch,
    paymentMethod: "cash",
    delivery: { name: "Test", address: "Test adres", note: "" },
    langLabel: "Arapça",
  });
  return { url, text: new URL(url).searchParams.get("text") };
}

test("WhatsApp message shows discount lines only when qualified", () => {
  const qualified = orderMessage({ branch: "cihangir", prices: [1100, 90] });
  assert.match(qualified.url, /phone=905324527430/);
  assert.match(qualified.text, /Ara Toplam: ₺1\.190,00/);
  assert.match(qualified.text, /WhatsApp İndirimi \(%15\): -₺178,50/);
  assert.match(qualified.text, /\*Genel Toplam: ₺1\.011,50\*/);
  assert.ok(qualified.text.endsWith("Dil: Arapça"));

  const plain = orderMessage({ branch: "maslak", prices: [700] });
  assert.match(plain.url, /phone=905015541920/);
  assert.match(plain.text, /\*Toplam: ₺700,00\*/);
  assert.doesNotMatch(plain.text, /İndirimi/);
  assert.ok(plain.text.endsWith("Dil: Arapça"));
});

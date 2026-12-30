// WhatsApp ordering helpers for Ulaş Balıkçılık.
import { calculateWhatsAppDiscount } from "./whatsappDiscount.js";
//
// The customer chooses a branch first; the choice routes the order to
// that branch's own WhatsApp number (owner ruling 2026-12-02):
//   Cihangir    → 0532 452 74 30
//   Maslak 1453 → +90 501 554 19 20
export const BRANCH_WHATSAPP_NUMBERS = {
  cihangir: "905324527430",
  maslak: "905015541920",
};

// Branch names as they appear in the (always Turkish) order message.
// Direct chat link for a branch, server-renderable in the footer so a
// visitor can reach the branch WhatsApp in one tap from any page.
export function buildWhatsAppContactUrl(branch, text) {
  const number = BRANCH_WHATSAPP_NUMBERS[branch];
  if (!number) return null;
  return text ? waUrl(number, text) : `https://api.whatsapp.com/send?phone=${number}`;
}

export const BRANCH_NAMES_TR = {
  cihangir: "Cihangir",
  maslak: "Maslak 1453",
};

const tryFormatter = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
});

// Prices in the WhatsApp message are always in ₺ (TRY) — the order
// data (src/data/orderMenu.js) is TRY-denominated and the restaurant
// settles in lira, regardless of the visitor's display currency.
export function formatTRY(amount) {
  return tryFormatter.format(amount);
}

// Direct api.whatsapp.com endpoint: wa.me answers with an HTTP 302
// redirect to this same endpoint, so linking here saves one full
// network round trip on every order tap (measured, 2026-12-02).
function waUrl(number, text) {
  return `https://api.whatsapp.com/send?phone=${number}&text=${encodeURIComponent(text)}`;
}

// The order message is ALWAYS fully Turkish (owner ruling 2026-12-02:
// the message lands with the kitchen, whatever language the customer
// browsed the site in) — Turkish dish names, Turkish labels, Turkish
// payment line. The customer's on-screen UI stays in their language;
// only this message is forced Turkish. As the very last line it
// carries exactly one marker of the customer's browsing language:
// "Dil: <Turkish name of that language>".
const LABELS_TR = {
  title: "Yeni Sipariş",
  branch: "Şube",
  total: "Toplam",
  subtotal: "Ara Toplam",
  whatsappDiscount: "WhatsApp İndirimi",
  grandTotal: "Genel Toplam",
  name: "İsim",
  address: "Adres",
  note: "Not",
  payment: "Ödeme",
  payCashAtDoor: "Kapıda Nakit Ödeme",
  payCardAtDoor: "Kapıda Kart ile Ödeme",
};

// Cart checkout link: composes the structured Turkish order message
// from the cart and routes it to the chosen branch's WhatsApp.
// - cart: [{ id, qty }] from AppContext
// - getItemName(id): the TURKISH dish name (orderMenu name.tr)
// - getPrice(item): TRY unit price from the order data, or null
// - branch: "cihangir" | "maslak" (required — no branch, no order)
// - paymentMethod: "cash" | "card" (paid at the door)
// - delivery: { name, address, note } from the cart's address form.
//   The note line is emitted only when a note was given. No phone
//   line is ever emitted: the message arrives from the customer's
//   own WhatsApp, so the branch already sees the number.
// - location (optional): { lat, lng } captured from the device when
//   the customer opts in ("add my location to the order"). Appended
//   as a Google Maps link with the fixed Turkish label "Konum".
// - langLabel: Turkish name of the customer's UI language — appended
//   as the very last line ("Dil: …").
// Returns null when the cart is empty, the branch is missing, or any
// price is unavailable, so the caller can hide/disable the button
// instead of sending a broken order.
export function buildWhatsAppOrderUrl({ cart, getItemName, getPrice, branch, paymentMethod, delivery, location, langLabel }) {
  if (!Array.isArray(cart) || cart.length === 0) return null;
  const number = BRANCH_WHATSAPP_NUMBERS[branch];
  if (!number) return null;

  const lines = [];
  let subtotalKurus = 0;
  for (const item of cart) {
    const unitPrice = getPrice(item);
    if (unitPrice == null) return null;
    const lineTotalKurus = Math.round(unitPrice * item.qty * 100);
    subtotalKurus += lineTotalKurus;
    lines.push(`${item.qty} × ${getItemName(item.id)} — ${formatTRY(lineTotalKurus / 100)}`);
  }
  const discount = calculateWhatsAppDiscount(subtotalKurus / 100);
  const totalLines = discount.qualifies
    ? [
        `${LABELS_TR.subtotal}: ${formatTRY(discount.subtotalTRY)}`,
        `${LABELS_TR.whatsappDiscount} (%${discount.percent}): -${formatTRY(discount.discountTRY)}`,
        `*${LABELS_TR.grandTotal}: ${formatTRY(discount.payableTRY)}*`,
      ]
    : [`*${LABELS_TR.total}: ${formatTRY(discount.subtotalTRY)}*`];

  const contactLines = delivery
    ? [
        `${LABELS_TR.name}: ${delivery.name}`,
        `${LABELS_TR.address}: ${delivery.address}`,
        ...(delivery.note ? [`${LABELS_TR.note}: ${delivery.note}`] : []),
      ]
    : [`${LABELS_TR.name}:`, `${LABELS_TR.address}:`, `${LABELS_TR.note}:`];

  const divider = "———————————";
  const message = [
    `*${LABELS_TR.title} — Ulaş Balıkçılık*`,
    `${LABELS_TR.branch}: ${BRANCH_NAMES_TR[branch]}`,
    divider,
    ...lines,
    divider,
    ...totalLines,
    `${LABELS_TR.payment}: ${paymentMethod === "card" ? LABELS_TR.payCardAtDoor : LABELS_TR.payCashAtDoor}`,
    "",
    ...contactLines,
    ...(location
      ? [`Konum: https://www.google.com/maps?q=${location.lat.toFixed(6)},${location.lng.toFixed(6)}`]
      : []),
    ...(langLabel ? [`Dil: ${langLabel}`] : []),
  ].join("\n");

  return waUrl(number, message);
}

// Direct reservation link with no form at all: booking has no
// conditions (owner ruling, confirmed by Hamed 2026-12-23), so the
// guest can message the branch on WhatsApp and book right away.
// Same house rules: always Turkish, branch's own number, browsing
// language marked once as the last line ("Dil: …").
export function buildWhatsAppDirectReservationUrl(branch, langLabel) {
  const number = BRANCH_WHATSAPP_NUMBERS[branch];
  if (!number) return null;
  const message = [
    `Merhaba, ${BRANCH_NAMES_TR[branch]} şubenizde masa rezervasyonu yapmak istiyorum.`,
    "Tarih:",
    "Saat:",
    "Kişi Sayısı:",
    ...(langLabel ? [`Dil: ${langLabel}`] : []),
  ].join("\n");
  return waUrl(number, message);
}

// Table reservation link from the optional form: same house rules
// as the order message — always fully Turkish, routed to the chosen
// branch's own WhatsApp number, browsing language marked once as
// the last line ("Dil: …"). The reservation arrives from the
// customer's own WhatsApp, so no phone line is emitted. Every form
// field is optional (booking has no conditions); only the fields
// the guest actually filled are included in the message.
export function buildWhatsAppReservationUrl({ branch, name, date, time, guests, notes, langLabel }) {
  const number = BRANCH_WHATSAPP_NUMBERS[branch];
  if (!number) return null;
  const cleanName = (name || "").trim();

  const [y, m, d] = (date || "").split("-");
  const dateTr = y && m && d ? `${d}.${m}.${y}` : date;

  const divider = "———————————";
  const message = [
    `*Yeni Rezervasyon — Ulaş Balıkçılık*`,
    `${LABELS_TR.branch}: ${BRANCH_NAMES_TR[branch]}`,
    divider,
    ...(cleanName ? [`${LABELS_TR.name}: ${cleanName}`] : []),
    ...(dateTr ? [`Tarih: ${dateTr}`] : []),
    ...(time ? [`Saat: ${time}`] : []),
    ...(guests ? [`Kişi Sayısı: ${guests}`] : []),
    ...(notes && notes.trim() ? [`${LABELS_TR.note}: ${notes.trim()}`] : []),
    ...(langLabel ? [`Dil: ${langLabel}`] : []),
  ].join("\n");

  return waUrl(number, message);
}

// Dish-level order link from a menu card or dish page. Same house
// rules: always Turkish, routed to the branch's own WhatsApp number,
// browsing language marked once as the last line. The price is the
// database price at render time; when it is unavailable the price
// line is omitted instead of inventing a value.
export function buildWhatsAppDishUrl({ branch, dishNameTr, priceTRY, langLabel }) {
  const number = BRANCH_WHATSAPP_NUMBERS[branch];
  if (!number || !dishNameTr) return null;
  const price = Number(priceTRY);
  const message = [
    `Merhaba, ${BRANCH_NAMES_TR[branch]} şubenizden sipariş vermek istiyorum.`,
    `Ürün: ${dishNameTr}`,
    "Adet:",
    ...(price > 0 ? [`Birim Fiyat: ${formatTRY(price)}`] : []),
    ...(langLabel ? [`Dil: ${langLabel}`] : []),
  ].join("\n");
  return waUrl(number, message);
}

import { WHATSAPP_DISCOUNT } from "../data/ulasConfig.js";

// Money is handled in integer kuruş so the cart UI and the WhatsApp
// message always reconcile to the exact same kuruş. The discount is
// rounded to the nearest kuruş, then subtracted; the order qualifies
// only when that payable total reaches the configured minimum.
// With 15% and a TRY 1,000 minimum, the first qualifying subtotal is
// TRY 1,176.47: discount TRY 176.47, payable exactly TRY 1,000.00.
// TRY 1,176.46 leaves a payable total of TRY 999.99 and does not qualify.
export function calculateWhatsAppDiscount(subtotalTRY) {
  const { percent, minimumPayableTRY } = WHATSAPP_DISCOUNT;
  const minimumPayableKurus = Math.round(minimumPayableTRY * 100);
  const subtotalKurus = Math.max(0, Math.round(Number(subtotalTRY || 0) * 100));

  const payableFor = (valueKurus) =>
    valueKurus - Math.round((valueKurus * percent) / 100);

  // Smallest subtotal whose rounded payable total reaches the minimum.
  let low = 0;
  let high = minimumPayableKurus * 2;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (payableFor(mid) >= minimumPayableKurus) high = mid;
    else low = mid + 1;
  }
  const minimumSubtotalKurus = low;

  const qualifies = subtotalKurus >= minimumSubtotalKurus;
  const discountKurus = qualifies
    ? Math.round((subtotalKurus * percent) / 100)
    : 0;
  const payableKurus = subtotalKurus - discountKurus;
  const remainingSubtotalKurus = qualifies
    ? 0
    : minimumSubtotalKurus - subtotalKurus;

  return {
    percent,
    minimumPayableTRY,
    minimumPayableKurus,
    minimumSubtotalKurus,
    minimumSubtotalTRY: minimumSubtotalKurus / 100,
    subtotalKurus,
    subtotalTRY: subtotalKurus / 100,
    discountKurus,
    discountTRY: discountKurus / 100,
    payableKurus,
    payableTRY: payableKurus / 100,
    remainingSubtotalKurus,
    remainingSubtotalTRY: remainingSubtotalKurus / 100,
    qualifies,
  };
}

const LOCALE_TAGS = {
  tr: "tr-TR",
  en: "en-US",
  ar: "ar-EG",
  ru: "ru-RU",
  fa: "fa-IR",
  fr: "fr-FR",
  de: "de-DE",
  it: "it-IT",
  es: "es-ES",
  zh: "zh-CN",
};

// Offer copy lives in each locale file with {percent} and {minimum}
// placeholders, so the numbers always come from WHATSAPP_DISCOUNT.
export function formatWhatsAppDiscountOffer(template, lang) {
  if (!template) return "";
  const minimum = new Intl.NumberFormat(LOCALE_TAGS[lang] || "tr-TR").format(
    WHATSAPP_DISCOUNT.minimumPayableTRY
  );
  return template
    .replace("{percent}", String(WHATSAPP_DISCOUNT.percent))
    .replace("{minimum}", minimum);
}

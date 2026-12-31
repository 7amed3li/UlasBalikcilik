"use client";

import menuTr from "@/i18n/menu/tr.json";
import { RESERVATION_LANG_LABELS_TR } from "@/data/reservationCopy";
import { buildWhatsAppDishUrl } from "@/lib/whatsappOrder";
import { trackEvent } from "@/lib/trackingUtils";

const ORDER_LABEL = {
  tr: "WhatsApp ile sipariş ver",
  en: "Order on WhatsApp",
  ar: "اطلب على واتساب",
  ru: "Заказать в WhatsApp",
  fa: "سفارش در واتس‌اپ",
  fr: "Commander sur WhatsApp",
  de: "Per WhatsApp bestellen",
  it: "Ordina su WhatsApp",
  es: "Pedir por WhatsApp",
  zh: "通过 WhatsApp 下单",
};

const BRANCHES = [
  ["cihangir", "Cihangir"],
  ["maslak", "Maslak 1453"],
];

// Dish-level WhatsApp actions. The message always carries the Turkish
// dish name, the branch, a quantity placeholder and the database price
// passed in at render time. When no database price exists the price
// line is omitted, never replaced with a hard-coded value.
export default function DishWhatsAppActions({ itemId, priceTRY, lang = "tr", compact = false }) {
  const dishNameTr = menuTr.items?.[itemId]?.name;
  if (!dishNameTr) return null;
  const label = ORDER_LABEL[lang] || ORDER_LABEL.en;
  return (
    <div
      className={`grid grid-cols-2 gap-2 ${compact ? "" : "w-full"}`}
      onClick={(event) => event.stopPropagation()}
    >
      {BRANCHES.map(([branchId, branchName]) => (
        <a
          key={branchId}
          href={buildWhatsAppDishUrl({
            branch: branchId,
            dishNameTr,
            priceTRY,
            langLabel: RESERVATION_LANG_LABELS_TR[lang],
          })}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("dish_whatsapp_click", {
              language: lang,
              branch: branchId,
              dish: dishNameTr,
              ...(priceTRY > 0
                ? { currency: "TRY", value: priceTRY }
                : {}),
            })
          }
          aria-label={`${label} · ${dishNameTr} · ${branchName}`}
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-2 text-center text-xs font-extrabold leading-tight text-[#06384E] transition-colors hover:bg-[#1DA851] hover:text-white"
        >
          <span>{label}</span>
          <span aria-hidden="true">·</span>
          <span>{branchName}</span>
        </a>
      ))}
    </div>
  );
}

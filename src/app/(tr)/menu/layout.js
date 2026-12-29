import React from "react";
import { getLivePricesMap } from "@/lib/services/priceService";
import { buildMenuSchema } from "@/lib/menuSchema";
import { MENU_DESCRIPTIONS, OG_IMAGE } from "@/data/pageMeta";

export const metadata = {
  title: "Menü | Ulaş Balıkçılık, Cihangir & Maslak 1453 Balık Restoranı",
  description: MENU_DESCRIPTIONS.tr,
  alternates: {
    canonical: "https://www.ulasbalikcilik.com/menu",
    languages: {
      "x-default": "https://www.ulasbalikcilik.com/menu",
      tr: "https://www.ulasbalikcilik.com/menu",
      en: "https://www.ulasbalikcilik.com/en/menu",
      ar: "https://www.ulasbalikcilik.com/ar/menu",
      ru: "https://www.ulasbalikcilik.com/ru/menu",
      fa: "https://www.ulasbalikcilik.com/fa/menu",
      fr: "https://www.ulasbalikcilik.com/fr/menu",
      de: "https://www.ulasbalikcilik.com/de/menu",
      it: "https://www.ulasbalikcilik.com/it/menu",
      es: "https://www.ulasbalikcilik.com/es/menu",
      zh: "https://www.ulasbalikcilik.com/zh/menu",
    },
  },
  keywords: [
    "Ulaş Balıkçılık menü",
    "Ulaş Balık Cihangir",
    "Ulaş Balık Maslak 1453",
    "balık menüsü İstanbul",
    "hamsi tava",
    "levrek ızgara",
    "çipura ızgara",
    "deniz mezeleri",
  ],
  openGraph: {
    title: "Menü | Ulaş Balıkçılık, Cihangir & Maslak 1453",
    description:
      "Günlük taze balıklar, ızgaralar, tavalar, deniz mezeleri ve tatlılar.",
    url: "https://www.ulasbalikcilik.com/menu",
    siteName: "Ulaş Balıkçılık",
    images: [OG_IMAGE],
  },
};

// Menu revalidates daily as a safety net; an admin price edit
// invalidates the menu-prices tag and this path immediately.
export const revalidate = 86400;

export default async function MenuLayout({ children }) {
  let livePrices = {};
  try {
    livePrices = await getLivePricesMap();
  } catch {
    // Database failure must not fail the page; the schema then
    // carries names only and the browser refreshes prices itself.
    livePrices = {};
  }
  const menuSchema = buildMenuSchema("tr", livePrices);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuSchema) }}
      />
      {children}
    </>
  );
}

import React from "react";
import { menuData } from "@/data/menuData";
import trMenu from "@/i18n/menu/tr.json";
import { getLivePricesMap } from "@/lib/services/priceService";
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

export default async function MenuLayout({ children }) {
  const siteUrl = "https://www.ulasbalikcilik.com";
  const livePrices = await getLivePricesMap();

  const menuSections = menuData.map((cat) => {
    const catNameTr = trMenu.categories?.[cat.id] || cat.category?.tr || cat.id;

    return {
      "@type": "MenuSection",
      name: catNameTr,
      hasMenuItem: (cat.items || []).map((item) => {
        const trItem = trMenu.items?.[item.id] || {};
        const itemName = trItem.name || item.name?.tr || item.id;
        const itemPrice = livePrices[item.id];

        return {
          "@type": "MenuItem",
          name: itemName,
          description: trItem.desc || item.description?.tr || itemName,
          ...(itemPrice > 0 ? { offers: {
            "@type": "Offer",
            price: itemPrice,
            priceCurrency: "TRY",
            availability: "https://schema.org/InStock",
            url: `${siteUrl}/menu#${cat.id}`,
          } } : {}),
        };
      }),
    };
  });

  const menuSchema = {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: "Ulaş Balıkçılık Dijital Menü",
    url: `${siteUrl}/menu`,
    mainEntityOfPage: `${siteUrl}/menu`,
    inLanguage: ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"],
    hasMenuSection: menuSections,
  };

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

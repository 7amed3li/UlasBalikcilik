// Menu structured data for every language, built from the same two
// sources the visible menu uses: the per-language menu files for
// names and descriptions, and the live database prices map for
// offers. No price is hard-coded here; an item without a positive
// database price simply carries no offer.
import { menuData } from "@/data/menuData";
import trMenu from "@/i18n/menu/tr.json";
import enMenu from "@/i18n/menu/en.json";
import arMenu from "@/i18n/menu/ar.json";
import ruMenu from "@/i18n/menu/ru.json";
import faMenu from "@/i18n/menu/fa.json";
import frMenu from "@/i18n/menu/fr.json";
import deMenu from "@/i18n/menu/de.json";
import itMenu from "@/i18n/menu/it.json";
import esMenu from "@/i18n/menu/es.json";
import zhMenu from "@/i18n/menu/zh.json";

const MENU_BY_LANG = {
  tr: trMenu,
  en: enMenu,
  ar: arMenu,
  ru: ruMenu,
  fa: faMenu,
  fr: frMenu,
  de: deMenu,
  it: itMenu,
  es: esMenu,
  zh: zhMenu,
};

export const MENU_LANGS = Object.keys(MENU_BY_LANG);

export function buildMenuSchema(lang, livePrices = {}) {
  const siteUrl = "https://www.ulasbalikcilik.com";
  const locale = MENU_BY_LANG[lang] ? lang : "tr";
  const menu = MENU_BY_LANG[locale];
  const menuUrl =
    locale === "tr" ? `${siteUrl}/menu` : `${siteUrl}/${locale}/menu`;

  const menuSections = menuData.map((cat) => ({
    "@type": "MenuSection",
    name:
      menu.categories?.[cat.id] ||
      trMenu.categories?.[cat.id] ||
      cat.category?.[locale] ||
      cat.id,
    hasMenuItem: (cat.items || []).map((item) => {
      const localItem = menu.items?.[item.id] || {};
      const trItem = trMenu.items?.[item.id] || {};
      const itemName = localItem.name || trItem.name || item.name?.tr || item.id;
      const itemPrice = livePrices[item.id];

      return {
        "@type": "MenuItem",
        name: itemName,
        description:
          localItem.desc || trItem.desc || item.description?.tr || itemName,
        ...(itemPrice > 0
          ? {
              // No per-item url/availability: the Menu url above is
              // the offer target, and repeating both fields on all
              // 136 items cost ~11 KB of HTML per menu page.
              offers: {
                "@type": "Offer",
                price: itemPrice,
                priceCurrency: "TRY",
              },
            }
          : {}),
      };
    }),
  }));

  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: "Ulaş Balıkçılık",
    url: menuUrl,
    mainEntityOfPage: menuUrl,
    inLanguage: locale,
    hasMenuSection: menuSections,
  };
}

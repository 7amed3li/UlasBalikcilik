import { menuData } from "@/data/menuData";
import { GUIDE_SLUGS } from "@/data/guideLinks";
import menuTr from "@/i18n/menu/tr.json";

// Regenerate daily. No lastModified is emitted: the true content-change
// date per URL is not tracked, and a uniform build timestamp would be
// a false freshness signal.
export const revalidate = 86400;

const BASE_URL = "https://www.ulasbalikcilik.com";
const LOCALES = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"];
const CORE_PAGES = ["", "/menu", "/about", "/contact", "/branches"];

// Only signature dishes with a real photo and a unique description
// stay in the sitemap. Every dish route remains live and indexable;
// the sitemap simply stops asking crawlers to process 1,360 dish URLs
// ahead of the core and guide pages that match restaurant-choice
// intent.
function signatureDishes() {
  const seenDescriptions = new Set();
  return menuData
    .flatMap((category) => category.items || [])
    .filter((item) => {
      if (!item?.id || !item.image || !item.tags?.includes("signature")) return false;
      const description = menuTr.items?.[item.id]?.desc?.trim();
      if (!description || seenDescriptions.has(description)) return false;
      seenDescriptions.add(description);
      return true;
    });
}

export default async function sitemap() {
  const pages = [];

  for (const locale of LOCALES) {
    const prefix = locale === "tr" ? "" : `/${locale}`;
    for (const page of CORE_PAGES) {
      pages.push({
        url: `${BASE_URL}${prefix}${page}`,
        changeFrequency: page === "" || page === "/menu" ? "daily" : "monthly",
        priority: page === "" ? 1.0 : page === "/menu" ? 0.95 : 0.85,
      });
    }
    for (const slug of GUIDE_SLUGS) {
      pages.push({
        url: `${BASE_URL}/${locale}/guide/${slug}`,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  }

  for (const item of signatureDishes()) {
    pages.push({
      url: `${BASE_URL}/dish/${item.id}`,
      changeFrequency: "weekly",
      priority: 0.7,
    });
    for (const locale of LOCALES.filter((loc) => loc !== "tr")) {
      pages.push({
        url: `${BASE_URL}/${locale}/dish/${item.id}`,
        changeFrequency: "weekly",
        priority: 0.65,
      });
    }
  }

  return pages;
}

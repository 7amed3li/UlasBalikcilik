import LuxuryHome from "@/components/luxury/LuxuryHome";
import { translations, menuTranslations } from "@/i18n/translations";
import { getLivePricesMap } from "@/lib/services/priceService";
import { HOME_TITLES, HOME_DESCRIPTIONS } from "@/data/homeMeta";
import { OG_IMAGE } from "@/data/pageMeta";

const SITE_URL = "https://www.ulasbalikcilik.com";
const HOME_LOCALES = ["en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"];

export const metadata = {
  title: HOME_TITLES.tr,
  description: HOME_DESCRIPTIONS.tr,
  alternates: {
    canonical: SITE_URL,
    languages: {
      "x-default": SITE_URL,
      tr: SITE_URL,
      ...Object.fromEntries(HOME_LOCALES.map((lang) => [lang, `${SITE_URL}/${lang}`])),
    },
  },
  openGraph: {
    title: HOME_TITLES.tr,
    description: HOME_DESCRIPTIONS.tr,
    url: SITE_URL,
    siteName: "Ulaş Balıkçılık",
    locale: "tr_TR",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLES.tr,
    description: HOME_DESCRIPTIONS.tr,
    images: [OG_IMAGE.url],
  },
};

// Homepage revalidates daily as a safety net; an admin price edit
// invalidates the menu-prices tag and this path immediately.
export const revalidate = 86400;

export default async function Home({ lang = "tr" }) {
  const prices = await getLivePricesMap().catch(() => ({}));
  return (
    <LuxuryHome
      lang={lang}
      dicts={{
        ui: translations[lang] || translations.tr,
        menu: menuTranslations[lang] || menuTranslations.tr,
      }}
      prices={prices}
    />
  );
}

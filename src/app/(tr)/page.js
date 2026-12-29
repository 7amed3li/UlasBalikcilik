import LuxuryHome from "@/components/luxury/LuxuryHome";
import { translations, menuTranslations } from "@/i18n/translations";
import { getLivePricesMap } from "@/lib/services/priceService";

// Homepage revalidates daily as a safety net; an admin price edit
// invalidates the menu-prices tag and this path immediately.
export const revalidate = 86400;

export default async function Home({ lang = "tr" }) {
  const prices = await getLivePricesMap();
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

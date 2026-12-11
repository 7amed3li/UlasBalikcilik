import { headers } from "next/headers";
import LuxuryHome from "@/components/luxury/LuxuryHome";
import { translations, menuTranslations } from "@/i18n/translations";
import { getLivePricesMap } from "@/lib/services/priceService";

export default async function Home() {
  const headersList = await headers();
  const locale = headersList.get("x-locale") || "tr";
  const prices = await getLivePricesMap();
  return (
    <LuxuryHome
      lang={locale}
      dicts={{
        ui: translations[locale] || translations.tr,
        menu: menuTranslations[locale] || menuTranslations.tr,
      }}
      prices={prices}
    />
  );
}

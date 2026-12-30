import MenuPage from "@/app/(tr)/menu/page";
import { RESTAURANT_INFO } from "@/data/breakfastConfig";
import { MENU_DESCRIPTIONS, OG_IMAGE, MENU_TITLES } from "@/data/pageMeta";

const siteUrl = RESTAURANT_INFO.siteUrl;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const titles = MENU_TITLES;
  const descriptions = MENU_DESCRIPTIONS;

  const currentTitle = titles[lang] || titles.en;
  const currentDesc = descriptions[lang] || descriptions.en;

  return {
    title: currentTitle,
    description: currentDesc,
    alternates: {
      canonical: lang === "tr" ? `${siteUrl}/menu` : `${siteUrl}/${lang}/menu`,
      languages: {
        "x-default": `${siteUrl}/menu`,
        en: `${siteUrl}/en/menu`,
        ar: `${siteUrl}/ar/menu`,
        tr: `${siteUrl}/menu`,
        ru: `${siteUrl}/ru/menu`,
        fa: `${siteUrl}/fa/menu`,
        fr: `${siteUrl}/fr/menu`,
        de: `${siteUrl}/de/menu`,
        it: `${siteUrl}/it/menu`,
        es: `${siteUrl}/es/menu`,
        zh: `${siteUrl}/zh/menu`,
      },
    },
    openGraph: {
      title: currentTitle,
      description: currentDesc,
      url: lang === "tr" ? `${siteUrl}/menu` : `${siteUrl}/${lang}/menu`,
      siteName: "Ulaş Balıkçılık",
      type: "website",
      images: [OG_IMAGE],
    },
  };
}

export default async function LocalizedMenuPage({ params }) {
  const { lang } = await params;
  return (
    <div data-locale={lang} className="localized-menu-wrapper">
      <MenuPage />
    </div>
  );
}

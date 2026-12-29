import MenuPage from "@/app/(tr)/menu/page";
import { RESTAURANT_INFO } from "@/data/breakfastConfig";
import { MENU_DESCRIPTIONS, OG_IMAGE } from "@/data/pageMeta";

const siteUrl = RESTAURANT_INFO.siteUrl;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const titles = {
    tr: "Menü | Ulaş Balıkçılık | Cihangir & Maslak 1453",
    en: "Menu | Ulaş Balıkçılık | Fish & Seafood Restaurant",
    ar: "قائمة الطعام (المنيو) | مطعم أولاش باليك للأسماك والمأكولات البحرية",
    fa: "منوی غذا | رستوران ماهی و غذاهای دریایی اولاش بالیک",
    ru: "Меню | Рыбный ресторан Ulaş Balıkçılık",
    fr: "Menu | Restaurant de Poisson Ulaş Balıkçılık",
    de: "Speisekarte | Fischrestaurant Ulaş Balıkçılık",
    it: "Menu | Ristorante di Pesce Ulaş Balıkçılık",
    es: "Menú | Restaurante de Pescado Ulaş Balıkçılık",
    zh: "菜单 | Ulaş Balıkçılık 海鲜与鲜鱼餐厅",
  };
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

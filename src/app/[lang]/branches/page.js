import BranchesPage from "@/app/(tr)/branches/page";
import { OG_IMAGE, BRANCHES_DESCRIPTIONS } from "@/data/pageMeta";
import { RESTAURANT_INFO } from "@/data/breakfastConfig";

const siteUrl = RESTAURANT_INFO.siteUrl;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const titles = {
    tr: "Şubelerimiz | Cihangir ve Maslak 1453 Balık Restoranı, Ulaş Balıkçılık",
    en: "Our Branches | Fish Restaurant in Cihangir and Maslak 1453, Ulaş Balıkçılık",
    ar: "فروعنا | مطعم أسماك في جيهانغير ومسلك 1453، أولاش باليك",
    ru: "Наши филиалы | Рыбный ресторан в Джихангире и Маслак 1453, Ulaş Balıkçılık",
    fa: "شعبه‌های ما | رستوران ماهی در جیهانگیر و مسلک ۱۴۵۳، اولاش بالیک",
    fr: "Nos succursales | Restaurant de poisson à Cihangir et Maslak 1453, Ulaş Balıkçılık",
    de: "Unsere Filialen | Fischrestaurant in Cihangir und Maslak 1453, Ulaş Balıkçılık",
    it: "Le nostre filiali | Ristorante di pesce a Cihangir e Maslak 1453, Ulaş Balıkçılık",
    es: "Nuestras sucursales | Restaurante de pescado en Cihangir y Maslak 1453, Ulaş Balıkçılık",
    zh: "我们的分店 | Cihangir 与 Maslak 1453 海鲜餐厅，Ulaş Balıkçılık",
  };
  const descriptions = BRANCHES_DESCRIPTIONS;
  const title = titles[lang] || titles.en;
  const description = descriptions[lang] || descriptions.en;
  return {
    title,
    description,
    alternates: {
      canonical: lang === "tr" ? `${siteUrl}/branches` : `${siteUrl}/${lang}/branches`,
      languages: {
        "x-default": `${siteUrl}/branches`,
        tr: `${siteUrl}/branches`,
        en: `${siteUrl}/en/branches`,
        ar: `${siteUrl}/ar/branches`,
        ru: `${siteUrl}/ru/branches`,
        fa: `${siteUrl}/fa/branches`,
        fr: `${siteUrl}/fr/branches`,
        de: `${siteUrl}/de/branches`,
        it: `${siteUrl}/it/branches`,
        es: `${siteUrl}/es/branches`,
        zh: `${siteUrl}/zh/branches`,
      },
    },
    openGraph: {
      title,
      description,
      url: lang === "tr" ? `${siteUrl}/branches` : `${siteUrl}/${lang}/branches`,
      siteName: "Ulaş Balıkçılık",
      type: "website",
      images: [OG_IMAGE],
    },
  };
}

export default function LocalizedBranchesPage() {
  return <BranchesPage />;
}

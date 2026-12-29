import AboutPage from "@/app/(tr)/about/page";
import { OG_IMAGE, ABOUT_DESCRIPTIONS } from "@/data/pageMeta";
import { RESTAURANT_INFO } from "@/data/breakfastConfig";

const siteUrl = RESTAURANT_INFO.siteUrl;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const titles = {
    tr: "Hakkımızda | Ulaş Balıkçılık, Cihangir'den Maslak 1453'e Karadeniz Balığı",
    en: "About Us | Ulaş Balıkçılık, Black Sea Fish from Cihangir to Maslak 1453",
    ar: "من نحن | أولاش باليك، أسماك البحر الأسود من جيهانغير إلى مسلك 1453",
    ru: "О нас | Ulaş Balıkçılık, черноморская рыба от Джихангира до Маслак 1453",
    fa: "درباره ما | اولاش بالیک، ماهی دریای سیاه از جیهانگیر تا مسلک ۱۴۵۳",
    fr: "À propos | Ulaş Balıkçılık, poisson de la mer Noire de Cihangir à Maslak 1453",
    de: "Über uns | Ulaş Balıkçılık, Schwarzmeerfisch von Cihangir bis Maslak 1453",
    it: "Chi siamo | Ulaş Balıkçılık, pesce del Mar Nero da Cihangir a Maslak 1453",
    es: "Nosotros | Ulaş Balıkçılık, pescado del Mar Negro de Cihangir a Maslak 1453",
    zh: "关于我们 | Ulaş Balıkçılık，从 Cihangir 到 Maslak 1453 的黑海鱼",
  };
  const descriptions = ABOUT_DESCRIPTIONS;
  const title = titles[lang] || titles.en;
  const description = descriptions[lang] || descriptions.en;
  return {
    title,
    description,
    alternates: {
      canonical: lang === "tr" ? `${siteUrl}/about` : `${siteUrl}/${lang}/about`,
      languages: {
        "x-default": `${siteUrl}/about`,
        tr: `${siteUrl}/about`,
        en: `${siteUrl}/en/about`,
        ar: `${siteUrl}/ar/about`,
        ru: `${siteUrl}/ru/about`,
        fa: `${siteUrl}/fa/about`,
        fr: `${siteUrl}/fr/about`,
        de: `${siteUrl}/de/about`,
        it: `${siteUrl}/it/about`,
        es: `${siteUrl}/es/about`,
        zh: `${siteUrl}/zh/about`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/${lang}/about`,
      siteName: "Ulaş Balıkçılık",
      type: "website",
      images: [OG_IMAGE],
    },
  };
}

export default function LocalizedAboutPage() {
  return <AboutPage />;
}

import AboutPage from "@/app/(tr)/about/page";
import { OG_IMAGE, ABOUT_DESCRIPTIONS, ABOUT_TITLES } from "@/data/pageMeta";
import { RESTAURANT_INFO } from "@/data/breakfastConfig";

const siteUrl = RESTAURANT_INFO.siteUrl;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const titles = ABOUT_TITLES;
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

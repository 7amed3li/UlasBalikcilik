import BranchesPage from "@/app/(tr)/branches/page";
import { OG_IMAGE, BRANCHES_DESCRIPTIONS, BRANCHES_TITLES } from "@/data/pageMeta";
import { RESTAURANT_INFO } from "@/data/breakfastConfig";

const siteUrl = RESTAURANT_INFO.siteUrl;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const titles = BRANCHES_TITLES;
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

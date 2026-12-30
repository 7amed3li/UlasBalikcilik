import ContactPage from "@/app/(tr)/contact/page";
import { RESTAURANT_INFO } from "@/data/breakfastConfig";
import { CONTACT_DESCRIPTIONS, OG_IMAGE, CONTACT_TITLES } from "@/data/pageMeta";

const siteUrl = RESTAURANT_INFO.siteUrl;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const titles = CONTACT_TITLES;
  const descriptions = CONTACT_DESCRIPTIONS;
  const title = titles[lang] || titles.en;
  const description = descriptions[lang] || descriptions.en;
  return {
    title,
    description,
    alternates: {
      canonical: lang === "tr" ? `${siteUrl}/contact` : `${siteUrl}/${lang}/contact`,
      languages: {
        "x-default": `${siteUrl}/contact`,
        tr: `${siteUrl}/contact`,
        en: `${siteUrl}/en/contact`,
        ar: `${siteUrl}/ar/contact`,
        ru: `${siteUrl}/ru/contact`,
        fa: `${siteUrl}/fa/contact`,
        fr: `${siteUrl}/fr/contact`,
        de: `${siteUrl}/de/contact`,
        it: `${siteUrl}/it/contact`,
        es: `${siteUrl}/es/contact`,
        zh: `${siteUrl}/zh/contact`,
      },
    },
    openGraph: {
      title,
      description,
      url: lang === "tr" ? `${siteUrl}/contact` : `${siteUrl}/${lang}/contact`,
      siteName: "Ulaş Balıkçılık",
      type: "website",
      images: [OG_IMAGE],
    },
  };
}

export default function LocalizedContactPage() {
  return <ContactPage />;
}

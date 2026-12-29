import { HOME_TITLES, HOME_DESCRIPTIONS } from "@/data/homeMeta";
import RootShell, { rootMetadata } from "@/components/RootShell";
import { OG_IMAGE } from "@/data/pageMeta";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const baseUrl = "https://www.ulasbalikcilik.com";

  const localeMap = {
    tr: "tr_TR",
    en: "en_US",
    ar: "ar_SA",
    ru: "ru_RU",
    fa: "fa_IR",
    fr: "fr_FR",
    de: "de_DE",
    it: "it_IT",
    es: "es_ES",
    zh: "zh_CN",
  };

  const titles = HOME_TITLES;

  const descriptions = HOME_DESCRIPTIONS;

  const currentLocale = localeMap[lang] || "tr_TR";
  const url = lang === "tr" ? baseUrl : `${baseUrl}/${lang}`;

  return {
    ...rootMetadata,
    title: titles[lang] || titles.en,
    description: descriptions[lang] || descriptions.en,
    alternates: {
      canonical: url,
      languages: {
        "x-default": baseUrl,
        tr: baseUrl,
        en: `${baseUrl}/en`,
        ar: `${baseUrl}/ar`,
        ru: `${baseUrl}/ru`,
        fa: `${baseUrl}/fa`,
        fr: `${baseUrl}/fr`,
        de: `${baseUrl}/de`,
        it: `${baseUrl}/it`,
        es: `${baseUrl}/es`,
        zh: `${baseUrl}/zh`,
      },
    },
    openGraph: {
      title: titles[lang] || titles.en,
      description: descriptions[lang] || descriptions.en,
      url: url,
      siteName: "Ulaş Balıkçılık",
      locale: currentLocale,
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: titles[lang] || titles.en,
      description: descriptions[lang] || descriptions.en,
      images: [OG_IMAGE.url],
    },
  };
}

import { notFound } from "next/navigation";

const LOCALES = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"];

export const dynamicParams = false;

// Prefixed locales prerender per language and revalidate weekly; home
// and menu override with a daily window, and an admin price edit
// invalidates the menu-prices tag immediately either way.
export const revalidate = 604800;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

// Root layout for the ten prefixed locales: html lang/dir, chrome and
// dictionaries all come from the [lang] segment, so every language
// prerenders instead of rendering per request.
export default async function LangRootLayout({ children, params }) {
  const { lang } = await params;
  if (!LOCALES.includes(lang)) notFound();
  return <RootShell locale={lang}>{children}</RootShell>;
}

import { OG_IMAGE, ABOUT_DESCRIPTIONS, ABOUT_TITLES } from "@/data/pageMeta";

export const metadata = {
  title: ABOUT_TITLES.tr,
  description: ABOUT_DESCRIPTIONS.tr,
  openGraph: {
    title: ABOUT_TITLES.tr,
    url: "https://www.ulasbalikcilik.com/about",
    siteName: "Ulaş Balıkçılık",
    locale: "tr_TR",
    type: "website",
    images: [OG_IMAGE],
  },
  alternates: {
    canonical: "https://www.ulasbalikcilik.com/about",
    languages: {
        "x-default": "https://www.ulasbalikcilik.com/about",
        "tr": `https://www.ulasbalikcilik.com/about`,
        "en": `https://www.ulasbalikcilik.com/en/about`,
        "ar": `https://www.ulasbalikcilik.com/ar/about`,
        "ru": `https://www.ulasbalikcilik.com/ru/about`,
        "fa": `https://www.ulasbalikcilik.com/fa/about`,
        "fr": `https://www.ulasbalikcilik.com/fr/about`,
        "de": `https://www.ulasbalikcilik.com/de/about`,
        "it": `https://www.ulasbalikcilik.com/it/about`,
        "es": `https://www.ulasbalikcilik.com/es/about`,
        "zh": `https://www.ulasbalikcilik.com/zh/about`,
    },
  },
};

export default function SegmentLayout({ children }) {
  return children;
}

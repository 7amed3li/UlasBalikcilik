import { OG_IMAGE, BRANCHES_DESCRIPTIONS } from "@/data/pageMeta";

export const metadata = {
  title: "Şubelerimiz | Cihangir ve Maslak 1453 Balık Restoranı, Ulaş Balıkçılık",
  description: BRANCHES_DESCRIPTIONS.tr,
  openGraph: {
    title: "Şubelerimiz | Cihangir ve Maslak 1453 Balık Restoranı, Ulaş Balıkçılık",
    description: BRANCHES_DESCRIPTIONS.tr,
    url: "https://www.ulasbalikcilik.com/branches",
    siteName: "Ulaş Balıkçılık",
    locale: "tr_TR",
    type: "website",
    images: [OG_IMAGE],
  },
  alternates: {
    canonical: "https://www.ulasbalikcilik.com/branches",
    languages: {
        "x-default": "https://www.ulasbalikcilik.com/branches",
        "tr": `https://www.ulasbalikcilik.com/branches`,
        "en": `https://www.ulasbalikcilik.com/en/branches`,
        "ar": `https://www.ulasbalikcilik.com/ar/branches`,
        "ru": `https://www.ulasbalikcilik.com/ru/branches`,
        "fa": `https://www.ulasbalikcilik.com/fa/branches`,
        "fr": `https://www.ulasbalikcilik.com/fr/branches`,
        "de": `https://www.ulasbalikcilik.com/de/branches`,
        "it": `https://www.ulasbalikcilik.com/it/branches`,
        "es": `https://www.ulasbalikcilik.com/es/branches`,
        "zh": `https://www.ulasbalikcilik.com/zh/branches`,
    },
  },
};

export default function SegmentLayout({ children }) {
  return children;
}

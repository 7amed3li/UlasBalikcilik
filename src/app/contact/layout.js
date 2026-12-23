import { CONTACT_DESCRIPTIONS, OG_IMAGE } from "@/data/pageMeta";

export const metadata = {
  title: "İletişim ve Rezervasyon | Ulaş Balıkçılık Cihangir ve Maslak 1453",
  description: CONTACT_DESCRIPTIONS.tr,
  openGraph: {
    title: "İletişim ve Rezervasyon | Ulaş Balıkçılık Cihangir ve Maslak 1453",
    description: CONTACT_DESCRIPTIONS.tr,
    url: "https://www.ulasbalikcilik.com/contact",
    siteName: "Ulaş Balıkçılık",
    locale: "tr_TR",
    type: "website",
    images: [OG_IMAGE],
  },
  alternates: {
    canonical: "https://www.ulasbalikcilik.com/contact",
    languages: {
        "x-default": "https://www.ulasbalikcilik.com/contact",
        "tr": `https://www.ulasbalikcilik.com/contact`,
        "en": `https://www.ulasbalikcilik.com/en/contact`,
        "ar": `https://www.ulasbalikcilik.com/ar/contact`,
        "ru": `https://www.ulasbalikcilik.com/ru/contact`,
        "fa": `https://www.ulasbalikcilik.com/fa/contact`,
        "fr": `https://www.ulasbalikcilik.com/fr/contact`,
        "de": `https://www.ulasbalikcilik.com/de/contact`,
        "it": `https://www.ulasbalikcilik.com/it/contact`,
        "es": `https://www.ulasbalikcilik.com/es/contact`,
        "zh": `https://www.ulasbalikcilik.com/zh/contact`,
    },
  },
};

export default function SegmentLayout({ children }) {
  return children;
}

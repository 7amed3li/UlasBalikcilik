import ContactPage from "@/app/(tr)/contact/page";
import { RESTAURANT_INFO } from "@/data/breakfastConfig";
import { CONTACT_DESCRIPTIONS, OG_IMAGE } from "@/data/pageMeta";

const siteUrl = RESTAURANT_INFO.siteUrl;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const titles = {
    tr: "İletişim ve Rezervasyon | Ulaş Balıkçılık Cihangir ve Maslak 1453",
    en: "Contact and Reservations | Ulaş Balıkçılık Cihangir and Maslak 1453",
    ar: "التواصل والحجز | أولاش باليك جيهانغير ومسلك 1453",
    ru: "Контакты и бронь | Ulaş Balıkçılık Джихангир и Маслак 1453",
    fa: "تماس و رزرو | اولاش بالیک جیهانگیر و مسلک ۱۴۵۳",
    fr: "Contact et réservations | Ulaş Balıkçılık Cihangir et Maslak 1453",
    de: "Kontakt und Reservierung | Ulaş Balıkçılık Cihangir und Maslak 1453",
    it: "Contatti e prenotazioni | Ulaş Balıkçılık Cihangir e Maslak 1453",
    es: "Contacto y reservas | Ulaş Balıkçılık Cihangir y Maslak 1453",
    zh: "联系与订桌 | Ulaş Balıkçılık Cihangir 与 Maslak 1453",
  };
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

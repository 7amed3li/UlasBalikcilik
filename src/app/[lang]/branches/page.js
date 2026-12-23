import BranchesPage from "@/app/branches/page";
import { OG_IMAGE } from "@/data/pageMeta";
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
  const descriptions = {
    tr: "Cihangir (Beyoğlu, Liva Sokak, 4.8) ve Maslak 1453 (Sarıyer, 4.9) şubelerimizin adresleri, çalışma saatleri ve telefonları. İki şube de gece 00.00'a kadar açık, rezervasyon ve WhatsApp siparişi alınır.",
    en: "Addresses, opening hours and phone numbers for our Cihangir branch in Beyoğlu (4.8) and Maslak 1453 branch in Sarıyer (4.9). Both open until midnight, with table booking and WhatsApp ordering.",
    ar: "عناوين وساعات عمل وأرقام فرع جيهانغير في بي أوغلو (4.8) وفرع مسلك 1453 في ساريير (4.9). الفرعان يفتحان حتى منتصف الليل، مع حجز الطاولات والطلب عبر واتساب.",
    ru: "Адреса, часы работы и телефоны филиала в Джихангире, Бейоглу (4.8) и филиала Маслак 1453 в Сарыере (4.9). Оба открыты до полуночи, бронь столов и заказ через WhatsApp.",
    fa: "نشانی، ساعت کاری و شماره تماس شعبه جیهانگیر در بیوغلو (۴.۸) و شعبه مسلک ۱۴۵۳ در سارییر (۴.۹). هر دو شعبه تا نیمه‌شب بازند، با رزرو میز و سفارش واتس‌اپی.",
    fr: "Adresses, horaires et téléphones de notre succursale de Cihangir à Beyoğlu (4,8) et de Maslak 1453 à Sarıyer (4,9). Toutes deux ouvertes jusqu'à minuit, réservation et commande WhatsApp.",
    de: "Adressen, Öffnungszeiten und Telefonnummern unserer Filiale in Cihangir, Beyoğlu (4,8) und in Maslak 1453, Sarıyer (4,9). Beide bis Mitternacht geöffnet, mit Tischreservierung und WhatsApp-Bestellung.",
    it: "Indirizzi, orari e telefoni della filiale di Cihangir a Beyoğlu (4,8) e di Maslak 1453 a Sarıyer (4,9). Entrambe aperte fino a mezzanotte, con prenotazione tavoli e ordini su WhatsApp.",
    es: "Direcciones, horarios y teléfonos de nuestra sucursal de Cihangir en Beyoğlu (4,8) y de Maslak 1453 en Sarıyer (4,9). Ambas abiertas hasta medianoche, con reserva de mesa y pedidos por WhatsApp.",
    zh: "Beyoğlu 区 Cihangir 分店（4.8）与 Sarıyer 区 Maslak 1453 分店（4.9）的地址、营业时间和电话。两家分店均营业至午夜，可订桌并通过 WhatsApp 订餐。",
  };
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

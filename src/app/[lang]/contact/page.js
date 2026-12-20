import ContactPage from "@/app/contact/page";
import { RESTAURANT_INFO } from "@/data/breakfastConfig";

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
  const descriptions = {
    tr: "Rezervasyon ve WhatsApp siparişi için Cihangir şubesi +90 212 434 25 02, Maslak 1453 şubesi +90 212 813 57 57. Adresler: Liva Sokak No: 15/A Beyoğlu ve Ağaoğlu Maslak 1453 Sarıyer. İki şube de 00.00'a kadar açık.",
    en: "For table booking and WhatsApp orders call Cihangir on +90 212 434 25 02 or Maslak 1453 on +90 212 813 57 57. Addresses: Liva Street No: 15/A, Beyoğlu and Ağaoğlu Maslak 1453, Sarıyer. Both branches open until midnight.",
    ar: "لحجز طاولة أو الطلب عبر واتساب اتصل بفرع جيهانغير على +90 212 434 25 02 أو بفرع مسلك 1453 على +90 212 813 57 57. العنوانان: شارع ليفا رقم 15/A في بي أوغلو، وأغاوغلو مسلك 1453 في ساريير. الفرعان يفتحان حتى منتصف الليل.",
    ru: "Для брони стола и заказа через WhatsApp звоните в Джихангир по номеру +90 212 434 25 02 или в Маслак 1453 по номеру +90 212 813 57 57. Адреса: улица Лива 15/A, Бейоглу и Ağaoğlu Maslak 1453, Сарыер. Оба филиала открыты до полуночи.",
    fa: "برای رزرو میز و سفارش واتس‌اپی با شعبه جیهانگیر با شماره +90 212 434 25 02 یا شعبه مسلک ۱۴۵۳ با شماره +90 212 813 57 57 تماس بگیرید. نشانی‌ها: خیابان لیوا شماره 15/A در بیوغلو و آغاوغلو مسلک ۱۴۵۳ در سارییر. هر دو شعبه تا نیمه‌شب بازند.",
    fr: "Pour réserver une table ou commander sur WhatsApp, appelez Cihangir au +90 212 434 25 02 ou Maslak 1453 au +90 212 813 57 57. Adresses : rue Liva n° 15/A, Beyoğlu et Ağaoğlu Maslak 1453, Sarıyer. Les deux succursales ouvrent jusqu'à minuit.",
    de: "Für Tischreservierung und WhatsApp-Bestellung rufen Sie Cihangir unter +90 212 434 25 02 oder Maslak 1453 unter +90 212 813 57 57 an. Adressen: Liva-Straße Nr. 15/A, Beyoğlu und Ağaoğlu Maslak 1453, Sarıyer. Beide Filialen bis Mitternacht geöffnet.",
    it: "Per prenotare un tavolo o ordinare su WhatsApp chiama Cihangir al +90 212 434 25 02 o Maslak 1453 al +90 212 813 57 57. Indirizzi: via Liva n. 15/A, Beyoğlu e Ağaoğlu Maslak 1453, Sarıyer. Entrambe le filiali aperte fino a mezzanotte.",
    es: "Para reservar mesa o pedir por WhatsApp llama a Cihangir al +90 212 434 25 02 o a Maslak 1453 al +90 212 813 57 57. Direcciones: calle Liva n.º 15/A, Beyoğlu y Ağaoğlu Maslak 1453, Sarıyer. Ambas sucursales abiertas hasta medianoche.",
    zh: "订桌或通过 WhatsApp 订餐，请拨打 Cihangir 分店 +90 212 434 25 02 或 Maslak 1453 分店 +90 212 813 57 57。地址：Beyoğlu 区 Liva 街 15/A 号与 Sarıyer 区 Ağaoğlu Maslak 1453。两家分店均营业至午夜。",
  };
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
      url: `${siteUrl}/${lang}/contact`,
      type: "website",
    },
  };
}

export default function LocalizedContactPage() {
  return <ContactPage />;
}

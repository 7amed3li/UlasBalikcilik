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

  const titles = {
    tr: "Ulaş Balıkçılık | Cihangir & Maslak 1453 Balık Restoranı",
    en: "Ulaş Balıkçılık | Fish & Seafood Restaurant in Cihangir & Maslak 1453",
    ar: "مطعم أولاش باليك (Ulaş Balıkçılık) | أسماك ومأكولات بحرية في جيهانغير ومسلك 1453",
    ru: "Ulaş Balıkçılık | Рыбный ресторан в Джихангире и Маслак 1453",
    fa: "رستوران ماهی و غذاهای دریایی اولاش بالیک | جیهانگیر و مسلک ۱۴۵۳",
    fr: "Ulaş Balıkçılık | Restaurant de Poisson à Cihangir & Maslak 1453",
    de: "Ulaş Balıkçılık | Fischrestaurant in Cihangir & Maslak 1453",
    it: "Ulaş Balıkçılık | Ristorante di Pesce a Cihangir & Maslak 1453",
    es: "Ulaş Balıkçılık | Restaurante de Pescado en Cihangir y Maslak 1453",
    zh: "Ulaş Balıkçılık | 伊斯坦布尔 Cihangir 与 Maslak 1453 海鲜餐厅",
  };

  const descriptions = {
    tr: "Cihangir (Beyoğlu, 4.8) ve Maslak 1453 (Sarıyer, 4.9) balık restoranı: günlük Karadeniz balığı, hamsi tava, levrek ızgara, deniz mezeleri, fırında sıcak helva. Alkolsüz aile restoranı, iki şube de 00.00'a kadar açık, WhatsApp siparişi ve rezervasyon alınır.",
    en: "Fish restaurant in Cihangir, Beyoğlu (4.8) and Maslak 1453, Sarıyer (4.9): daily Black Sea catch, pan-fried anchovies, grilled sea bass, seafood meze and warm halva. Alcohol-free family restaurant, both branches open until midnight, WhatsApp orders and table booking.",
    ar: "مطعم أسماك في جيهانغير ببي أوغلو (4.8) ومسلك 1453 في ساريير (4.9): صيد البحر الأسود اليومي، همسي مقلي، قاروص مشوي، مقبلات بحرية وحلاوة ساخنة. مطعم عائلي بدون كحول، الفرعان يفتحان حتى منتصف الليل، مع طلب واتساب وحجز طاولات.",
    ru: "Рыбный ресторан в Джихангире, Бейоглу (4.8) и Маслак 1453, Сарыер (4.9): ежедневный черноморский улов, жареная хамса, сибас на гриле, морские мезе и горячая халва. Семейный ресторан без алкоголя, оба филиала открыты до полуночи, заказ в WhatsApp и бронь столов.",
    fa: "رستوران ماهی در جیهانگیر بیوغلو (۴.۸) و مسلک ۱۴۵۳ سارییر (۴.۹): صید روزانه دریای سیاه، همسی تابه‌ای، سی‌باس کبابی، مزه‌های دریایی و حلوای داغ. رستوران خانوادگی بدون الکل، هر دو شعبه تا نیمه‌شب بازند، با سفارش واتس‌اپی و رزرو میز.",
    fr: "Restaurant de poisson à Cihangir, Beyoğlu (4,8) et Maslak 1453, Sarıyer (4,9) : pêche du jour de la mer Noire, anchois poêlés, bar grillé, mezzés de la mer et halva chaud. Restaurant familial sans alcool, ouvert jusqu'à minuit, commande WhatsApp et réservation.",
    de: "Fischrestaurant in Cihangir, Beyoğlu (4,8) und Maslak 1453, Sarıyer (4,9): täglicher Schwarzmeerfang, gebratene Sardellen, gegrillter Wolfsbarsch, Meeresfrüchte-Meze und warmes Halva. Alkoholfreies Familienrestaurant, bis Mitternacht geöffnet, WhatsApp-Bestellung und Reservierung.",
    it: "Ristorante di pesce a Cihangir, Beyoğlu (4,8) e Maslak 1453, Sarıyer (4,9): pescato del giorno del Mar Nero, alici in padella, branzino alla griglia, antipasti di mare e halva calda. Ristorante per famiglie senza alcol, aperto fino a mezzanotte, ordini WhatsApp e prenotazioni.",
    es: "Restaurante de pescado en Cihangir, Beyoğlu (4,8) y Maslak 1453, Sarıyer (4,9): captura diaria del Mar Negro, boquerones en sartén, lubina a la parrilla, mezze marinero y halva caliente. Restaurante familiar sin alcohol, abierto hasta medianoche, pedidos por WhatsApp y reservas.",
    zh: "Beyoğlu 区 Cihangir（4.8）与 Sarıyer 区 Maslak 1453（4.9）海鲜餐厅：每日黑海渔获、香煎凤尾鱼、炭烤海鲈鱼、海鲜前菜和热烤哈尔瓦。无酒精家庭餐厅，两家分店营业至午夜，可 WhatsApp 订餐和订桌。",
  };

  const currentLocale = localeMap[lang] || "tr_TR";
  const url = lang === "tr" ? baseUrl : `${baseUrl}/${lang}`;

  return {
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
      locale: currentLocale,
    },
  };
}

import { notFound } from "next/navigation";

const LOCALES = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"];

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default async function LangLayout({ children, params }) {
  const { lang } = await params;
  if (!LOCALES.includes(lang)) notFound();
  return children;
}

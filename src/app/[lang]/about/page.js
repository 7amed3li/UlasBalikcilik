import AboutPage from "@/app/about/page";
import { OG_IMAGE } from "@/data/pageMeta";
import { RESTAURANT_INFO } from "@/data/breakfastConfig";

const siteUrl = RESTAURANT_INFO.siteUrl;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const titles = {
    tr: "Hakkımızda | Ulaş Balıkçılık, Cihangir'den Maslak 1453'e Karadeniz Balığı",
    en: "About Us | Ulaş Balıkçılık, Black Sea Fish from Cihangir to Maslak 1453",
    ar: "من نحن | أولاش باليك، أسماك البحر الأسود من جيهانغير إلى مسلك 1453",
    ru: "О нас | Ulaş Balıkçılık, черноморская рыба от Джихангира до Маслак 1453",
    fa: "درباره ما | اولاش بالیک، ماهی دریای سیاه از جیهانگیر تا مسلک ۱۴۵۳",
    fr: "À propos | Ulaş Balıkçılık, poisson de la mer Noire de Cihangir à Maslak 1453",
    de: "Über uns | Ulaş Balıkçılık, Schwarzmeerfisch von Cihangir bis Maslak 1453",
    it: "Chi siamo | Ulaş Balıkçılık, pesce del Mar Nero da Cihangir a Maslak 1453",
    es: "Nosotros | Ulaş Balıkçılık, pescado del Mar Negro de Cihangir a Maslak 1453",
    zh: "关于我们 | Ulaş Balıkçılık，从 Cihangir 到 Maslak 1453 的黑海鱼",
  };
  const descriptions = {
    tr: "Cihangir'de başlayan, Maslak 1453 ile büyüyen alkolsüz aile balık restoranı. Şefimiz her gece İstanbul balık halinden günün Karadeniz balığını seçer; ızgara, tava ve deniz mezeleri aynı özenle hazırlanır.",
    en: "An alcohol-free family fish restaurant that started in Cihangir and grew to Maslak 1453. Every night our chef picks the day's Black Sea catch at the Istanbul fish market for grills, pans and seafood meze.",
    ar: "مطعم أسماك عائلي بدون كحول بدأ في جيهانغير وكبر إلى مسلك 1453. كل ليلة يختار الشيف صيد البحر الأسود الطازج من سوق السمك في إسطنبول للمشويات والمقالي والمقبلات البحرية.",
    ru: "Семейный рыбный ресторан без алкоголя, начавшийся в Джихангире и выросший до Маслак 1453. Каждую ночь наш шеф выбирает свежий черноморский улов на стамбульском рыбном рынке для гриля, сковороды и морских мезе.",
    fa: "رستوران ماهی خانوادگی بدون الکل که از جیهانگیر شروع شد و به مسلک ۱۴۵۳ رسید. هر شب سرآشپز ما صید تازه دریای سیاه را از بازار ماهی استانبول برای کباب، تابه و مزه‌های دریایی انتخاب می‌کند.",
    fr: "Un restaurant de poisson familial sans alcool, né à Cihangir et grandi jusqu'à Maslak 1453. Chaque nuit, notre chef choisit la pêche du jour de la mer Noire au marché au poisson d'Istanbul pour grillades, poêlées et mezzés de la mer.",
    de: "Ein alkoholfreies Familien-Fischrestaurant, das in Cihangir begann und bis Maslak 1453 wuchs. Jede Nacht wählt unser Koch den Schwarzmeerfang des Tages auf dem Istanbuler Fischmarkt für Grill, Pfanne und Meeresfrüchte-Meze.",
    it: "Un ristorante di pesce per famiglie senza alcol, nato a Cihangir e cresciuto fino a Maslak 1453. Ogni notte il nostro chef sceglie il pescato del giorno del Mar Nero al mercato del pesce di Istanbul per grigliate, padellate e antipasti di mare.",
    es: "Un restaurante de pescado familiar sin alcohol que nació en Cihangir y creció hasta Maslak 1453. Cada noche nuestro chef elige la captura del día del Mar Negro en el mercado de pescado de Estambul para parrilla, sartén y mezze marinero.",
    zh: "一家无酒精家庭海鲜餐厅，从 Cihangir 起步，成长到 Maslak 1453。我们的主厨每晚在伊斯坦布尔鱼市挑选当日黑海渔获，用于炭烤、香煎和海鲜前菜。",
  };
  const title = titles[lang] || titles.en;
  const description = descriptions[lang] || descriptions.en;
  return {
    title,
    description,
    alternates: {
      canonical: lang === "tr" ? `${siteUrl}/about` : `${siteUrl}/${lang}/about`,
      languages: {
        "x-default": `${siteUrl}/about`,
        tr: `${siteUrl}/about`,
        en: `${siteUrl}/en/about`,
        ar: `${siteUrl}/ar/about`,
        ru: `${siteUrl}/ru/about`,
        fa: `${siteUrl}/fa/about`,
        fr: `${siteUrl}/fr/about`,
        de: `${siteUrl}/de/about`,
        it: `${siteUrl}/it/about`,
        es: `${siteUrl}/es/about`,
        zh: `${siteUrl}/zh/about`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/${lang}/about`,
      siteName: "Ulaş Balıkçılık",
      type: "website",
      images: [OG_IMAGE],
    },
  };
}

export default function LocalizedAboutPage() {
  return <AboutPage />;
}

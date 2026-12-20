import MenuPage from "@/app/menu/page";
import { RESTAURANT_INFO } from "@/data/breakfastConfig";

const siteUrl = RESTAURANT_INFO.siteUrl;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const titles = {
    tr: "Menü | Ulaş Balıkçılık | Cihangir & Maslak 1453",
    en: "Menu | Ulaş Balıkçılık | Fish & Seafood Restaurant",
    ar: "قائمة الطعام (المنيو) | مطعم أولاش باليك للأسماك والمأكولات البحرية",
    fa: "منوی غذا | رستوران ماهی و غذاهای دریایی اولاش بالیک",
    ru: "Меню | Рыбный ресторан Ulaş Balıkçılık",
    fr: "Menu | Restaurant de Poisson Ulaş Balıkçılık",
    de: "Speisekarte | Fischrestaurant Ulaş Balıkçılık",
    it: "Menu | Ristorante di Pesce Ulaş Balıkçılık",
    es: "Menú | Restaurante de Pescado Ulaş Balıkçılık",
    zh: "菜单 | Ulaş Balıkçılık 海鲜与鲜鱼餐厅",
  };
  const descriptions = {
    tr: "136 kalemlik balık menüsü: hamsi tava, levrek ızgara, çipura ızgara, kalamar tava, midye dolma, balık çorbası, ekmek arası balık, deniz mezeleri ve fırında sıcak helva. Cihangir ve Maslak 1453 şubelerinde aynı menü.",
    en: "A 136-item fish menu: pan-fried anchovies, grilled sea bass and sea bream, fried calamari, stuffed mussels, fish soup, fish sandwiches, seafood meze and warm baked halva, served in Cihangir and Maslak 1453.",
    ar: "منيو أسماك من 136 صنفاً: همسي مقلي، قاروص ودنيس مشويان، كالاماري مقلي، محار محشي، شوربة سمك، سندويشات سمك، مقبلات بحرية وحلاوة ساخنة بالفرن، في فرعي جيهانغير ومسلك 1453.",
    fa: "منوی ماهی ۱۳۶ قلمی: همسی تابه‌ای، سی‌باس و چوپورای کبابی، کالاماری سوخاری، صدف شکم‌پر، سوپ ماهی، ساندویچ ماهی، مزه‌های دریایی و حلوای داغ، در شعبه‌های جیهانگیر و مسلک ۱۴۵۳.",
    ru: "Рыбное меню из 136 позиций: жареная хамса, сибас и дорада на гриле, жареные кальмары, фаршированные мидии, рыбный суп, рыбные сэндвичи, морские мезе и горячая халва в Джихангире и Маслак 1453.",
    fr: "Un menu de poisson de 136 articles : anchois poêlés, bar et daurade grillés, calamars frits, moules farcies, soupe de poisson, sandwichs au poisson, mezzés de la mer et halva chaud, à Cihangir et Maslak 1453.",
    de: "Eine Fischkarte mit 136 Positionen: gebratene Sardellen, gegrillter Wolfsbarsch und Goldbrasse, frittierte Calamari, gefüllte Muscheln, Fischsuppe, Fischsandwiches, Meeresfrüchte-Meze und warmes Halva in Cihangir und Maslak 1453.",
    it: "Un menu di pesce di 136 voci: alici in padella, branzino e orata alla griglia, calamari fritti, cozze ripiene, zuppa di pesce, panini al pesce, antipasti di mare e halva calda, a Cihangir e Maslak 1453.",
    es: "Un menú de pescado de 136 artículos: boquerones en sartén, lubina y dorada a la parrilla, calamares fritos, mejillones rellenos, sopa de pescado, bocadillos de pescado, mezze marinero y halva caliente en Cihangir y Maslak 1453.",
    zh: "136 道菜的海鲜菜单：香煎凤尾鱼、炭烤海鲈鱼和海鲷、炸鱿鱼、酿贻贝、鱼汤、鱼肉三明治、海鲜前菜和热烤哈尔瓦，Cihangir 与 Maslak 1453 两家分店供应。",
  };

  const currentTitle = titles[lang] || titles.en;
  const currentDesc = descriptions[lang] || descriptions.en;

  return {
    title: currentTitle,
    description: currentDesc,
    alternates: {
      canonical: lang === "tr" ? `${siteUrl}/menu` : `${siteUrl}/${lang}/menu`,
      languages: {
        "x-default": `${siteUrl}/menu`,
        en: `${siteUrl}/en/menu`,
        ar: `${siteUrl}/ar/menu`,
        tr: `${siteUrl}/menu`,
        ru: `${siteUrl}/ru/menu`,
        fa: `${siteUrl}/fa/menu`,
        fr: `${siteUrl}/fr/menu`,
        de: `${siteUrl}/de/menu`,
        it: `${siteUrl}/it/menu`,
        es: `${siteUrl}/es/menu`,
        zh: `${siteUrl}/zh/menu`,
      },
    },
    openGraph: {
      title: currentTitle,
      description: currentDesc,
      url: `${siteUrl}/${lang}/menu`,
      type: "website",
    },
  };
}

export default async function LocalizedMenuPage({ params }) {
  const { lang } = await params;
  return (
    <div data-locale={lang} className="localized-menu-wrapper">
      <MenuPage />
    </div>
  );
}

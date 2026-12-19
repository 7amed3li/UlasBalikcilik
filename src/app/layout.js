import { AppProvider } from "@/context/AppContext";
import SiteChrome from "@/components/SiteChrome";
import DeferredAnalytics from "@/components/DeferredAnalytics";
import { Analytics } from "@vercel/analytics/next";
import { headers } from "next/headers";
import { translations, menuTranslations } from "@/i18n/translations";
import {
  Alexandria,
  Caveat,
  Cormorant_Garamond,
  Outfit,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { ULAS_CONFIG } from "@/data/ulasConfig";
import "./globals.css";

// Font diet: only the two text families preload. Alexandria (Arabic and
// Persian pages) and Caveat (dish detail accent) download on demand
// instead of on every Turkish page; unused weights are dropped.
const outfit = Outfit({ subsets: ["latin", "latin-ext"], variable: "--font-outfit", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-jakarta", display: "swap" });
const alexandria = Alexandria({ subsets: ["arabic", "latin", "latin-ext"], variable: "--font-alexandria", display: "swap", preload: false });
const caveat = Caveat({ subsets: ["latin", "latin-ext"], weight: ["700"], variable: "--font-caveat", display: "swap", preload: false });
const cormorant = Cormorant_Garamond({ subsets: ["latin", "latin-ext"], weight: ["500"], variable: "--font-cormorant", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.ulasbalikcilik.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Ulaş Balıkçılık | Cihangir & Maslak 1453 Balık Restoranı",
  description:
    "Ulaş Balıkçılık, Cihangir (Beyoğlu) ve Maslak 1453 (Sarıyer) şubelerinde günlük taze Karadeniz balıkları, ızgaralar, tavalar, deniz mezeleri ve sıcak helva sunar. Menü ve fiyatlar sitede yayınlanır.",
  keywords: [
    "Ulaş Balıkçılık",
    "Ulaş Balık",
    "Ulaş Balık Cihangir",
    "Ulaş Balık Maslak 1453",
    "Cihangir balık restoranı",
    "Beyoğlu balıkçı",
    "Maslak 1453 balık restoranı",
    "taze balık İstanbul",
    "hamsi tava Cihangir",
    "balık ızgara Beyoğlu",
    "deniz ürünleri İstanbul",
    "seafood restaurant Cihangir",
    "fish restaurant Istanbul",
    "مطعم سمك إسطنبول",
    "أولاش باليك جيهانغير",
    "مطعم مأكولات بحرية مسلك 1453",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "x-default": "/",
      tr: "/",
      en: "/en",
      ar: "/ar",
      ru: "/ru",
      fa: "/fa",
      fr: "/fr",
      de: "/de",
      it: "/it",
      es: "/es",
      zh: "/zh",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48 64x64", type: "image/x-icon" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  authors: [{ name: "Ulaş Balıkçılık" }],
  creator: "Hamed Mohamed",
  openGraph: {
    title: "Ulaş Balıkçılık | Cihangir & Maslak 1453 Balık Restoranı",
    description:
      "Cihangir ve Maslak 1453 şubelerimizde günlük taze balık, ızgara, tava, deniz mezeleri ve sıcak helva.",
    url: siteUrl,
    siteName: "Ulaş Balıkçılık",
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/ulas-logo.webp",
        width: 1024,
        height: 675,
        alt: "Ulaş Balıkçılık, Fish Restaurant Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ulaş Balıkçılık | Cihangir & Maslak 1453",
    description:
      "Günlük taze Karadeniz balıkları, ızgaralar, tavalar ve mezeler. Dijital menümüzü inceleyin.",
    images: ["/ulas-logo.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "theme-color": "#0C96DF",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
  },
};

const globalSchemaGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Restaurant",
      "@id": `${siteUrl}/#restaurant-cihangir`,
      name: "Ulaş Balıkçılık, Cihangir",
      alternateName: ["Ulaş Balık", "Ulaş Balık Cihangir", "Ulas Balikcilik"],
      description:
        "Fish and seafood restaurant in Cihangir, Beyoğlu serving daily fresh Black Sea fish, grilled and pan-fried seafood, and traditional mezze.",
      url: siteUrl,
      ...(ULAS_CONFIG.branches.cihangir.phoneHref
        ? { telephone: ULAS_CONFIG.branches.cihangir.confirmedPhone }
        : {}),
      logo: {
        "@type": "ImageObject",
        "@id": `${siteUrl}/#logo`,
        url: `${siteUrl}/ulas-logo.webp`,
        contentUrl: `${siteUrl}/ulas-logo.webp`,
        caption: "Ulaş Balıkçılık, Fish Restaurant Logo",
        width: 1024,
        height: 675,
      },
      image: [`${siteUrl}/ulas-logo.webp`],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Kuloğlu, Liva Sk. No: 15/A",
        addressLocality: "Cihangir, Beyoğlu",
        addressRegion: "İstanbul",
        postalCode: "34433",
        addressCountry: "TR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 41.0329702,
        longitude: 28.9823786,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "11:00",
          closes: "00:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Sunday"],
          opens: "13:00",
          closes: "00:00",
        },
      ],
      servesCuisine: ["Seafood", "Fish", "Turkish", "Black Sea", "Mediterranean"],
      priceRange: "₺₺",
      menu: `${siteUrl}/menu`,
      currenciesAccepted: "TRY",
      paymentAccepted: "Cash, Credit Card",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.8",
        reviewCount: "604",
        bestRating: "5",
        worstRating: "1",
      },
      hasMenu: {
        "@type": "Menu",
        name: "Ulaş Balıkçılık Menü",
        url: `${siteUrl}/menu`,
        hasMenuSection: [
          { "@type": "MenuSection", name: "Izgaralar" },
          { "@type": "MenuSection", name: "Tavalar" },
          { "@type": "MenuSection", name: "Mezeler" },
          { "@type": "MenuSection", name: "Salatalar" },
          { "@type": "MenuSection", name: "Çorbalar" },
          { "@type": "MenuSection", name: "Ekmek Arası" },
          { "@type": "MenuSection", name: "Tatlılar" },
          { "@type": "MenuSection", name: "İçecekler" },
          { "@type": "MenuSection", name: "Kahvaltı" },
        ],
      },
      acceptsReservations: "True",
      amenityFeature: [
        { "@type": "LocationFeatureSpecification", name: "Alcohol-Free Family Restaurant", value: true },
        { "@type": "LocationFeatureSpecification", name: "Daily Fresh Black Sea Fish", value: true },
        { "@type": "LocationFeatureSpecification", name: "Transparent Published Menu Prices", value: true },
      ],
      department: [
        {
          "@type": "Restaurant",
          "@id": `${siteUrl}/#restaurant-maslak`,
          name: "Ulaş Balıkçılık, Maslak 1453",
          telephone: "+902128135757",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Ağaoğlu Maslak 1453, Maslak Mahallesi",
            addressLocality: "Sarıyer",
            addressRegion: "İstanbul",
            addressCountry: "TR",
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            reviewCount: "363",
            bestRating: "5",
            worstRating: "1",
          },
          servesCuisine: ["Seafood", "Fish", "Turkish", "Black Sea"],
          priceRange: "₺₺",
          acceptsReservations: "True",
        },
      ],
      sameAs: [
        "https://www.instagram.com/ulasbalik_restaurant/",
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Ulaş Balıkçılık alkolsüz bir aile restoranı mı?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Evet, Ulaş Balıkçılık hem Cihangir hem de Maslak 1453 şubelerinde %100 alkolsüz, aile dostu bir balık ve deniz ürünleri restoranıdır.",
          },
        },
        {
          "@type": "Question",
          name: "Ulaş Balıkçılık şubeleri nerede ve telefon numaraları nedir?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Cihangir şubesi Kuloğlu, Liva Sk. No: 15/A Beyoğlu/İstanbul adresindedir (+90 212 434 25 02). Maslak 1453 şubesi Ağaoğlu Maslak 1453 Sarıyer/İstanbul adresindedir (+90 212 813 57 57).",
          },
        },
        {
          "@type": "Question",
          name: "Balıklar günlük taze mi geliyor ve fiyatlar şeffaf mı?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Evet, şefimiz her gece 01.00'de İstanbul balık halinden günlük taze Karadeniz balıklarını bizzat seçer. Tüm menü fiyatları web sitemizde şeffaf olarak yayınlanmaktadır.",
          },
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Ulaş Balıkçılık",
      publisher: {
        "@id": `${siteUrl}/#restaurant-cihangir`,
      },
    },
  ],
};

const SCHEMA_LOCALE_TEXT = {
  en: { description: "Fish and seafood restaurant in Cihangir, Beyoğlu serving daily fresh Black Sea fish, grilled and pan-fried seafood, and traditional mezze.", faq: [
    ["Is Ulaş Balıkçılık an alcohol-free family restaurant?", "Yes. Both the Cihangir and Maslak 1453 branches are fully alcohol-free, family-friendly fish and seafood restaurants."],
    ["Where are the branches and what are the phone numbers?", "Cihangir: Kuloğlu, Liva Sk. No: 15/A, Beyoğlu, Istanbul (+90 212 434 25 02). Maslak 1453: Ağaoğlu Maslak 1453, Sarıyer, Istanbul (+90 212 813 57 57)."],
    ["Is the fish fresh daily and are prices transparent?", "Yes. Our chef personally selects fresh Black Sea fish at the Istanbul fish market every night at 01:00. All menu prices are published transparently on this website."]] },
  ar: { description: "مطعم سمك ومأكولات بحرية في جيهانغير، بيوغلو، يقدم سمك البحر الأسود الطازج يوميا ومشويات ومقليات بحرية ومقبلات تقليدية.", faq: [
    ["هل أولاش بالكجيليك مطعم عائلي بدون كحول؟", "نعم. فرعا جيهانغير ومسلك 1453 بدون كحول تماما ومناسبان للعائلات، ويقدمان السمك والمأكولات البحرية."],
    ["أين الفروع وما أرقام الهاتف؟", "جيهانغير: Kuloğlu, Liva Sk. No: 15/A, Beyoğlu, Istanbul (+90 212 434 25 02). مسلك 1453: Ağaoğlu Maslak 1453, Sarıyer, Istanbul (+90 212 813 57 57)."],
    ["هل السمك طازج يوميا والأسعار واضحة؟", "نعم. يختار الشيف بنفسه سمك البحر الأسود الطازج من سوق سمك إسطنبول كل ليلة الساعة 01:00، وكل أسعار المنيو منشورة بوضوح على هذا الموقع."]] },
  ru: { description: "Рыбный ресторан в Джихангире, Бейоглу: свежая черноморская рыба каждый день, рыба на гриле и на сковороде, традиционные мезе.", faq: [
    ["Ulaş Balıkçılık это семейный ресторан без алкоголя?", "Да. Оба филиала, Джихангир и Маслак 1453, полностью безалкогольные и подходят для семей."],
    ["Где находятся филиалы и какие телефоны?", "Джихангир: Kuloğlu, Liva Sk. No: 15/A, Beyoğlu, Istanbul (+90 212 434 25 02). Маслак 1453: Ağaoğlu Maslak 1453, Sarıyer, Istanbul (+90 212 813 57 57)."],
    ["Рыба свежая каждый день, а цены прозрачные?", "Да. Шеф лично выбирает свежую черноморскую рыбу на рыбном рынке Стамбула каждую ночь в 01:00. Все цены меню открыто опубликованы на этом сайте."]] },
  de: { description: "Fischrestaurant in Cihangir, Beyoğlu, mit täglich frischem Schwarzmeerfisch, gegrillten und gebratenen Meeresfrüchten und traditionellen Meze.", faq: [
    ["Ist Ulaş Balıkçılık ein alkoholfreies Familienrestaurant?", "Ja. Die Filialen Cihangir und Maslak 1453 sind vollständig alkoholfrei und familienfreundlich."],
    ["Wo sind die Filialen und wie lauten die Telefonnummern?", "Cihangir: Kuloğlu, Liva Sk. No: 15/A, Beyoğlu, Istanbul (+90 212 434 25 02). Maslak 1453: Ağaoğlu Maslak 1453, Sarıyer, Istanbul (+90 212 813 57 57)."],
    ["Ist der Fisch täglich frisch und sind die Preise transparent?", "Ja. Unser Koch wählt jede Nacht um 01:00 Uhr persönlich frischen Schwarzmeerfisch auf dem Istanbuler Fischmarkt aus. Alle Menüpreise stehen transparent auf dieser Website."]] },
  fr: { description: "Restaurant de poissons et fruits de mer à Cihangir, Beyoğlu : poisson frais de la mer Noire chaque jour, grillades, fritures et mezze traditionnels.", faq: [
    ["Ulaş Balıkçılık est-il un restaurant familial sans alcool ?", "Oui. Les adresses de Cihangir et de Maslak 1453 sont entièrement sans alcool et adaptées aux familles."],
    ["Où sont les adresses et quels sont les numéros de téléphone ?", "Cihangir : Kuloğlu, Liva Sk. No: 15/A, Beyoğlu, Istanbul (+90 212 434 25 02). Maslak 1453 : Ağaoğlu Maslak 1453, Sarıyer, Istanbul (+90 212 813 57 57)."],
    ["Le poisson est-il frais chaque jour et les prix sont-ils transparents ?", "Oui. Notre chef choisit personnellement le poisson frais de la mer Noire au marché aux poissons d'Istanbul chaque nuit à 01:00. Tous les prix du menu sont publiés en toute transparence sur ce site."]] },
  it: { description: "Ristorante di pesce a Cihangir, Beyoğlu, con pesce fresco del Mar Nero ogni giorno, grigliate, fritti di mare e meze tradizionali.", faq: [
    ["Ulaş Balıkçılık è un ristorante per famiglie senza alcol?", "Sì. Le sedi di Cihangir e Maslak 1453 sono completamente senza alcol e adatte alle famiglie."],
    ["Dove sono le sedi e quali sono i numeri di telefono?", "Cihangir: Kuloğlu, Liva Sk. No: 15/A, Beyoğlu, Istanbul (+90 212 434 25 02). Maslak 1453: Ağaoğlu Maslak 1453, Sarıyer, Istanbul (+90 212 813 57 57)."],
    ["Il pesce è fresco ogni giorno e i prezzi sono trasparenti?", "Sì. Il nostro chef sceglie personalmente il pesce fresco del Mar Nero al mercato del pesce di Istanbul ogni notte all'01:00. Tutti i prezzi del menu sono pubblicati in modo trasparente su questo sito."]] },
  es: { description: "Restaurante de pescado y marisco en Cihangir, Beyoğlu, con pescado fresco del mar Negro cada día, parrilla, frituras y meze tradicionales.", faq: [
    ["¿Ulaş Balıkçılık es un restaurante familiar sin alcohol?", "Sí. Los locales de Cihangir y Maslak 1453 son totalmente sin alcohol y aptos para familias."],
    ["¿Dónde están los locales y cuáles son los teléfonos?", "Cihangir: Kuloğlu, Liva Sk. No: 15/A, Beyoğlu, Istanbul (+90 212 434 25 02). Maslak 1453: Ağaoğlu Maslak 1453, Sarıyer, Istanbul (+90 212 813 57 57)."],
    ["¿El pescado es fresco cada día y los precios son transparentes?", "Sí. Nuestro chef elige personalmente el pescado fresco del mar Negro en el mercado de pescado de Estambul cada noche a la 01:00. Todos los precios del menú están publicados con transparencia en esta web."]] },
  fa: { description: "رستوران ماهی و غذاهای دریایی در جهانگیر، بی‌اوغلو، با ماهی تازه دریای سیاه هر روز، گریل و سرخ‌کردنی دریایی و مزه‌های سنتی.", faq: [
    ["آیا اولاش بالکچیلیک رستوران خانوادگی بدون الکل است؟", "بله. هر دو شعبه جهانگیر و ماسلاک 1453 کاملا بدون الکل و مناسب خانواده‌اند."],
    ["شعبه‌ها کجا هستند و شماره تلفن‌ها چیست؟", "جهانگیر: Kuloğlu, Liva Sk. No: 15/A, Beyoğlu, Istanbul (+90 212 434 25 02). ماسلاک 1453: Ağaoğlu Maslak 1453, Sarıyer, Istanbul (+90 212 813 57 57)."],
    ["آیا ماهی هر روز تازه است و قیمت‌ها شفاف‌اند؟", "بله. سرآشپز ما هر شب ساعت 01:00 شخصا ماهی تازه دریای سیاه را از بازار ماهی استانبول انتخاب می‌کند و همه قیمت‌های منو شفاف در این سایت منتشر شده‌اند."]] },
  zh: { description: "位于 Beyoğlu Cihangir 的鱼类海鲜餐厅，每日供应新鲜黑海鱼、烤鱼、煎海鲜和传统小菜。", faq: [
    ["Ulaş Balıkçılık 是不供应酒精的家庭餐厅吗？", "是的。Cihangir 和 Maslak 1453 两家分店均完全不供应酒精，适合家庭用餐。"],
    ["分店在哪里，电话是多少？", "Cihangir: Kuloğlu, Liva Sk. No: 15/A, Beyoğlu, Istanbul (+90 212 434 25 02)。Maslak 1453: Ağaoğlu Maslak 1453, Sarıyer, Istanbul (+90 212 813 57 57)。"],
    ["鱼是每天新鲜的吗，价格透明吗？", "是的。主厨每晚 01:00 亲自在伊斯坦布尔鱼市挑选新鲜黑海鱼，所有菜单价格都在本网站公开。"]] },
};

function schemaGraphForLocale(locale) {
  const text = SCHEMA_LOCALE_TEXT[locale];
  if (!text) return globalSchemaGraph;
  const graph = JSON.parse(JSON.stringify(globalSchemaGraph));
  graph["@graph"][0].description = text.description;
  graph["@graph"][1].mainEntity = text.faq.map(([name, answer]) => ({
    "@type": "Question",
    name,
    acceptedAnswer: { "@type": "Answer", text: answer },
  }));
  return graph;
}

export default async function RootLayout({ children }) {
  const headersList = await headers();
  const locale = headersList.get("x-locale") || "tr";
  const pathname = headersList.get("x-pathname") || "/";
  const isHome = /^\/([a-z]{2})?\/?$/.test(pathname);
  const dir = locale === "ar" || locale === "fa" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      suppressHydrationWarning
      className={`h-full antialiased ${outfit.variable} ${jakarta.variable} ${alexandria.variable} ${caveat.variable} ${cormorant.variable}`}
      data-scroll-behavior="smooth"
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemaGraphForLocale(locale)),
          }}
        />
      </head>
      <body
        className="min-h-full flex flex-col bg-[#F4F9FB] text-[#2E3B44] font-[var(--font-jakarta)]"
        suppressHydrationWarning
      >
        <DeferredAnalytics gtmId="GTM-5F97RSDR" gaId={process.env.NEXT_PUBLIC_GA4_ID} />
        <Analytics />
        <AppProvider
          initialLang={locale}
          initialDicts={{ ui: translations[locale] || translations.tr, menu: menuTranslations[locale] || menuTranslations.tr }}
        >
          <SiteChrome lang={locale} t={translations[locale] || translations.tr} isHome={isHome}>{children}</SiteChrome>
        </AppProvider>
      </body>
    </html>
  );
}

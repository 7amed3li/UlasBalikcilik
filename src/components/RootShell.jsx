import { AppProvider } from "@/context/AppContext";
import SiteChrome from "@/components/SiteChrome";
import DeferredAnalytics from "@/components/DeferredAnalytics";
import { Analytics } from "@vercel/analytics/next";
import { translations, menuTranslations } from "@/i18n/translations";
import {
  Alexandria,
  Caveat,
  Cormorant_Garamond,
  Outfit,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { ULAS_CONFIG } from "@/data/ulasConfig";
import { HOME_TITLES, HOME_DESCRIPTIONS } from "@/data/homeMeta";
import { OG_IMAGE } from "@/data/pageMeta";
import { MASLAK_BRANCH_PHOTO } from "@/data/branchPhotos";
import { getLivePricesMap } from "@/lib/services/priceService";
import "@/app/globals.css";

// Font diet: only the two text families preload. Alexandria (Arabic and
// Persian pages) and Caveat (dish detail accent) download on demand
// instead of on every Turkish page; unused weights are dropped.
const outfit = Outfit({ subsets: ["latin", "latin-ext"], variable: "--font-outfit", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-jakarta", display: "swap" });
const alexandria = Alexandria({ subsets: ["arabic", "latin", "latin-ext"], variable: "--font-alexandria", display: "swap", preload: false });
const caveat = Caveat({ subsets: ["latin", "latin-ext"], weight: ["700"], variable: "--font-caveat", display: "swap", preload: false });
const cormorant = Cormorant_Garamond({ subsets: ["latin", "latin-ext"], weight: ["500"], variable: "--font-cormorant", display: "swap" });

const siteUrl = "https://www.ulasbalikcilik.com";

export const rootMetadata = {
  metadataBase: new URL(siteUrl),
  title: HOME_TITLES.tr,
  description: HOME_DESCRIPTIONS.tr,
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
    title: HOME_TITLES.tr,
    description: HOME_DESCRIPTIONS.tr,
    url: siteUrl,
    siteName: "Ulaş Balıkçılık",
    locale: "tr_TR",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLES.tr,
    description: HOME_DESCRIPTIONS.tr,
    images: [OG_IMAGE.url],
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
        "Cihangir, Beyoğlu'nda günlük taze Karadeniz balığı, ızgara ve tava deniz ürünleri ile geleneksel mezeler sunan balık restoranı.",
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
        addressLocality: "Beyoğlu",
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
      acceptsReservations: true,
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
          url: `${siteUrl}/branches`,
          telephone: "+902128135757",
          image: [`${siteUrl}${MASLAK_BRANCH_PHOTO}`],
          menu: `${siteUrl}/menu`,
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
                "Sunday",
              ],
              opens: "09:00",
              closes: "00:00",
            },
          ],
          address: {
            "@type": "PostalAddress",
            streetAddress: "Yeni Ağaoğlu Maslak 1453, Maslak Mahallesi",
            addressLocality: "Sarıyer",
            addressRegion: "İstanbul",
            addressCountry: "TR",
          },
          servesCuisine: ["Seafood", "Fish", "Turkish", "Black Sea"],
          priceRange: "₺₺",
          acceptsReservations: true,
        },
      ],
      sameAs: [
        "https://www.instagram.com/ulasbalik_restaurant/",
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
  en: { description: "Fish and seafood restaurant in Cihangir, Beyoğlu serving daily fresh Black Sea fish, grilled and pan-fried seafood, and traditional mezze." },
  ar: { description: "مطعم سمك ومأكولات بحرية في جيهانغير، بيوغلو، يقدم سمك البحر الأسود الطازج يوميا ومشويات ومقليات بحرية ومقبلات تقليدية." },
  ru: { description: "Рыбный ресторан в Джихангире, Бейоглу: свежая черноморская рыба каждый день, рыба на гриле и на сковороде, традиционные мезе." },
  de: { description: "Fischrestaurant in Cihangir, Beyoğlu, mit täglich frischem Schwarzmeerfisch, gegrillten und gebratenen Meeresfrüchten und traditionellen Meze." },
  fr: { description: "Restaurant de poissons et fruits de mer à Cihangir, Beyoğlu : poisson frais de la mer Noire chaque jour, grillades, fritures et mezze traditionnels." },
  it: { description: "Ristorante di pesce a Cihangir, Beyoğlu, con pesce fresco del Mar Nero ogni giorno, grigliate, fritti di mare e meze tradizionali." },
  es: { description: "Restaurante de pescado y marisco en Cihangir, Beyoğlu, con pescado fresco del mar Negro cada día, parrilla, frituras y meze tradicionales." },
  fa: { description: "رستوران ماهی و غذاهای دریایی در جهانگیر، بی‌اوغلو، با ماهی تازه دریای سیاه هر روز، گریل و سرخ‌کردنی دریایی و مزه‌های سنتی." },
  zh: { description: "位于 Beyoğlu Cihangir 的鱼类海鲜餐厅，每日供应新鲜黑海鱼、烤鱼、煎海鲜和传统小菜。" },
};

function schemaGraphForLocale(locale) {
  const text = SCHEMA_LOCALE_TEXT[locale];
  if (!text) return globalSchemaGraph;
  const graph = JSON.parse(JSON.stringify(globalSchemaGraph));
  graph["@graph"][0].description = text.description;
  return graph;
}

// Shared root shell for the three root layouts: (tr) for the unprefixed
// Turkish site, [lang] for the ten prefixed locales, and admin. The
// locale comes from the route segment, never from request headers:
// reading them in the root layout opted every page into dynamic
// rendering (Cache-Control private, no-store on the whole site), so
// nothing was ever served from the CDN. With the locale in the route,
// pages prerender and revalidate on the segment schedule instead.
export default async function RootShell({ children, locale = "tr", isAdmin = false }) {
  const dir = locale === "ar" || locale === "fa" ? "rtl" : "ltr";

  // Server-send the database prices with the first HTML so menu cards
  // show real prices immediately in every language. Same single source
  // as /api/prices; the browser still refreshes after load. An admin
  // price edit invalidates the menu-prices tag immediately, so the
  // long cache window never delays a real price change.
  // On a database error, fall back to the previous browser-only fetch
  // instead of failing the whole page. No price is ever hard-coded.
  // Admin pages never seed public prices and never load marketing
  // analytics: they are authenticated, dynamic, and must not spend
  // quota or send admin traffic to GTM/GA4/Vercel Analytics.
  let initialPrices = {};
  if (!isAdmin) {
    try {
      initialPrices = await getLivePricesMap();
    } catch (_) {
      initialPrices = {};
    }
  }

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
        {!isAdmin && (
          <>
            <DeferredAnalytics gtmId="GTM-5F97RSDR" gaId={process.env.NEXT_PUBLIC_GA4_ID} />
            <Analytics />
          </>
        )}
        <AppProvider
          isAdmin={isAdmin}
          initialPrices={initialPrices}
          initialLang={locale}
          initialDicts={{ ui: translations[locale] || translations.tr, menu: menuTranslations[locale] || menuTranslations.tr }}
        >
          <SiteChrome lang={locale} t={translations[locale] || translations.tr}>{children}</SiteChrome>
        </AppProvider>
      </body>
    </html>
  );
}

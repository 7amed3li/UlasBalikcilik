import OrderMenu from "@/components/OrderMenu";

export const metadata = {
  title: "Online Sipariş | Ulaş Balıkçılık — Cihangir & Maslak 1453",
  description:
    "Ulaş Balıkçılık online sipariş: şubenizi seçin (Cihangir veya Maslak 1453), ızgara ve tava balıklar, mezeler, salatalar ve kahvaltıyı sepetinize ekleyin, siparişinizi WhatsApp ile gönderin.",
  openGraph: {
    title: "Online Sipariş | Ulaş Balıkçılık — Cihangir & Maslak 1453",
    description:
      "Şubenizi seçin, yemeklerinizi ekleyin, siparişinizi WhatsApp üzerinden gönderin.",
    url: "https://www.ulasbalikcilik.com/siparis",
    siteName: "Ulaş Balıkçılık",
    images: [
      {
        url: "/ulas-logo.webp",
        width: 1024,
        height: 675,
        alt: "Ulaş Balıkçılık Online Sipariş",
      },
    ],
  },
  alternates: {
    canonical: "https://www.ulasbalikcilik.com/siparis",
    languages: {
      "x-default": "https://www.ulasbalikcilik.com/siparis",
      tr: "https://www.ulasbalikcilik.com/siparis",
      en: "https://www.ulasbalikcilik.com/en/siparis",
      ar: "https://www.ulasbalikcilik.com/ar/siparis",
      ru: "https://www.ulasbalikcilik.com/ru/siparis",
      fa: "https://www.ulasbalikcilik.com/fa/siparis",
      fr: "https://www.ulasbalikcilik.com/fr/siparis",
      de: "https://www.ulasbalikcilik.com/de/siparis",
      it: "https://www.ulasbalikcilik.com/it/siparis",
      es: "https://www.ulasbalikcilik.com/es/siparis",
      zh: "https://www.ulasbalikcilik.com/zh/siparis",
    },
  },
};

export default function SiparisPage() {
  return (
    <>
      {/* Server-rendered heading: the order menu mounts on the client. */}
      <h1 className="sr-only">Online Sipariş</h1>
      <p className="sr-only">Şubenizi seçin, yemeklerinizi ekleyin ve siparişinizi WhatsApp üzerinden gönderin.</p>
      <OrderMenu />
    </>
  );
}

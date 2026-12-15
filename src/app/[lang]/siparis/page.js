import OrderMenu from "@/components/OrderMenu";
import { RESTAURANT_INFO } from "@/data/breakfastConfig";

const siteUrl = RESTAURANT_INFO.siteUrl;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const titles = {
    tr: "Online Sipariş | Ulaş Balıkçılık | Cihangir & Maslak 1453",
    en: "Online Order | Ulaş Balıkçılık | Cihangir & Maslak 1453",
    ar: "الطلب أونلاين | مطعم أولاش باليك للأسماك والمأكولات البحرية",
    fa: "سفارش آنلاین | رستوران ماهی و غذاهای دریایی اولاش بالیک",
    ru: "Онлайн-заказ | Рыбный ресторан Ulaş Balıkçılık",
    fr: "Commande en ligne | Restaurant de Poisson Ulaş Balıkçılık",
    de: "Online-Bestellung | Fischrestaurant Ulaş Balıkçılık",
    it: "Ordine Online | Ristorante di Pesce Ulaş Balıkçılık",
    es: "Pedido en Línea | Restaurante de Pescado Ulaş Balıkçılık",
    zh: "在线订餐 | Ulaş Balıkçılık 海鲜与鲜鱼餐厅",
  };
  const descriptions = {
    tr: "Ulaş Balıkçılık online sipariş: şubenizi seçin (Cihangir veya Maslak 1453), yemeklerinizi ekleyin, siparişinizi WhatsApp ile gönderin.",
    en: "Order online from Ulaş Balıkçılık: choose your branch (Cihangir or Maslak 1453), add your dishes, and send your order via WhatsApp.",
    ar: "اطلب أونلاين من مطعم أولاش باليك: اختر الفرع (جيهانغير أو مسلك 1453)، أضف أطباقك، وأرسل طلبك عبر واتساب.",
    fa: "سفارش آنلاین از رستوران اولاش بالیک: شعبه را انتخاب کنید (جیهانگیر یا مسلک ۱۴۵۳)، غذاها را اضافه کنید و سفارش را از طریق واتس‌اپ بفرستید.",
    ru: "Онлайн-заказ в Ulaş Balıkçılık: выберите филиал (Джихангир или Маслак 1453), добавьте блюда и отправьте заказ через WhatsApp.",
    fr: "Commandez en ligne chez Ulaş Balıkçılık : choisissez votre succursale (Cihangir ou Maslak 1453), ajoutez vos plats et envoyez votre commande via WhatsApp.",
    de: "Online bestellen bei Ulaş Balıkçılık: Filiale wählen (Cihangir oder Maslak 1453), Gerichte hinzufügen und Bestellung per WhatsApp senden.",
    it: "Ordina online da Ulaş Balıkçılık: scegli la filiale (Cihangir o Maslak 1453), aggiungi i tuoi piatti e invia l'ordine tramite WhatsApp.",
    es: "Pide en línea en Ulaş Balıkçılık: elige tu sucursal (Cihangir o Maslak 1453), añade tus platos y envía tu pedido por WhatsApp.",
    zh: "在 Ulaş Balıkçılık 在线订餐：选择分店（Cihangir 或 Maslak 1453），添加菜品，并通过 WhatsApp 发送订单。",
  };

  const currentTitle = titles[lang] || titles.en;
  const currentDesc = descriptions[lang] || descriptions.en;

  return {
    title: currentTitle,
    description: currentDesc,
    alternates: {
      canonical: `${siteUrl}/${lang}/siparis`,
      languages: {
        "x-default": `${siteUrl}/siparis`,
        en: `${siteUrl}/en/siparis`,
        ar: `${siteUrl}/ar/siparis`,
        tr: `${siteUrl}/tr/siparis`,
        ru: `${siteUrl}/ru/siparis`,
        fa: `${siteUrl}/fa/siparis`,
        fr: `${siteUrl}/fr/siparis`,
        de: `${siteUrl}/de/siparis`,
        it: `${siteUrl}/it/siparis`,
        es: `${siteUrl}/es/siparis`,
        zh: `${siteUrl}/zh/siparis`,
      },
    },
    openGraph: {
      title: currentTitle,
      description: currentDesc,
      url: `${siteUrl}/${lang}/siparis`,
      type: "website",
    },
  };
}

const ORDER_HEADINGS = {
  tr: { title: "Online Sipariş", intro: "Şubenizi seçin, yemeklerinizi ekleyin ve siparişinizi WhatsApp üzerinden gönderin." },
  en: { title: "Online Order", intro: "Choose your branch, add your dishes, and send your order via WhatsApp." },
  ar: { title: "الطلب أونلاين", intro: "اختر الفرع، أضف أطباقك، وأرسل طلبك عبر واتساب." },
  fa: { title: "سفارش آنلاین", intro: "شعبه را انتخاب کنید، غذاها را اضافه کنید و سفارش را از طریق واتس‌اپ بفرستید." },
  ru: { title: "Онлайн-заказ", intro: "Выберите филиал, добавьте блюда и отправьте заказ через WhatsApp." },
  fr: { title: "Commande en ligne", intro: "Choisissez votre succursale, ajoutez vos plats et envoyez votre commande via WhatsApp." },
  de: { title: "Online-Bestellung", intro: "Wählen Sie Ihre Filiale, fügen Sie Ihre Gerichte hinzu und senden Sie Ihre Bestellung per WhatsApp." },
  it: { title: "Ordine Online", intro: "Scegli la filiale, aggiungi i tuoi piatti e invia l'ordine tramite WhatsApp." },
  es: { title: "Pedido en Línea", intro: "Elige tu sucursal, añade tus platos y envía tu pedido por WhatsApp." },
  zh: { title: "在线订餐", intro: "选择分店，添加菜品，并通过 WhatsApp 发送您的订单。" },
};

export default async function LocalizedSiparisPage({ params }) {
  const { lang } = await params;
  const heading = ORDER_HEADINGS[lang] || ORDER_HEADINGS.en;
  return (
    <div data-locale={lang} className="localized-siparis-wrapper">
      {/* Server-rendered heading: the order menu itself mounts on the
          client, so crawlers need the H1 and intro in the first HTML. */}
      <h1 className="sr-only">{heading.title}</h1>
      <p className="sr-only">{heading.intro}</p>
      <OrderMenu />
    </div>
  );
}

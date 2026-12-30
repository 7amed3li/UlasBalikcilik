import { menuData } from "@/data/menuData";
import { RESTAURANT_INFO } from "@/data/breakfastConfig";
import { getLivePricesMap } from "@/lib/services/priceService";
import DishDetailClient from "@/components/DishDetailClient";
import { notFound } from "next/navigation";

import tr from "@/i18n/menu/tr.json";
import en from "@/i18n/menu/en.json";
import ar from "@/i18n/menu/ar.json";
import ru from "@/i18n/menu/ru.json";
import fa from "@/i18n/menu/fa.json";
import fr from "@/i18n/menu/fr.json";
import de from "@/i18n/menu/de.json";
import it from "@/i18n/menu/it.json";
import es from "@/i18n/menu/es.json";
import zh from "@/i18n/menu/zh.json";

const translations = { tr, en, ar, ru, fa, fr, de, it, es, zh };

// Factual suffix appended to the short dish description so the search
// snippet says where and until when the dish can be ordered. Both
// branches close at midnight and take WhatsApp orders.
const DESC_SUFFIX = {
  tr: "Cihangir ve Maslak 1453 şubelerinde gece yarısına kadar servis edilir, WhatsApp ile sipariş verebilirsiniz.",
  en: "Served in Cihangir and Maslak 1453 until midnight, with WhatsApp ordering available.",
  ar: "يُقدَّم في فرعي جيهانغير ومسلك 1453 حتى منتصف الليل، ويمكن الطلب عبر واتساب.",
  ru: "Подаётся в филиалах Джихангир и Маслак 1453 до полуночи, заказ доступен в WhatsApp.",
  fa: "در شعبه‌های جهانگیر و ماسلاک 1453 تا نیمه‌شب سرو می‌شود و سفارش از طریق واتساپ ممکن است.",
  fr: "Servi à Cihangir et Maslak 1453 jusqu'à minuit, commande possible sur WhatsApp.",
  de: "Wird in Cihangir und Maslak 1453 bis Mitternacht serviert, Bestellung per WhatsApp möglich.",
  it: "Servito a Cihangir e Maslak 1453 fino a mezzanotte, con ordine via WhatsApp.",
  es: "Se sirve en Cihangir y Maslak 1453 hasta medianoche, con pedidos por WhatsApp.",
  zh: "在 Cihangir 和 Maslak 1453 两家分店供应至午夜，可通过 WhatsApp 下单。",
};

function findItem(id) {
  for (const cat of menuData) {
    const found = cat.items.find((i) => i.id === id);
    if (found) return { item: found, category: cat };
  }
  return { item: null, category: null };
}

function dishText(id, lang) {
  const { item, category } = findItem(id);
  if (!item) return null;
  const t = translations[lang] || translations.tr;
  const name = t.items?.[id]?.name || item.name?.[lang] || item.name?.tr || item.id;
  const desc = t.items?.[id]?.desc || item.description?.[lang] || item.description?.tr || "";
  const categoryName =
    t.categories?.[category?.id] || category?.category?.[lang] || category?.category?.tr || "";
  return { item, name, desc, categoryName };
}

// Unknown dish slugs are a real 404, never a soft-404 200.
export const dynamicParams = false;

export async function generateStaticParams() {
  const params = [];
  menuData.forEach((category) => {
    category.items.forEach((item) => {
      if (item.id) {
        params.push({ id: item.id });
      }
    });
  });
  return params;
}

export async function generateMetadata({ params }) {
  const { id, lang = "tr" } = await params;

  const found = dishText(id, lang);
  if (!found) {
    const titles = {
      tr: "Ürün Bulunamadı", en: "Dish Not Found", ar: "الطبق غير موجود",
      ru: "Блюдо не найдено", fa: "غذا پیدا نشد", fr: "Plat introuvable",
      de: "Gericht nicht gefunden", it: "Piatto non trovato",
      es: "Plato no encontrado", zh: "未找到该菜品",
    };
    return { title: `${titles[lang] || titles.en} | Ulaş Balıkçılık`, robots: { index: false } };
  }
  const { item: itemData, name: itemName, desc: itemDesc } = found;
  const suffix = DESC_SUFFIX[lang] || DESC_SUFFIX.tr;
  const description = itemDesc ? `${itemDesc} ${suffix}` : `${itemName}. ${suffix}`;
  const siteUrl = RESTAURANT_INFO.siteUrl;

  const dishLangs = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"];
  const canonicalPath = lang === "tr" && !(await params).lang ? `/dish/${id}` : `/${lang}/dish/${id}`;
  return {
    title: `${itemName} | Ulaş Balıkçılık`,
    description,
    alternates: {
      canonical: `${siteUrl}${canonicalPath}`,
      languages: {
        "x-default": `${siteUrl}/dish/${id}`,
        tr: `${siteUrl}/dish/${id}`,
        ...Object.fromEntries(dishLangs.filter((l) => l !== "tr").map((l) => [l, `${siteUrl}/${l}/dish/${id}`])),
      },
    },
    openGraph: {
      title: `${itemName} | Ulaş Balıkçılık`,
      description,
      url: `${siteUrl}${canonicalPath}`,
      images: itemData.image ? [{ url: `${siteUrl}${itemData.image}` }] : [],
    },
  };
}

export default async function DishPage({ params }) {
  const { id, lang = "tr" } = await params;
  const initial = dishText(id, lang);
  if (!initial) notFound();

  let livePrice = null;
  try {
    const livePrices = await getLivePricesMap();
    if (livePrices && livePrices[id] !== undefined) {
      livePrice = livePrices[id];
    }
  } catch (_) {
    /* fallback to menuData price */
  }

  // Server-rendered name, description and category: the client
  // dictionaries load asynchronously, so without these the first paint
  // (and the served HTML) showed the raw dish id as the H1.
  return (
    <DishDetailClient
      itemId={id}
      livePrice={livePrice}
      initialName={initial?.name || ""}
      initialDesc={initial?.desc || ""}
      initialCategory={initial?.categoryName || ""}
    />
  );
}

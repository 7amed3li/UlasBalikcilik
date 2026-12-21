import { headers } from "next/headers";
import NotFoundContent from "@/components/NotFoundContent";

const titles = {
  tr: "Sayfa Bulunamadı | Ulaş Balıkçılık",
  en: "Page Not Found | Ulaş Balıkçılık",
  ar: "الصفحة غير موجودة | مطعم أولاش باليك",
  fa: "صفحه پیدا نشد | رستوران اولاش بالیک",
  ru: "Страница не найдена | Ulaş Balıkçılık",
  fr: "Page introuvable | Ulaş Balıkçılık",
  de: "Seite nicht gefunden | Ulaş Balıkçılık",
  it: "Pagina non trovata | Ulaş Balıkçılık",
  es: "Página no encontrada | Ulaş Balıkçılık",
  zh: "页面未找到 | Ulaş Balıkçılık",
};

export async function generateMetadata() {
  const headersList = await headers();
  const locale = headersList.get("x-locale") || "tr";
  return {
    title: titles[locale] || titles.en,
    robots: { index: false, follow: true },
    alternates: { canonical: null },
  };
}

export default async function NotFound() {
  const headersList = await headers();
  const locale = headersList.get("x-locale") || "tr";
  return <NotFoundContent initialLang={locale} />;
}

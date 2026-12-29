import NotFoundContent from "@/components/NotFoundContent";
import { notFoundMetadata } from "@/lib/notFoundMeta";

const LOCALES = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"];

async function localeFromParams(params) {
  const { lang } = (await params) || {};
  return LOCALES.includes(lang) ? lang : "tr";
}

export async function generateMetadata({ params }) {
  return notFoundMetadata(await localeFromParams(params));
}

export default async function NotFound({ params }) {
  const locale = await localeFromParams(params);
  return <NotFoundContent initialLang={locale} />;
}

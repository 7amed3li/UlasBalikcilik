import { headers } from "next/headers";
import RootShell, { rootMetadata } from "@/components/RootShell";
import NotFoundContent from "@/components/NotFoundContent";
import { notFoundMetadata } from "@/lib/notFoundMeta";

const LOCALES = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"];

// Unmatched routes have no root layout to render inside (the site has
// three: (tr), [lang], admin), so Next serves this file instead of a
// segment not-found.js. The proxy already resolved the locale into
// x-locale; reading it here makes only the 404 response dynamic, which
// is the one page that must answer per unknown URL anyway.
async function resolveLocale() {
  const headersList = await headers();
  const locale = headersList.get("x-locale") || "tr";
  return LOCALES.includes(locale) ? locale : "tr";
}

export async function generateMetadata() {
  return { ...rootMetadata, ...notFoundMetadata(await resolveLocale()) };
}

export default async function GlobalNotFound() {
  const locale = await resolveLocale();
  return (
    <RootShell locale={locale}>
      <NotFoundContent initialLang={locale} />
    </RootShell>
  );
}

import Home from "@/app/(tr)/page";
import { notFound } from "next/navigation";

const LOCALES = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"];

// Homepage revalidates daily as a safety net; an admin price edit
// invalidates the menu-prices tag and this path immediately.
export const revalidate = 86400;

export default async function LocalizedHome({ params }) {
  const { lang } = await params;
  if (!LOCALES.includes(lang)) notFound();
  return <Home lang={lang} />;
}

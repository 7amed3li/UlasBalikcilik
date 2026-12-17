import Home from "@/app/page";
import { notFound } from "next/navigation";

const LOCALES = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"];

export default async function LocalizedHome({ params }) {
  const { lang } = await params;
  if (!LOCALES.includes(lang)) notFound();
  return <Home />;
}

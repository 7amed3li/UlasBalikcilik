import React from "react";
import { getLivePricesMap } from "@/lib/services/priceService";
import { buildMenuSchema } from "@/lib/menuSchema";

// Localized menu pages carry the same Menu structured data as the
// Turkish page, in their own language, with offers priced from the
// live database map. Before this layout existed, the nine localized
// menus had no menu schema at all.
// Menu revalidates daily as a safety net; an admin price edit
// invalidates the menu-prices tag and this path immediately.
export const revalidate = 86400;

export default async function LocalizedMenuLayout({ children, params }) {
  const { lang } = await params;
  let livePrices = {};
  try {
    livePrices = await getLivePricesMap();
  } catch {
    // Database failure must not fail the page; the schema then
    // carries names only and the browser refreshes prices itself.
    livePrices = {};
  }
  const menuSchema = buildMenuSchema(lang, livePrices);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuSchema) }}
      />
      {children}
    </>
  );
}

import { revalidatePath, revalidateTag } from "next/cache";

// One invalidation list for every admin price/item edit, so the three
// admin routes can never drift apart. Covers every surface that
// renders database prices: home, menu (visible cards + Menu schema),
// dish pages, guides (DB-priced dish cards) and /api/prices, in the
// unprefixed Turkish routes and all prefixed locales. The
// menu-prices tag drops the cached price map itself immediately;
// pages then regenerate once on next visit instead of waiting out
// their daily/weekly ISR windows with stale prices.
export function revalidateMenuPrices() {
  revalidateTag("menu-prices", { expire: 0 });
  revalidatePath("/");
  revalidatePath("/[lang]", "page");
  revalidatePath("/api/prices");
  revalidatePath("/menu");
  revalidatePath("/[lang]/menu", "page");
  revalidatePath("/dish/[id]", "page");
  revalidatePath("/[lang]/dish/[id]", "page");
  revalidatePath("/[lang]/guide/[slug]", "page");
}

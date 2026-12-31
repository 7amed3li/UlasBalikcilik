import { createClient } from "@supabase/supabase-js";
import { unstable_cache } from "next/cache";

// Prices live ONLY in the database (public.items). The anon key is the
// publishable browser key: row-level security allows public SELECT on
// items/categories and nothing else, so it is safe to ship as the public
// config fallback when the deployment env vars are missing (production
// /api/prices returned an empty map for days because of that). Env vars
// still win when set; set them in Vercel and this fallback is unused.
const PUBLIC_SUPABASE_URL = "https://oszyqmjmzuwfdhvmqabd.supabase.co";
const PUBLIC_SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9zenlxbWptenV3ZmRodm1xYWJkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1NTY3NDgsImV4cCI6MjExMjEzMjc0OH0.KrGTVS-PXK8bx_pKSGengVM7cCXSzK7P1I0RWyERG4Y";

async function fetchPricesFromDb() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || PUBLIC_SUPABASE_URL;
  const supabaseAnonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || PUBLIC_SUPABASE_ANON_KEY;
  const supabase = createClient(supabaseUrl, supabaseAnonKey);
  const { data, error } = await supabase.from("items").select("id, price");
  if (error) throw error;
  const priced = (data || []).filter((item) => Number(item.price) > 0);
  // An empty result is a failure, not a price list: throwing keeps it
  // out of the week-long unstable_cache below, so the next request
  // retries the database instead of serving blank prices for 7 days.
  if (priced.length === 0) throw new Error("No priced menu items returned");
  return priced;
}

// One-week window: an admin price edit invalidates the menu-prices
// tag immediately (update-price, bulk-prices, update-item), so a real
// change never waits for this window. The old 60s window forced every
// page embedding prices to regenerate about once a minute under load.
export const getCurrentMenuItems = unstable_cache(
  fetchPricesFromDb,
  ["menu-prices-v3"],
  { tags: ["menu-prices"], revalidate: 604800 }
);

export async function getLivePricesMap() {
  const items = await getCurrentMenuItems();
  const pricesMap = {};
  items.forEach((item) => {
    pricesMap[item.id] = Number(item.price);
  });
  return pricesMap;
}

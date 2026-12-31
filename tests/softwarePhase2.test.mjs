import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { foldForSearch, matchesMenuSearch } from "../src/lib/menuSearch.js";
import {
  ADDRESS_TTL_MS,
  parseSavedAddress,
  serializeAddress,
} from "../src/lib/addressStorage.js";
import {
  addToCartParams,
  orderValueParams,
} from "../src/lib/orderAnalytics.js";
import {
  shouldFetchPricesImmediately,
  shouldFetchRates,
} from "../src/lib/deferredFetch.js";

const read = (rel) => readFileSync(new URL(rel, import.meta.url), "utf8");

// --- Turkish-fold menu search -------------------------------------------
test("search folding equates Turkish spellings", () => {
  assert.equal(foldForSearch("ÇİPURA Izgara"), "cipura izgara");
  assert.equal(foldForSearch("IZGARA"), "izgara");
  assert.equal(foldForSearch("Şalgam ĞÜÖÇ ı"), "salgam guoc i");
  assert.ok(matchesMenuSearch("cipura izgara", ["Çipura Izgara"]));
  assert.ok(matchesMenuSearch("IZGARA", ["Levrek Izgara"]));
  assert.ok(matchesMenuSearch("levrek izgara", ["Levrek", "Izgaralar"]));
  assert.ok(!matchesMenuSearch("hamsi", ["Levrek Izgara"]));
  assert.ok(matchesMenuSearch("", ["anything"]));
});

test("menu page uses folding search", () => {
  const menu = read("../src/app/(tr)/menu/page.js");
  assert.match(menu, /matchesMenuSearch/);
  assert.doesNotMatch(menu, /toLowerCase\(\)/);
  for (const lang of ["tr", "en", "ar", "fa", "ru", "fr", "de", "it", "es", "zh"]) {
    const dict = JSON.parse(read(`../src/i18n/locales/${lang}.json`));
    assert.match(dict.searchResultsCount, /\{count\}/, lang);
    assert.ok(dict.orderUi.rememberAddress.length > 5, lang);
  }
});

// --- Address consent + 90-day expiry ------------------------------------
test("address is stored only with consent and expires in 90 days", () => {
  const addr = { name: "A", address: "B", note: "" };
  assert.equal(serializeAddress(addr, false), null);
  const now = 1_700_000_000_000;
  const raw = serializeAddress(addr, true, now);
  const parsed = parseSavedAddress(raw, now + 1000);
  assert.deepEqual(parsed.address, addr);
  assert.equal(parsed.expiresAt - now, ADDRESS_TTL_MS);
  assert.equal(ADDRESS_TTL_MS, 90 * 24 * 60 * 60 * 1000);
  // Expired, legacy unconsented, and corrupt copies never prefill.
  assert.equal(parseSavedAddress(raw, now + ADDRESS_TTL_MS + 1), null);
  assert.equal(
    parseSavedAddress(JSON.stringify({ name: "A", address: "B" }), now),
    null
  );
  assert.equal(parseSavedAddress("{nope", now), null);
  assert.equal(parseSavedAddress(null, now), null);
});

test("order flow gates persistence on the remember opt-in", () => {
  const flow = read("../src/components/OrderFlow.jsx");
  assert.match(flow, /rememberAddress/);
  assert.match(flow, /parseSavedAddress/);
  assert.match(flow, /serializeAddress\(next, rememberAddressRef\.current\)/);
  assert.match(flow, /localStorage\.removeItem\(ADDRESS_STORAGE_KEY\)/);
});

// --- Order value / begin_checkout / add_to_cart -------------------------
test("order value params carry payable TRY value and items once", () => {
  const cart = [
    { id: "levrek_izgara", qty: 2 },
    { id: "ayran", qty: 1 },
    { id: "priceless", qty: 3 },
  ];
  const prices = { levrek_izgara: 700, ayran: 50 };
  const params = orderValueParams({
    cart,
    discount: {
      subtotalTRY: 1450,
      discountTRY: 217.5,
      payableTRY: 1232.5,
      qualifies: true,
      percent: 15,
    },
    branch: "cihangir",
    language: "tr",
    getName: (id) => id,
    getPrice: (item) => prices[item.id] ?? null,
  });
  assert.equal(params.currency, "TRY");
  assert.equal(params.value, 1232.5);
  assert.equal(params.subtotal, 1450);
  assert.equal(params.discount_amount, 217.5);
  assert.equal(params.items_count, 3);
  assert.equal(params.ecommerce.value, 1232.5);
  assert.equal(params.ecommerce.items.length, 2);
  // No discount maths available -> no invented value.
  const bare = orderValueParams({
    cart,
    discount: null,
    branch: null,
    language: "en",
    getName: (id) => id,
    getPrice: (item) => prices[item.id] ?? null,
  });
  assert.equal(bare.value, undefined);
  assert.equal(bare.ecommerce, undefined);
});

test("add_to_cart params carry the database price as TRY value", () => {
  const params = addToCartParams({
    item: { id: "levrek_izgara" },
    name: "Levrek Izgara",
    price: 700,
    language: "ar",
  });
  assert.equal(params.value, 700);
  assert.equal(params.ecommerce.items[0].quantity, 1);
});

test("cart events fire from drawer open, order click and add tap", () => {
  const flow = read("../src/components/OrderFlow.jsx");
  assert.match(flow, /"begin_checkout"/);
  assert.match(flow, /checkoutTrackedRef/);
  assert.match(flow, /"whatsapp_order_click"[\s\S]*orderValueParams/);
  const context = read("../src/context/AppContext.jsx");
  assert.match(context, /"add_to_cart"/);
  // Offer / dish / reservation events stay wired.
  assert.match(read("../src/components/OfferBanner.jsx"), /offer_banner_click/);
  assert.match(read("../src/components/OfferPopup.jsx"), /offer_popup_view/);
  assert.match(read("../src/components/DishWhatsAppActions.jsx"), /dish_whatsapp_click/);
  assert.match(
    read("../src/components/ReservationWhatsAppActions.jsx"),
    /reservation_whatsapp_click/
  );
});

// --- Analytics single destination, GA4 env-gated ------------------------
test("GTM is the single transport; GA4 direct only without GTM", () => {
  const deferred = read("../src/components/DeferredAnalytics.jsx");
  assert.match(deferred, /ga4_measurement_id/);
  assert.match(deferred, /else if \(gaId\)/);
  assert.doesNotMatch(deferred, /insights\/script/);
  const shell = read("../src/components/RootShell.jsx");
  assert.match(shell, /gtmId="GTM-5F97RSDR"/);
  assert.match(shell, /gaId=\{process\.env\.NEXT_PUBLIC_GA4_ID\}/);
  // Vercel Analytics exactly once, and never on admin.
  assert.equal((shell.match(/<Analytics \/>/g) || []).length, 1);
  assert.match(shell, /!isAdmin/);
  const tracking = read("../src/lib/trackingUtils.js");
  assert.match(tracking, /window\.dataLayer = window\.dataLayer \|\| \[\]/);
  assert.match(tracking, /ecommerce: null/);
});

// --- Deferred price/currency fetch --------------------------------------
test("price and rate fetch decisions protect quota and blank prices", () => {
  assert.equal(shouldFetchPricesImmediately({ levrek_izgara: 700 }), false);
  assert.equal(shouldFetchPricesImmediately({}), true);
  assert.equal(shouldFetchPricesImmediately(null), true);
  assert.equal(shouldFetchRates("TRY"), false);
  assert.equal(shouldFetchRates("USD"), true);
  assert.equal(shouldFetchRates(null), false);
  const context = read("../src/context/AppContext.jsx");
  assert.match(context, /FIRST_INTERACTION_EVENTS/);
  assert.doesNotMatch(context, /setTimeout\(fetchRates, 2500\)/);
  assert.match(context, /if \(shouldFetchRates\(newCurrency\)\) fetchRates\(\)/);
});

// --- Empty prices never cached ------------------------------------------
test("empty price result throws and /api/prices answers no-store", () => {
  const service = read("../src/lib/services/priceService.js");
  assert.match(service, /priced\.length === 0/);
  assert.match(service, /throw new Error\("No priced menu items/);
  const api = read("../src/app/api/prices/route.js");
  assert.match(api, /status: 503/);
  assert.match(api, /no-store/);
});

// --- Dead chat / AI libraries -------------------------------------------
test("dead chat route, widget, prompt and AI libs are gone", () => {
  for (const rel of [
    "../src/app/api/chat/route.js",
    "../src/components/ChatWidget.jsx",
    "../src/lib/systemPrompt.js",
  ]) {
    assert.equal(existsSync(new URL(rel, import.meta.url)), false, rel);
  }
  const pkg = JSON.parse(read("../package.json"));
  assert.equal(pkg.dependencies["@google/genai"], undefined);
  assert.equal(pkg.dependencies["@google/generative-ai"], undefined);
});

// --- Menu HTML safe reduction -------------------------------------------
test("menu schema keeps name/description/price without repeated fields", () => {
  const schema = read("../src/lib/menuSchema.js");
  assert.match(schema, /priceCurrency: "TRY"/);
  assert.doesNotMatch(schema, /availability: "https:\/\/schema\.org\/InStock"/);
  assert.doesNotMatch(schema, /url: `\$\{menuUrl\}#\$\{cat\.id\}`/);
});

test("menu page is menu only with no marketing blocks or card WhatsApp buttons", () => {
  const menu = read("../src/app/(tr)/menu/page.js");
  const card = read("../src/components/FoodCard.jsx");
  assert.doesNotMatch(menu, /OfferBanner|ReservationWhatsAppActions|ContextualGuideLinks/);
  assert.match(menu, /FeaturedDishesShowcase/);
  assert.match(menu, /GÜNÜN AVI/);
  assert.match(menu, /صيد اليوم/);
  assert.match(menu, /formatWhatsAppDiscountOffer/);
  assert.doesNotMatch(menu, /En Çok Satanlar|الأكثر مبيعًا/);
  assert.equal((card.match(/<DishWhatsAppActions/g) || []).length, 0);
});

test("menu heading word is not visible, H1 stays sr-only for SEO/a11y", () => {
  const menu = read("../src/app/(tr)/menu/page.js");
  assert.match(menu, /<h1 className="sr-only">/);
  assert.doesNotMatch(menu, /text-2xl sm:text-3xl font-black/);
});

test("menu discount strip is the compact pill in all 10 languages", () => {
  const menu = read("../src/app/(tr)/menu/page.js");
  assert.match(menu, /rounded-full border-\[1\.5px\] border-\[#17809F\] bg-white/);
  assert.match(menu, /whatsappDiscountStripTitle/);
  assert.match(menu, /whatsappDiscountStripCondition/);
  assert.match(menu, /whatsappDiscountStripPercent/);
  for (const lang of ["tr", "en", "ar", "fa", "ru", "fr", "de", "it", "es", "zh"]) {
    const locale = JSON.parse(read(`../src/i18n/locales/${lang}.json`));
    const ui = locale.orderUi;
    assert.ok(ui.whatsappDiscountStripTitle, lang);
    assert.match(ui.whatsappDiscountStripCondition, /\{minimum\}/, lang);
    assert.match(ui.whatsappDiscountStripPercent, /\{percent\}/, lang);
  }
});

test("home hero is variant 2 on the photo, no giant green branch bars", () => {
  const home = read("../src/components/luxury/LuxuryHome.jsx");
  assert.match(home, /heroDivider/);
  assert.match(home, /rounded-full bg-\[#0773AC\]/);
  assert.match(home, /bg-\[#082A3A\]\/75/);
  assert.match(home, /whatsappDiscountStripTitle/);
  assert.doesNotMatch(home, /bg-\[#25D366\] px-5/);
  const copy = read("../src/data/reservationCopy.js");
  assert.equal((copy.match(/heroDivider:/g) || []).length, 10);
});

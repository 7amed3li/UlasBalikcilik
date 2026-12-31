"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useRef, useMemo } from "react";
import SaudiRiyalIcon from "../components/SaudiRiyalIcon";
import { ULAS_CONFIG } from "../data/ulasConfig";
import {
  shouldFetchPricesImmediately,
  shouldFetchRates,
  FIRST_INTERACTION_EVENTS,
} from "../lib/deferredFetch";
import { trackEvent } from "../lib/trackingUtils";
import { addToCartParams } from "../lib/orderAnalytics";
import menuTr from "../i18n/menu/tr.json";

// Only the active locale dictionary ships with the page (passed from the
// server layout). Other locales load on demand when the visitor switches
// language, instead of bundling all 10 dictionaries into every page.
const LOCALES = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"];
async function loadDicts(lang) {
  const [ui, menu] = await Promise.all([
    import(`../i18n/locales/${lang}.json`),
    import(`../i18n/menu/${lang}.json`),
  ]);
  return { ui: ui.default, menu: menu.default };
}

const AppContext = createContext();

// Hardcoded fallback (only used if no cached rates exist at all)
const HARDCODED_FALLBACK = {
  TRY: { symbol: "₺", rate: 1 },
  USD: { symbol: "$", rate: 0.02121 },
  EUR: { symbol: "€", rate: 0.01855 },
  GBP: { symbol: "£", rate: 0.01579 },
  RUB: { symbol: "₽", rate: 2.65 },
  SAR: { symbol: "ر.س", rate: 0.0795 },
};

const RATES_STORAGE_KEY = "app_last_rates";
const CART_STORAGE_KEY = "ulas_balik_cart";
const BRANCH_STORAGE_KEY = "ulas_balik_branch";
const REFRESH_INTERVAL_MS = 5 * 60 * 1000; // Refresh every 5 minutes

// Load the last successfully fetched rates from localStorage
function getLastKnownRates() {
  try {
    const stored = localStorage.getItem(RATES_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed && parsed.rates && parsed.rates.TRY) {
        return parsed;
      }
    }
  } catch (_) {
    /* ignore parse errors */
  }
  return null;
}

// Save successful rates to localStorage
function saveRatesToStorage(rates, source, lastUpdated) {
  try {
    localStorage.setItem(
      RATES_STORAGE_KEY,
      JSON.stringify({
        rates,
        source,
        lastUpdated,
        savedAt: new Date().toISOString(),
      })
    );
  } catch (_) {
    /* ignore storage errors */
  }
}

export function AppProvider({ children, initialLang = "tr", initialDicts = null, initialPrices = null, isAdmin = false }) {
  const [lang, setLang] = useState(
    LOCALES.includes(initialLang) ? initialLang : "tr"
  );
  const [dicts, setDicts] = useState(initialDicts);
  const dictLangRef = useRef(initialDicts ? initialLang : null);

  // Route locale changed (language switcher navigation keeps this layout
  // mounted): swap in that locale dictionary.
  useEffect(() => {
    if (!LOCALES.includes(initialLang) || dictLangRef.current === initialLang) return;
    let alive = true;
    loadDicts(initialLang).then((d) => {
      if (!alive) return;
      dictLangRef.current = initialLang;
      setDicts(d);
      setLang(initialLang);
    });
    return () => { alive = false; };
  }, [initialLang]);
  const [currency, setCurrency] = useState("TRY");
  const [exchangeRates, setExchangeRates] = useState(HARDCODED_FALLBACK);
  const [ratesSource, setRatesSource] = useState("fallback");
  const [ratesLastUpdated, setRatesLastUpdated] = useState(null);
  // Seed with the server-rendered database prices so the first HTML
  // already shows real prices; the browser fetch below still refreshes
  // them from /api/prices after load.
  const [livePrices, setLivePrices] = useState(initialPrices || {});
  const [pricesLoading, setPricesLoading] = useState(false);
  const [pricesError, setPricesError] = useState(null);

  // ═══════════════════════════════════════════
  // CART STATE
  // ═══════════════════════════════════════════
  const [cart, setCart] = useState([]);
  // Online-order branch: the customer chooses Cihangir or Maslak 1453
  // first; the choice routes the WhatsApp order to that branch's own
  // number. Persisted next to the cart. Changing the branch NEVER
  // touches the cart (owner ruling 2026-12-02).
  const [orderBranch, setOrderBranchState] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartPulse, setCartPulse] = useState(false);
  const [orderStatus, setOrderStatus] = useState("idle"); // "idle" | "sent"
  const pulseTimeoutRef = useRef(null);
  const orderTimeoutRef = useRef(null);

  // ═══════════════════════════════════════════
  // EXCHANGE RATES
  // ═══════════════════════════════════════════
  const fetchRates = useCallback(async () => {
    try {
      const res = await fetch("/api/rates");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      setExchangeRates(data.rates);
      setRatesSource(data.source);
      setRatesLastUpdated(data.lastUpdated);

      saveRatesToStorage(data.rates, data.source, data.lastUpdated);
    } catch (err) {
      console.warn("Failed to fetch live rates, using last known rates:", err.message);
    }
  }, []);

  useEffect(() => {
    const pathLocale = window.location.pathname.split("/")[1];
    const savedLang = localStorage.getItem("app_lang");
    const resolvedLang = LOCALES.includes(pathLocale)
      ? pathLocale
      : LOCALES.includes(savedLang)
        ? savedLang
        : "tr";
    localStorage.setItem("app_lang", resolvedLang);
    if (resolvedLang !== dictLangRef.current) {
      loadDicts(resolvedLang).then((d) => {
        dictLangRef.current = resolvedLang;
        setDicts(d);
        setLang(resolvedLang);
      });
    }

    const savedCurrency = localStorage.getItem("app_currency");
    if (savedCurrency && ["TRY", "USD", "EUR", "GBP", "RUB", "SAR"].includes(savedCurrency)) {
      requestAnimationFrame(() => setCurrency(savedCurrency));
    }

    // Load cart from localStorage
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed) && parsed.length > 0) {
          requestAnimationFrame(() => setCart(parsed));
        }
      }
    } catch (_) {
      /* ignore parse errors */
    }

    // Load the saved order branch (if the customer chose one before)
    try {
      const savedBranch = localStorage.getItem(BRANCH_STORAGE_KEY);
      if (savedBranch === "cihangir" || savedBranch === "maslak") {
        requestAnimationFrame(() => setOrderBranchState(savedBranch));
      }
    } catch (_) {
      /* ignore parse errors */
    }

    const lastKnown = getLastKnownRates();
    if (lastKnown) {
      requestAnimationFrame(() => {
        setExchangeRates(lastKnown.rates);
        setRatesSource(lastKnown.source + " (cached)");
        setRatesLastUpdated(lastKnown.lastUpdated);
      });
    }

    // Quota: no price/rate request for a visitor who never interacts.
    // Server-seeded prices already render; the refresh waits for the
    // first interaction. An empty seed fetches immediately so prices
    // are never blank. Rates fetch only for a non-TRY currency (saved
    // choice here, or the switch itself in changeCurrency), and the
    // 5-minute refresh runs only while a non-TRY currency is active
    // and the tab is visible. Admin never fetches either.
    async function fetchPrices() {
      try {
        const res = await fetch("/api/prices");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const result = await res.json();

        if (result.success && result.data && Object.keys(result.data).length > 0) {
          setLivePrices(result.data);
        }
      } catch (e) {
        console.warn("Live prices unavailable from database:", e.message);
      } finally {
        setPricesLoading(false);
      }
    }
    let ratesInterval = null;
    const startRatesRefresh = () => {
      if (ratesInterval) return;
      ratesInterval = setInterval(() => {
        if (
          document.visibilityState === "visible" &&
          shouldFetchRates(localStorage.getItem("app_currency"))
        ) {
          fetchRates();
        }
      }, REFRESH_INTERVAL_MS);
    };
    const savedNonTry =
      savedCurrency && savedCurrency !== "TRY" ? savedCurrency : null;
    const onFirstInteraction = () => {
      FIRST_INTERACTION_EVENTS.forEach((e) =>
        window.removeEventListener(e, onFirstInteraction)
      );
      if (!shouldFetchPricesImmediately(initialPrices)) fetchPrices();
      if (shouldFetchRates(savedNonTry)) {
        fetchRates();
        startRatesRefresh();
      }
    };
    if (!isAdmin) {
      if (shouldFetchPricesImmediately(initialPrices)) fetchPrices();
      FIRST_INTERACTION_EVENTS.forEach((e) =>
        window.addEventListener(e, onFirstInteraction, { passive: true })
      );
    }

    return () => {
      FIRST_INTERACTION_EVENTS.forEach((e) =>
        window.removeEventListener(e, onFirstInteraction)
      );
      if (ratesInterval) clearInterval(ratesInterval);
      if (pulseTimeoutRef.current) clearTimeout(pulseTimeoutRef.current);
      if (orderTimeoutRef.current) clearTimeout(orderTimeoutRef.current);
    };
    // initialPrices/isAdmin are server props fixed for the page life.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchRates]);

  const changeLang = (newLang) => {
    localStorage.setItem("app_lang", newLang);
    if (dictLangRef.current === newLang) {
      setLang(newLang);
      return;
    }
    loadDicts(newLang).then((d) => {
      dictLangRef.current = newLang;
      setDicts(d);
      setLang(newLang);
    });
  };

  // Persist in the setter (not an effect) so the initial null state
  // can never overwrite a saved branch before it loads. The cart is
  // deliberately untouched here.
  const setOrderBranch = useCallback((branch) => {
    if (branch !== "cihangir" && branch !== "maslak") return;
    setOrderBranchState(branch);
    try {
      localStorage.setItem(BRANCH_STORAGE_KEY, branch);
    } catch (_) {
      /* ignore storage errors */
    }
  }, []);

  const changeCurrency = (newCurrency) => {
    setCurrency(newCurrency);
    localStorage.setItem("app_currency", newCurrency);
    // The switch is the interaction that justifies a rates request;
    // cached/hardcoded fallback rates render until it returns.
    if (shouldFetchRates(newCurrency)) fetchRates();
  };

  // Database is the only price source. No static fallback: when the
  // database has no price for an item, the UI shows no price instead
  // of a stale hard-coded one.
  const getLivePrice = useCallback(
    (item) => {
      if (!item) return null;
      const direct = Number(livePrices[item.id]);
      if (direct > 0) return direct;
      if (item.legacyId) {
        const legacy = Number(livePrices[item.legacyId]);
        if (legacy > 0) return legacy;
      }
      return null;
    },
    [livePrices]
  );

  const convertPrice = (priceInTRY) => {
    if (priceInTRY == null) return null;
    if (currency === "TRY") {
      const locale =
        { tr: "tr-TR", en: "en-US", ar: "ar-EG", ru: "ru-RU", fa: "fa-IR",
          fr: "fr-FR", de: "de-DE", it: "it-IT", es: "es-ES", zh: "zh-CN" }[lang] || "tr-TR";
      return new Intl.NumberFormat(locale, {
        minimumFractionDigits: Number.isInteger(Number(priceInTRY)) ? 0 : 2,
        maximumFractionDigits: 2,
      }).format(Number(priceInTRY));
    }
    const rateData = exchangeRates[currency] || HARDCODED_FALLBACK[currency];
    const { rate } = rateData;
    return (priceInTRY * rate).toFixed(2);
  };

  const getCurrencySymbol = () => {
    if (currency === "SAR") {
      return <SaudiRiyalIcon className="h-[0.9em] w-auto inline-block fill-current" />;
    }
    const rateData = exchangeRates[currency] || HARDCODED_FALLBACK[currency];
    return rateData.symbol;
  };

  const formatPrice = (priceInTRY) => {
    if (priceInTRY == null) return "- ₺";
    const converted = convertPrice(priceInTRY);
    const symbol = getCurrencySymbol();
    return (
      <>
        {converted} {symbol}
      </>
    );
  };

  // ═══════════════════════════════════════════
  // CART OPERATIONS
  // ═══════════════════════════════════════════
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (_) {
      /* ignore storage errors */
    }
  }, [cart]);

  const addToCart = useCallback(
    (item) => {
      const price = getLivePrice(item);
      if (price === null) {
        console.warn(`Cannot add ${item.id} to cart: price not available`);
        return;
      }

      setCart((prev) => {
        const existing = prev.find((i) => i.id === item.id);
        if (existing) {
          return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
        }
        return [
          ...prev,
          {
            id: item.id,
            legacyId: item.legacyId || null,
            image: item.image,
            price,
            qty: 1,
          },
        ];
      });

      trackEvent(
        "add_to_cart",
        addToCartParams({
          item,
          name: menuTr?.items?.[item.id]?.name || item.id,
          price,
          language: lang,
        })
      );
      setCartPulse(true);
      if (pulseTimeoutRef.current) clearTimeout(pulseTimeoutRef.current);
      pulseTimeoutRef.current = setTimeout(() => setCartPulse(false), 600);
    },
    [getLivePrice, lang]
  );

  const removeFromCart = useCallback((itemId) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === itemId);
      if (!existing) return prev;
      if (existing.qty === 1) {
        return prev.filter((i) => i.id !== itemId);
      }
      return prev.map((i) => (i.id === itemId ? { ...i, qty: i.qty - 1 } : i));
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    try {
      localStorage.removeItem(CART_STORAGE_KEY);
    } catch (_) {
      /* ignore */
    }
  }, []);

  const getItemQuantity = useCallback(
    (itemId) => {
      return cart.find((i) => i.id === itemId)?.qty ?? 0;
    },
    [cart]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => {
    if (sum === null) return null;
    const price = getLivePrice(item);
    if (price === null) return null;
    return sum + price * item.qty;
  }, 0);

  const submitOrder = useCallback(() => {
    if (cart.length === 0) return;

    // Only dial a confirmed phone number (Maslak 1453 confirmed phone or Cihangir once confirmed)
    const targetPhone =
      ULAS_CONFIG.branches.cihangir.phoneHref || ULAS_CONFIG.branches.maslak.phoneHref;
    if (targetPhone) {
      window.location.href = targetPhone;
    }

    setOrderStatus("sent");

    if (orderTimeoutRef.current) clearTimeout(orderTimeoutRef.current);
    orderTimeoutRef.current = setTimeout(() => {
      clearCart();
      setIsCartOpen(false);
      setOrderStatus("idle");
    }, 3000);
  }, [cart, clearCart]);

  const createDeepProxy = (target, fallback) => {
    return new Proxy(target || {}, {
      get(obj, prop) {
        if (prop in obj) {
          if (typeof obj[prop] === "object" && obj[prop] !== null) {
            return createDeepProxy(obj[prop], fallback?.[prop]);
          }
          return obj[prop];
        }
        return fallback?.[prop];
      },
    });
  };

  const t = useMemo(() => createDeepProxy(dicts?.ui, null), [dicts]);
  const menuT = useMemo(() => createDeepProxy(dicts?.menu, null), [dicts]);
  const isRtl = lang === "ar" || lang === "fa";

  const value = {
    lang,
    changeLang,
    t,
    menuT,
    isRtl,
    currency,
    changeCurrency,
    exchangeRates,
    ratesSource,
    ratesLastUpdated,
    getCurrencySymbol,
    getLivePrice,
    convertPrice,
    formatPrice,
    cart,
    orderBranch,
    setOrderBranch,
    isCartOpen,
    setIsCartOpen,
    cartCount,
    cartTotal,
    cartPulse,
    addToCart,
    removeFromCart,
    clearCart,
    getItemQuantity,
    submitOrder,
    orderStatus,
    pricesLoading,
    pricesError,
  };

  return (
    <AppContext.Provider value={value}>
      <div dir={isRtl ? "rtl" : "ltr"} className={isRtl ? "font-[var(--font-cairo)]" : ""}>
        {children}
      </div>
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}

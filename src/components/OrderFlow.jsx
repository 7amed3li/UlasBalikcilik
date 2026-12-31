"use client";

import React, { useEffect, useRef, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { useMounted } from "../hooks/useMounted";
import Image from "next/image";
import {
  TbShoppingBag as ShoppingBag,
  TbX as X,
  TbPlus as Plus,
  TbMinus as Minus,
  TbTrash as Trash2,
  TbToolsKitchen2 as Utensils,
  TbMapPin as MapPin,
  TbCash as Cash,
  TbCreditCard as CreditCard,
  TbCurrentLocation as CurrentLocation,
  TbLoader2 as Loader2,
  TbAlertCircle as AlertCircle,
} from "react-icons/tb";
import { PiFishSimpleDuotone } from "react-icons/pi";
import WhatsAppIcon from "./WhatsAppIcon";
import { CategoryIcon, FishLineArt } from "./BrandIcons";
import { ORDER_ITEMS_BY_ID } from "../data/orderMenu";
import { buildWhatsAppOrderUrl } from "../lib/whatsappOrder";
import {
  calculateWhatsAppDiscount,
  formatWhatsAppDiscountOffer,
} from "../lib/whatsappDiscount";
import menuTr from "../i18n/menu/tr.json";
import { trackEvent } from "../lib/trackingUtils";
import { privacyCopy } from "../data/privacyCopy";
import { orderValueParams } from "../lib/orderAnalytics";
import {
  ADDRESS_STORAGE_KEY,
  parseSavedAddress,
  serializeAddress,
} from "../lib/addressStorage";

// Accuracy-gated position capture for the "add my location" opt-in.
// A one-shot getCurrentPosition without high accuracy is often a
// Wi-Fi/cell position 100-500 m off. Instead we WATCH fixes with high
// accuracy requested and no cached values, keep the best fix seen,
// stop as soon as one is good enough (<= 30 m), and give up at 15 s
// with the best fix seen. Resolves null when no fix arrives at all
// (denied / unavailable) — callers treat that as "no location", never
// as an error worth blocking the order on.
function captureAccuratePosition() {
  return new Promise((resolve) => {
    if (!("geolocation" in navigator)) {
      resolve(null);
      return;
    }
    let best = null;
    let settled = false;
    let watchId = null;
    const finish = (value) => {
      if (settled) return;
      settled = true;
      if (watchId !== null) {
        try {
          navigator.geolocation.clearWatch(watchId);
        } catch {}
      }
      resolve(value);
    };
    const startedAt = Date.now();
    try {
      watchId = navigator.geolocation.watchPosition(
        (pos) => {
          const fix = {
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            accuracy: pos.coords.accuracy,
          };
          if (!best || fix.accuracy < best.accuracy) best = fix;
          if (fix.accuracy <= 30) finish(fix);
          else if (Date.now() - startedAt >= 15000) finish(best);
        },
        () => finish(best),
        { enableHighAccuracy: true, maximumAge: 0, timeout: 15000 }
      );
    } catch {
      resolve(null);
      return;
    }
    // Hard stop: some browsers never call back on a stalled watch.
    setTimeout(() => finish(best), 15500);
  });
}

// Background position capture for the order's location opt-in.
// Sending must NEVER wait for GPS (an accuracy-gated fix can take
// 15 s+ indoors), so the capture starts when the opt-in is switched
// on — not when the order button is tapped — and keeps the best fix
// in a ref. It opens with a fast low-accuracy one-shot (Wi-Fi/cell,
// usually 1–3 s, cached fixes up to 5 min old allowed) and, when
// that fix is coarse, silently refines it in the background with
// the accuracy-gated watcher above. At send time the cached fix is
// attached if one is ready; otherwise the order goes out without
// the pin — the written address is already in the message.
function startPositionCapture(cacheRef, busyRef) {
  if (busyRef.current || !("geolocation" in navigator)) return;
  busyRef.current = true;
  const storeFix = (fix) => {
    if (
      fix &&
      (!cacheRef.current || fix.accuracy < cacheRef.current.accuracy)
    ) {
      cacheRef.current = fix;
    }
  };
  try {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        storeFix({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
        });
        if (pos.coords.accuracy > 100) {
          captureAccuratePosition().then((fix) => {
            if (fix) storeFix(fix);
            busyRef.current = false;
          });
        } else {
          busyRef.current = false;
        }
      },
      () => {
        busyRef.current = false;
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 }
    );
  } catch {
    busyRef.current = false;
  }
}

// Turkish names of the site languages — the WhatsApp order message
// carries exactly one marker of the customer's browsing language, as
// its last line ("Dil: Arapça"), so the kitchen knows which language
// the customer speaks (owner ruling 2026-12-02).
const LANG_NAMES_TR = {
  tr: "Türkçe",
  en: "İngilizce",
  ar: "Arapça",
  fa: "Farsça",
  fr: "Fransızca",
  ru: "Rusça",
  de: "Almanca",
  it: "İtalyanca",
  es: "İspanyolca",
  zh: "Çince",
};

const BRANCHES = [
  { id: "cihangir", label: "Cihangir" },
  { id: "maslak", label: "Maslak 1453" },
];

export default function OrderFlow() {
  const {
    t,
    menuT,
    lang,
    cart,
    cartCount,
    cartTotal,
    cartPulse,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    removeFromCart,
    clearCart,
    convertPrice,
    getCurrencySymbol,
    getLivePrice,
    pricesLoading,
    orderBranch,
    setOrderBranch,
  } = useAppContext();

  const symbol = getCurrencySymbol();
  const labels = t.orderFlow || {};
  const ui = t.orderUi || {};
  const discount =
    cartTotal != null ? calculateWhatsAppDiscount(cartTotal) : null;
  const offerText = formatWhatsAppDiscountOffer(
    ui.whatsappDiscountOffer,
    lang
  );
  const remainingParts = (ui.whatsappDiscountRemaining || "").split(
    "{amount}"
  );
  const isRTL = lang === "ar" || lang === "fa";

  const listTitle =
    lang === "ar"
      ? "سلتي"
      : lang === "tr"
      ? "Sepetim"
      : t.cart || "Basket";

  // Payment method for delivery orders: "cash" (default) or "card",
  // both paid at the door. Persisted next to the cart so the choice
  // survives reloads, and read at order time into the WhatsApp
  // message so the branch knows whether to send the card terminal.
  const PAYMENT_STORAGE_KEY = "ulas_balik_payment_method";
  const [paymentMethod, setPaymentMethodState] = useState("cash");
  useEffect(() => {
    try {
      const saved = localStorage.getItem(PAYMENT_STORAGE_KEY);
      if (saved === "cash" || saved === "card") {
        requestAnimationFrame(() => setPaymentMethodState(saved));
      }
    } catch {}
  }, []);
  // Persist on change only (in the setter, not an effect) so the
  // initial "cash" state can never overwrite a saved choice.
  const setPaymentMethod = (value) => {
    setPaymentMethodState(value);
    try {
      localStorage.setItem(PAYMENT_STORAGE_KEY, value);
    } catch {}
  };

  // Delivery address (mandatory for WhatsApp orders): free-form —
  // name, full address details, optional note. No district list and
  // no minimum order (owner ruling 2026-12-02). The form is stored
  // on the device only with the remember-address opt-in below and
  // expires after 90 days. No phone field: the order arrives from
  // the customer's own WhatsApp, so the branch already has the number.
  const EMPTY_ADDRESS = { name: "", address: "", note: "" };
  const [address, setAddressState] = useState(EMPTY_ADDRESS);
  // Address persistence is opt-in only, with a 90-day expiry (see
  // addressStorage). Default off; a valid saved copy turns it on.
  const [rememberAddress, setRememberAddress] = useState(false);
  const rememberAddressRef = useRef(false);
  const [orderAttempted, setOrderAttempted] = useState(false);
  // "Add my location to the order" opt-in: OFF by default and never
  // persisted — sharing a live pin is a per-order consent.
  const [addLocation, setAddLocation] = useState(false);
  // Background position cache for the location opt-in (see
  // startPositionCapture): filled from the moment the opt-in is on,
  // read — never awaited — at send time.
  const positionCacheRef = useRef(null);
  const capturingRef = useRef(false);
  const formSectionRef = useRef(null);
  const nameInputRef = useRef(null);
  const addressInputRef = useRef(null);
  const branchSectionRef = useRef(null);

  useEffect(() => {
    try {
      const saved = parseSavedAddress(
        localStorage.getItem(ADDRESS_STORAGE_KEY)
      );
      if (saved) {
        rememberAddressRef.current = true;
        requestAnimationFrame(() => {
          setAddressState(saved.address);
          setRememberAddress(true);
        });
      } else {
        // Expired or pre-consent copy: delete it, never prefill.
        localStorage.removeItem(ADDRESS_STORAGE_KEY);
      }
    } catch {}
  }, []);

  // Keep the background position capture warm while the drawer is
  // open with the opt-in on (the toggle's onChange starts it too).
  useEffect(() => {
    if (isCartOpen && addLocation) {
      startPositionCapture(positionCacheRef, capturingRef);
    }
  }, [isCartOpen, addLocation]);

  // Persist in the setter (same pattern as the payment method) so the
  // initial empty state can never overwrite a saved address on mount.
  const setAddress = (patch) => {
    setAddressState((prev) => {
      const next = { ...prev, ...patch };
      // Persist only under the explicit remember-address opt-in;
      // typing alone never stores personal data on the device.
      try {
        const serialized = serializeAddress(next, rememberAddressRef.current);
        if (serialized) localStorage.setItem(ADDRESS_STORAGE_KEY, serialized);
      } catch {}
      return next;
    });
  };

  const toggleRememberAddress = (checked) => {
    rememberAddressRef.current = checked;
    setRememberAddress(checked);
    try {
      if (checked) {
        const serialized = serializeAddress(address, true);
        if (serialized) localStorage.setItem(ADDRESS_STORAGE_KEY, serialized);
      } else {
        localStorage.removeItem(ADDRESS_STORAGE_KEY);
      }
    } catch {}
  };

  // "Use my location" autofill states — same pattern as Kardeşler:
  // a spinner while the fix + reverse geocode run, a quiet inline
  // note afterwards ("filled" = check the prefilled address,
  // "failed" = type it manually), and a "detected" ring on the
  // address field the autofill wrote, cleared when the customer
  // edits that field.
  const [locating, setLocating] = useState(false);
  const [locationNote, setLocationNote] = useState(null);
  const [addressDetected, setAddressDetected] = useState(false);

  // Manual edits go through here: any edit dismisses the location
  // note, and editing the address field clears its detected ring —
  // the customer has verified/replaced the value themselves. (The
  // autofill calls setAddress directly, then sets note + ring.)
  const editAddress = (patch) => {
    setLocationNote(null);
    if ("address" in patch) setAddressDetected(false);
    setAddress(patch);
  };

  // "Use my location" autofill: one tap → accuracy-gated position
  // (see captureAccuratePosition) → Nominatim reverse geocode in
  // geocodejson format → compose the free-form address line
  // (street + number, mahalle, ilçe, city). The composed line only
  // fills an EMPTY address field — never overwrite typed text.
  // Denial, timeout or a geocode error only shows the quiet note
  // and leaves the form untouched.
  const handleUseMyLocation = async () => {
    if (locating) return;
    setLocating(true);
    setLocationNote(null);
    const fix = await captureAccuratePosition();
    if (!fix) {
      setLocating(false);
      setLocationNote("failed");
      return;
    }
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=geocodejson&lat=${fix.latitude}&lon=${fix.longitude}&zoom=18`,
        { headers: { "Accept-Language": "tr" } }
      );
      if (!res.ok) throw new Error("reverse geocode failed");
      const data = await res.json();
      const g = data?.features?.[0]?.properties?.geocoding || {};
      const admin = g.admin || {};
      const streetLine = [g.street, g.housenumber ? `No:${g.housenumber}` : ""]
        .filter(Boolean)
        .join(" ");
      const mahalle = admin.level8 || g.district || g.suburb || g.neighbourhood || g.quarter || "";
      const ilce = admin.level6 || g.city || g.county || "";
      const city = g.state || admin.level4 || "";
      const composed = [streetLine, mahalle, [ilce, city].filter(Boolean).join("/")]
        .filter(Boolean)
        .join(", ");
      if (!composed) throw new Error("empty geocode result");
      if (!address.address.trim()) {
        setAddress({ address: composed });
        setAddressDetected(true);
        setLocationNote("filled");
      }
    } catch {
      setLocationNote("failed");
    } finally {
      setLocating(false);
    }
  };

  // begin_checkout: once per drawer opening with items, carrying the
  // same TRY order value the WhatsApp click will report. Closing the
  // drawer re-arms it; re-renders and quantity edits never re-fire.
  const checkoutTrackedRef = useRef(false);
  useEffect(() => {
    if (!isCartOpen) {
      checkoutTrackedRef.current = false;
      return;
    }
    if (checkoutTrackedRef.current || cart.length === 0) return;
    checkoutTrackedRef.current = true;
    trackEvent(
      "begin_checkout",
      orderValueParams({
        cart,
        discount,
        branch: orderBranch,
        language: lang,
        getName: (id) =>
          ORDER_ITEMS_BY_ID[id]?.name.tr || menuTr?.items?.[id]?.name || id,
        getPrice: (item) => getLivePrice(ORDER_ITEMS_BY_ID[item.id] || item),
      })
    );
    // discount/cart/lang are read at open time on purpose.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCartOpen, cart.length > 0]);

  const addressErrors = {
    name: !address.name.trim(),
    address: !address.address.trim(),
  };
  const addressComplete = !addressErrors.name && !addressErrors.address;
  const branchMissing = !orderBranch;

  // WhatsApp checkout: structured, always-Turkish order message built
  // from the cart with the order data's ₺ prices, routed to the
  // chosen branch's WhatsApp number. Null while prices load, if the
  // branch is unchosen, or if any price is unavailable — in those
  // cases the button stays disabled instead of sending a broken order.
  // The args are kept in one object so the location opt-in can rebuild
  // the identical message with a maps link appended at send time.
  const waOrderArgs = {
    cart,
    getItemName: (id) =>
      ORDER_ITEMS_BY_ID[id]?.name.tr || menuTr?.items?.[id]?.name || id,
    getPrice: (item) => getLivePrice(ORDER_ITEMS_BY_ID[item.id] || item),
    branch: orderBranch,
    paymentMethod,
    delivery: {
      name: address.name.trim(),
      address: address.address.trim(),
      note: address.note.trim(),
    },
    langLabel: LANG_NAMES_TR[lang] || lang,
  };
  const whatsappUrl = pricesLoading ? null : buildWhatsAppOrderUrl(waOrderArgs);

  // A failed order attempt takes the customer to the problem: branch
  // picker first (it sits above the form), then the first empty field.
  const revealProblem = () => {
    if (branchMissing) {
      branchSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    formSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => {
      if (addressErrors.name) nameInputRef.current?.focus({ preventScroll: true });
      else if (addressErrors.address) addressInputRef.current?.focus({ preventScroll: true });
    }, 400);
  };

  const handleOrderClick = (e) => {
    if (branchMissing || !addressComplete) {
      e.preventDefault();
      setOrderAttempted(true);
      revealProblem();
      return;
    }
    trackEvent("whatsapp_order_click", {
      event_category: "order",
      event_label: "cart_drawer_checkout",
      ...orderValueParams({
        cart,
        discount,
        branch: orderBranch,
        language: lang,
        getName: (id) =>
          ORDER_ITEMS_BY_ID[id]?.name.tr || menuTr?.items?.[id]?.name || id,
        getPrice: (item) => getLivePrice(ORDER_ITEMS_BY_ID[item.id] || item),
      }),
    });
    // Location opt-in: the position was captured in the BACKGROUND
    // when the opt-in was switched on, so sending never waits for
    // GPS and never opens a blank tab. A cached fix is attached by
    // navigating this tab straight to the with-location URL; with
    // no fix ready, the anchor's default navigation sends the plain
    // order immediately — the pin is a bonus, never a blocker.
    if (addLocation) {
      const fix = positionCacheRef.current;
      if (fix) {
        e.preventDefault();
        const url = buildWhatsAppOrderUrl({
          ...waOrderArgs,
          location: { lat: fix.latitude, lng: fix.longitude },
        });
        window.location.href = url || whatsappUrl;
      }
    }
  };

  const inputClass = (hasError) =>
    `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#2E3B44] placeholder:text-[#53636E]/70 outline-none transition-colors focus:border-[#0C96DF] ${
      hasError ? "border-[#D15015]" : "border-[#D6EBF5]"
    }`;

  const isMounted = useMounted();
  if (!isMounted) return null;

  return (
    <>
      {/* Warm up the WhatsApp endpoint so the order tap skips the
          DNS/TLS round trip (React hoists this to <head>). */}
      <link rel="preconnect" href="https://api.whatsapp.com" />
      {/* ═══════════════════════════════════════════
          FLOATING BASKET PILL (Sepetim / سلتي)
          Always visible above the fixed bottom wave ribbon (`bottom-16`)
          ═══════════════════════════════════════════ */}
      {!isCartOpen && cartCount > 0 && (
        <button
          onClick={() => setIsCartOpen(true)}
          className={`fixed bottom-16 ${
            isRTL ? "left-4 sm:left-6" : "right-4 sm:right-6"
          } z-[99990] flex items-center gap-2.5 bg-[#06384E] text-white ps-3 pe-4 py-2 rounded-2xl shadow-[0_10px_28px_rgba(8,42,58,0.45)] hover:scale-103 active:scale-95 transition-all duration-200 border-2 border-[#D6EBF5] cursor-pointer group ${
            cartPulse ? "animate-bounce" : ""
          }`}
          aria-label={listTitle}
        >
          {/* Azure Icon Box with Count Badge */}
          <div className="relative w-9 h-9 rounded-xl bg-[#0C96DF] flex items-center justify-center text-white shadow-xs shrink-0 group-hover:bg-[#0C96DF] transition-colors">
            <ShoppingBag size={18} />
            <span className="absolute -top-1.5 -end-1.5 min-w-[19px] h-[19px] px-1 rounded-full bg-[#F4F9FB] text-[#2E3B44] text-[10px] font-black flex items-center justify-center border border-[#2E3B44] shadow-2xs">
              {cartCount}
            </span>
          </div>

          {/* Label + Live Total */}
          <div className="flex flex-col items-start text-start leading-tight">
            <span
              className="font-extrabold text-xs sm:text-[13px] text-[#F4F9FB] tracking-wide"
              style={{ fontFamily: "var(--font-cairo)" }}
            >
              {listTitle}
            </span>
            {cartCount > 0 && cartTotal != null ? (
              <span
                className="text-xs font-black text-[#D6EBF5]"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {convertPrice(discount.payableTRY)} {symbol}
              </span>
            ) : (
              <span className="text-[10px] font-semibold text-[#D6EBF5]/85">
                {lang === "ar" ? "أضف أطباقك" : "Liste Oluştur"}
              </span>
            )}
          </div>
        </button>
      )}

      {/* ═══════════════════════════════════════════
          BASKET DRAWER (Bottom Sheet on Mobile / Side Drawer on Desktop)
          ═══════════════════════════════════════════ */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-[99998] flex items-end sm:items-stretch sm:justify-end bg-[#082A3A]/80 backdrop-blur-sm modal-overlay"
          onClick={() => setIsCartOpen(false)}
        >
          <div
            dir={isRTL ? "rtl" : "ltr"}
            className="bg-[#E7F3F9] w-full sm:max-w-md sm:h-full max-h-[90vh] sm:max-h-full rounded-t-3xl sm:rounded-none overflow-hidden flex flex-col shadow-2xl relative border-t-2 sm:border-t-0 sm:border-s-2 border-[#D6EBF5]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Coastal Navy Drawer Header */}
            <div className="relative bg-[#06384E] text-white px-5 py-4 shrink-0 flex items-center justify-between border-b border-[#D6EBF5]/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0C96DF] flex items-center justify-center text-white shadow-sm">
                  <ShoppingBag size={20} />
                </div>
                <div className="text-start">
                  <h2
                    className="text-lg font-black text-white leading-none"
                    style={{ fontFamily: "var(--font-cairo)" }}
                  >
                    {listTitle} ({cartCount})
                  </h2>
                  <span className="text-[11px] font-bold text-[#D6EBF5] mt-1 block">
                    Ulaş Balıkçılık • Cihangir &amp; Maslak 1453
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsCartOpen(false)}
                aria-label={t?.aria?.closeBasket || "Sepeti kapat"}
                className="w-9 h-9 rounded-xl bg-white/10 border border-white/25 flex items-center justify-center text-white hover:bg-[#0C96DF] hover:border-[#0C96DF] transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Body: Branch → Items → Delivery Form */}
            <div className="flex-1 overflow-y-auto no-scrollbar">
              {offerText && (
                <div className="px-3.5 sm:px-4 pt-3.5">
                  <p className="rounded-2xl border border-[#25D366]/50 bg-white px-3.5 py-3 text-xs font-extrabold leading-relaxed text-[#14532D]">
                    {offerText}
                  </p>
                </div>
              )}
              {/* Branch Selector — the customer chooses the branch
                  first; the choice routes the WhatsApp order and can
                  be changed any time before sending (the cart is
                  never cleared by switching). */}
              <div ref={branchSectionRef} className="px-3.5 sm:px-4 pt-3.5">
                <p
                  className="text-xs font-black text-[#2E3B44] mb-2 flex items-center gap-1.5"
                  style={{ fontFamily: "var(--font-cairo)" }}
                >
                  <MapPin size={14} className="text-[#0C96DF]" />
                  {ui.chooseBranch || "Şubenizi Seçin"}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {BRANCHES.map((b) => {
                    const selected = orderBranch === b.id;
                    return (
                      <button
                        key={b.id}
                        onClick={() => setOrderBranch(b.id)}
                        aria-pressed={selected}
                        className={`py-2.5 px-3 rounded-xl border text-sm font-extrabold transition-colors cursor-pointer ${
                          selected
                            ? "bg-[#0C96DF] border-[#0C96DF] text-white"
                            : "bg-white border-[#D6EBF5] text-[#2E3B44] hover:border-[#0C96DF]"
                        }`}
                        style={{ fontFamily: "var(--font-cairo)" }}
                      >
                        {b.label}
                      </button>
                    );
                  })}
                </div>
                {orderAttempted && branchMissing && (
                  <p className="mt-2 text-[11px] font-bold text-[#D15015] flex items-center gap-1">
                    <AlertCircle size={13} />
                    {ui.branchRequired || "Sipariş için önce şubenizi seçin"}
                  </p>
                )}
              </div>

              {/* Basket Items List */}
              <div className="px-3.5 sm:px-4 py-3.5 space-y-2.5">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center bg-[#F4F9FB] rounded-2xl border border-[#D6EBF5] p-6">
                    <div className="w-16 h-16 rounded-full bg-[#E7F3F9] border border-[#D6EBF5] flex items-center justify-center mb-3">
                      <Utensils size={26} className="text-[#0C96DF]" />
                    </div>
                    <p className="text-[#2E3B44] font-extrabold text-sm mb-1">
                      {labels.empty || (lang === "ar" ? "سلتك فارغة حالياً" : "Sepetiniz şu an boş")}
                    </p>
                    <p className="text-xs text-[#53636E]">
                      {lang === "ar"
                        ? "أضف أطباقك المفضلة من القائمة باستخدام زر (+)"
                        : "Menüden (+) butonuna dokunarak lezzetleri ekleyebilirsiniz."}
                    </p>
                  </div>
                ) : (
                  cart.map((item) => {
                    const orderItem = ORDER_ITEMS_BY_ID[item.id];
                    const name = menuTr?.items?.[item.id]?.name || orderItem?.name?.tr || item.id;
                    const unitPrice = getLivePrice(orderItem || item);
                    const itemSubtotal = unitPrice != null ? unitPrice * item.qty : null;
                    const image = orderItem?.image || item.image;

                    return (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-[#D6EBF5]"
                      >
                        {/* Dish Thumbnail / Category Plate */}
                        {image ? (
                          <div className="w-13 h-13 rounded-xl overflow-hidden shrink-0 relative bg-white border border-[#D6EBF5]">
                            <Image
                              src={image}
                              alt={name}
                              fill
                              style={{ objectFit: "cover" }}
                              sizes="52px"
                            />
                          </div>
                        ) : (
                          <div className="w-13 h-13 rounded-xl bg-[#06384E] border border-[#D6EBF5] flex flex-col items-center justify-center shrink-0 text-[#F4F9FB]">
                            <CategoryIcon
                              id={orderItem?.categoryId || item.category || "izgaralar"}
                              size={22}
                              className="text-[#F4F9FB]"
                            />
                          </div>
                        )}

                        {/* Dish Name, Portion & Price */}
                        <div className="flex-1 min-w-0 text-start">
                          <p
                            className="text-sm font-black text-[#2E3B44] truncate"
                            style={{ fontFamily: "var(--font-cairo)" }}
                          >
                            {name}
                          </p>
                          {orderItem?.portion && (
                            <span className="text-[10px] font-semibold text-[#53636E]">
                              {orderItem.portion}
                            </span>
                          )}

                          <div className="mt-1 flex items-center gap-2">
                            {pricesLoading && itemSubtotal == null ? (
                              <span className="text-[11px] text-[#0C96DF] animate-pulse">...</span>
                            ) : itemSubtotal == null ? (
                              <span className="inline-flex px-2 py-0.5 rounded-md bg-[#D6EBF5] text-[#D15015] text-[11px] font-black">
                                — {symbol}
                              </span>
                            ) : (
                              <span
                                className="inline-flex px-2.5 py-0.5 rounded-md bg-[#D6EBF5] text-[#D15015] text-xs font-black"
                                style={{ fontFamily: "var(--font-inter)" }}
                              >
                                {convertPrice(itemSubtotal)} {symbol}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Quantity Stepper (`- qty +`) */}
                        <div className="flex items-center gap-1.5 shrink-0 bg-white rounded-xl p-1 border border-[#D6EBF5] shadow-2xs">
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="w-7 h-7 rounded-lg bg-[#F4F9FB] flex items-center justify-center text-[#2E3B44] hover:bg-[#0C96DF] hover:text-white transition-colors cursor-pointer"
                            aria-label={t?.aria?.decreaseQuantity || "Adedi azalt"}
                          >
                            {item.qty === 1 ? <Trash2 size={13} /> : <Minus size={13} />}
                          </button>
                          <span className="w-5 text-center text-xs font-black text-[#2E3B44]">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => addToCart(orderItem || item)}
                            className="w-7 h-7 rounded-lg bg-[#0C96DF] flex items-center justify-center text-white hover:bg-[#104760] transition-colors cursor-pointer"
                            aria-label={t?.aria?.increaseQuantity || "Adedi artır"}
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Delivery Form (only meaningful with items in the cart) —
                  a white section card directly under the items, like
                  Kardeşler: header, "Use my location" autofill, then
                  the fields. The saved address loads prefilled, so a
                  returning customer can send without touching it. */}
              {cart.length > 0 && (
                <div ref={formSectionRef} className="px-3.5 sm:px-4 pb-4">
                  <div className="bg-white rounded-2xl border border-[#D6EBF5] p-3.5 space-y-3">
                  <p
                    className="text-xs font-black text-[#2E3B44] flex items-center gap-1.5"
                    style={{ fontFamily: "var(--font-cairo)" }}
                  >
                    <PiFishSimpleDuotone size={15} className="text-[#0C96DF]" />
                    {ui.deliveryTitle || "Teslimat Bilgileri"}
                  </p>

                  {/* "Use my location" autofill — one tap fills the
                      address field from the device position. */}
                  <div>
                    <button
                      type="button"
                      onClick={handleUseMyLocation}
                      disabled={locating}
                      className="w-full py-2.5 px-3 rounded-xl border border-[#0C96DF] text-[#0C96DF] text-xs font-extrabold flex items-center justify-center gap-1.5 bg-white hover:bg-[#E7F3F9] transition-colors cursor-pointer disabled:opacity-60"
                      style={{ fontFamily: "var(--font-cairo)" }}
                    >
                      {locating ? (
                        <Loader2 size={15} className="animate-spin shrink-0" />
                      ) : (
                        <CurrentLocation size={15} className="shrink-0" />
                      )}
                      {locating ? ui.locating || "Konum alınıyor…" : ui.useMyLocation || "Konumumu Kullan"}
                    </button>
                    {locationNote === "filled" && (
                      <p className="mt-1.5 text-[11px] font-bold text-emerald-700">
                        {ui.locationFilled || "Adres konumunuzdan dolduruldu — lütfen kontrol edin"}
                      </p>
                    )}
                    {locationNote === "failed" && (
                      <p className="mt-1.5 text-[11px] font-bold text-[#D15015]">
                        {ui.locationFailed || "Konum alınamadı — adresi elle yazabilirsiniz"}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#53636E] mb-1">
                      {ui.nameLabel || "Adınız Soyadınız"}
                    </label>
                    <input
                      ref={nameInputRef}
                      type="text"
                      value={address.name}
                      onChange={(e) => editAddress({ name: e.target.value })}
                      placeholder={ui.namePlaceholder || ""}
                      className={inputClass(orderAttempted && addressErrors.name)}
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#53636E] mb-1">
                      {ui.addressLabel || "Teslimat Adresi"}
                    </label>
                    <textarea
                      ref={addressInputRef}
                      value={address.address}
                      onChange={(e) => editAddress({ address: e.target.value })}
                      placeholder={ui.addressPlaceholder || ""}
                      rows={3}
                      className={`${inputClass(orderAttempted && addressErrors.address)} resize-none ${
                        addressDetected ? "ring-2 ring-[#0C96DF]/60 border-[#0C96DF]" : ""
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#53636E] mb-1">
                      {ui.noteLabel || "Sipariş Notu (isteğe bağlı)"}
                    </label>
                    <input
                      type="text"
                      value={address.note}
                      onChange={(e) => editAddress({ note: e.target.value })}
                      placeholder={ui.notePlaceholder || ""}
                      className={inputClass(false)}
                    />
                  </div>

                  {/* Remember-address opt-in: the only path that stores
                      the address on this device, for 90 days. */}
                  <label className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F4F9FB] border border-[#D6EBF5] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberAddress}
                      onChange={(e) => toggleRememberAddress(e.target.checked)}
                      className="w-4 h-4 accent-[#0C96DF]"
                    />
                    <span className="text-xs font-bold text-[#2E3B44]">
                      {ui.rememberAddress ||
                        "Adresimi bu cihazda 90 gün hatırla"}
                    </span>
                  </label>

                  {/* Payment Method — both options are paid at the door */}
                  <div>
                    <label className="block text-[11px] font-bold text-[#53636E] mb-1">
                      {ui.paymentLabel || "Ödeme Yöntemi"}
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setPaymentMethod("cash")}
                        aria-pressed={paymentMethod === "cash"}
                        className={`py-2.5 px-3 rounded-xl border text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                          paymentMethod === "cash"
                            ? "bg-[#06384E] border-[#06384E] text-white"
                            : "bg-white border-[#D6EBF5] text-[#2E3B44] hover:border-[#0C96DF]"
                        }`}
                      >
                        <Cash size={15} />
                        {ui.payCash || "Kapıda Nakit"}
                      </button>
                      <button
                        onClick={() => setPaymentMethod("card")}
                        aria-pressed={paymentMethod === "card"}
                        className={`py-2.5 px-3 rounded-xl border text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                          paymentMethod === "card"
                            ? "bg-[#06384E] border-[#06384E] text-white"
                            : "bg-white border-[#D6EBF5] text-[#2E3B44] hover:border-[#0C96DF]"
                        }`}
                      >
                        <CreditCard size={15} />
                        {ui.payCard || "Kapıda Kart"}
                      </button>
                    </div>
                  </div>

                  {/* Location Opt-In */}
                  <label className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F4F9FB] border border-[#D6EBF5] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={addLocation}
                      onChange={(e) => {
                        setAddLocation(e.target.checked);
                        if (e.target.checked) {
                          startPositionCapture(positionCacheRef, capturingRef);
                        }
                      }}
                      className="w-4 h-4 accent-[#0C96DF]"
                    />
                    <CurrentLocation size={16} className="text-[#0C96DF] shrink-0" />
                    <span className="text-xs font-bold text-[#2E3B44]">
                      {ui.addLocation || "Konumumu siparişe ekle"}
                    </span>
                  </label>

                  {/* KVKK form notice: no checkbox, the order data
                      only leaves in the WhatsApp message the
                      customer chooses to send. */}
                  <p className="text-[11px] leading-relaxed text-[#53636E]">
                    {privacyCopy(lang).formNotice}{" "}
                    <a
                      href={lang === "tr" ? "/kvkk" : `/${lang}/kvkk`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#0773AC] underline underline-offset-2 hover:text-[#06384E]"
                    >
                      {privacyCopy(lang).formNoticeLink}
                    </a>
                    .
                  </p>
                  </div>
                </div>
              )}
            </div>

            {/* Basket Footer — Total & WhatsApp Order Action */}
            {cart.length > 0 && (
              <div className="px-4 py-4 border-t border-[#D6EBF5] bg-[#F4F9FB] space-y-2.5 shrink-0">
                {offerText && (
                  <p className="rounded-xl border border-[#25D366]/60 bg-white px-3.5 py-2.5 text-xs font-extrabold leading-relaxed text-[#14532D]">
                    {offerText}
                  </p>
                )}
                {/* Totals Box: subtotal, WhatsApp discount when the
                    payable total reaches the minimum, payable total.
                    Below the threshold it says exactly how much more
                    the basket needs before the discount. */}
                <div className="rounded-xl bg-[#D6EBF5] border border-[#90C6DF] px-3.5 py-2.5 space-y-1.5">
                  {discount && (
                    <div
                      role="progressbar"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={Math.min(100, Math.round((discount.subtotalTRY / discount.minimumSubtotalTRY) * 100))}
                      aria-label={offerText}
                      className="h-2 overflow-hidden rounded-full bg-white"
                    >
                      <div
                        className="h-full rounded-full bg-[#25D366] transition-all duration-300"
                        style={{ width: `${Math.min(100, (discount.subtotalTRY / discount.minimumSubtotalTRY) * 100)}%` }}
                      />
                    </div>
                  )}
                  {discount?.qualifies ? (
                    <>
                      <div className="flex items-center justify-between text-xs font-bold text-[#2E3B44]">
                        <span>{ui.subtotal || "Ara Toplam"}</span>
                        <span style={{ fontFamily: "var(--font-inter)" }}>
                          {convertPrice(discount.subtotalTRY)} {symbol}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs font-extrabold text-[#14532D]">
                        <span>
                          {(ui.whatsappDiscount || "WhatsApp İndirimi")} (%
                          {discount.percent})
                        </span>
                        <span style={{ fontFamily: "var(--font-inter)" }}>
                          -{convertPrice(discount.discountTRY)} {symbol}
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-t border-[#90C6DF] pt-1.5">
                        <span className="text-xs sm:text-sm font-extrabold text-[#2E3B44]">
                          {ui.payableTotal || "Ödenecek Toplam"}
                        </span>
                        <span
                          className="text-base sm:text-lg font-black text-[#D15015]"
                          style={{ fontFamily: "var(--font-inter)" }}
                        >
                          {convertPrice(discount.payableTRY)} {symbol}
                        </span>
                      </div>
                      <p className="text-[11px] font-bold text-[#14532D]">
                        {ui.whatsappDiscountApplied}
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm font-extrabold text-[#2E3B44]">
                          {t.estimatedTotal || labels.total || "Tahmini Toplam:"}
                        </span>
                        <span
                          className="text-base sm:text-lg font-black text-[#D15015]"
                          style={{ fontFamily: "var(--font-inter)" }}
                        >
                          {cartTotal != null ? (
                            <>
                              {convertPrice(cartTotal)} {symbol}
                            </>
                          ) : (
                            `— ${symbol}`
                          )}
                        </span>
                      </div>
                      {discount && remainingParts.length > 1 && (
                        <p className="text-[11px] font-bold leading-relaxed text-[#14532D]">
                          {remainingParts[0]}
                          <span style={{ fontFamily: "var(--font-inter)" }}>
                            {convertPrice(discount.remainingSubtotalTRY)}{" "}
                            {symbol}
                          </span>
                          {remainingParts[1]}
                        </p>
                      )}
                    </>
                  )}
                </div>

                {/* WhatsApp Order Button — the label itself says what
                    is missing (branch / address) until the order is
                    ready. Same-tab navigation on purpose: the tap
                    hands off to the WhatsApp app, and a popup tab
                    only adds a blank-tab wait. */}
                <a
                  href={whatsappUrl || "#"}
                  onClick={handleOrderClick}
                  aria-disabled={!whatsappUrl}
                  className={`w-full py-3.5 px-4 rounded-xl font-extrabold text-sm tracking-wide flex items-center justify-center gap-2.5 transition-colors shadow-sm ${
                    whatsappUrl
                      ? "bg-[#25D366] hover:bg-[#1EB856] text-white"
                      : "bg-[#25D366]/50 text-white cursor-pointer"
                  }`}
                  style={{ fontFamily: "var(--font-cairo)" }}
                >
                  <WhatsAppIcon size={20} />
                  <span>
                    {branchMissing
                      ? ui.branchRequired || "Sipariş için önce şubenizi seçin"
                      : !addressComplete
                      ? ui.addAddressFirst || "Önce adres bilgilerinizi ekleyin"
                      : ui.sendWhatsApp || "WhatsApp ile Sipariş Ver"}
                  </span>
                </a>

                {/* Clear Basket Action */}
                <div className="flex items-center justify-between pt-1 px-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#53636E]">
                    <FishLineArt className="w-5 h-2.5 text-[#0C96DF]" />
                    <span>Ulaş Balıkçılık</span>
                  </div>
                  <button
                    onClick={clearCart}
                    className="inline-flex items-center gap-1 text-xs text-[#0C96DF] font-extrabold hover:underline cursor-pointer"
                  >
                    <Trash2 size={13} />
                    <span>{labels.clear || "Sepeti Temizle"}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

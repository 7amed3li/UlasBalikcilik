"use client";

import React from "react";
import Image from "next/image";
import {
  TbPlus as Plus,
  TbMinus as Minus,
  TbTrash as Trash2,
  TbMapPin as MapPin,
  TbCheck as Check,
} from "react-icons/tb";
import { useAppContext } from "../context/AppContext";
import { useMounted } from "../hooks/useMounted";
import {
  ORDER_CATEGORIES,
  ORDER_ITEMS,
  getOrderItemName,
  getOrderCategoryName,
} from "../data/orderMenu";
import { ULAS_CONFIG } from "../data/ulasConfig";
import { formatWhatsAppDiscountOffer } from "../lib/whatsappDiscount";
import { CategoryIcon } from "./BrandIcons";

const BRANCH_CARDS = [
  { id: "cihangir", label: "Cihangir", configKey: "cihangir" },
  { id: "maslak", label: "Maslak 1453", configKey: "maslak" },
];

export default function OrderMenu() {
  const {
    t,
    menuT,
    lang,
    cart,
    addToCart,
    removeFromCart,
    getItemQuantity,
    getLivePrice,
    convertPrice,
    getCurrencySymbol,
    setIsCartOpen,
    orderBranch,
    setOrderBranch,
  } = useAppContext();

  const ui = t.orderUi || {};
  const symbol = getCurrencySymbol();
  const isMounted = useMounted();

  if (!isMounted) return null;

  return (
    <main className="bg-[#F4F9FB] pt-24 sm:pt-28 pb-36">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Page Head — editorial, no badges */}
        <p className="font-mono text-[11px] tracking-widest text-[#0C96DF] font-bold">
          01 / {ui.chooseBranch || "Şubenizi Seçin"}
        </p>
        {/* Visible heading; the single semantic H1 is server-rendered
            sr-only in the siparis page so crawlers see it before mount. */}
        <p
          aria-hidden="true"
          className="text-3xl sm:text-4xl font-black text-[#06384E] mt-2 leading-tight"
          style={{ fontFamily: "var(--font-cairo)", textWrap: "balance" }}
        >
          {ui.pageTitle || "Online Sipariş"}
        </p>
        <p className="text-sm text-[#53636E] mt-2 max-w-[65ch]" style={{ textWrap: "pretty" }}>
          {ui.pageIntro ||
            "Şubenizi seçin, yemeklerinizi ekleyin ve siparişinizi WhatsApp üzerinden gönderin."}
        </p>
        {ui.whatsappDiscountOffer && (
          <p className="mt-4 rounded-2xl border border-[#25D366]/50 bg-white px-4 py-3 text-sm font-extrabold leading-relaxed text-[#14532D]">
            {formatWhatsAppDiscountOffer(ui.whatsappDiscountOffer, lang)}
          </p>
        )}

        {/* Branch Choice — the customer picks the branch first; the
            choice routes the WhatsApp order (AppContext). Switching
            branches never clears the cart. */}
        <div className="grid sm:grid-cols-2 gap-3 mt-6">
          {BRANCH_CARDS.map((b) => {
            const selected = orderBranch === b.id;
            const branch = ULAS_CONFIG.branches[b.configKey];
            return (
              <button
                key={b.id}
                onClick={() => setOrderBranch(b.id)}
                aria-pressed={selected}
                className={`text-start p-4 rounded-2xl border-2 transition-colors cursor-pointer ${
                  selected
                    ? "bg-[#E7F3F9] border-[#0C96DF]"
                    : "bg-white border-[#D6EBF5] hover:border-[#90C6DF]"
                }`}
              >
                <span className="flex items-center justify-between">
                  <span
                    className="text-base font-black text-[#06384E]"
                    style={{ fontFamily: "var(--font-cairo)" }}
                  >
                    {b.label}
                  </span>
                  {selected ? (
                    <span className="w-6 h-6 rounded-full bg-[#0C96DF] text-white flex items-center justify-center">
                      <Check size={14} />
                    </span>
                  ) : (
                    <MapPin size={18} className="text-[#90C6DF]" />
                  )}
                </span>
                <span className="block text-xs text-[#53636E] mt-1.5 leading-relaxed">
                  {branch?.address}
                </span>
              </button>
            );
          })}
        </div>

        {/* Category Anchors */}
        <p className="font-mono text-[11px] tracking-widest text-[#0C96DF] font-bold mt-10">
          02 / {t.menu || "Menü"}
        </p>
        <nav className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3 border-b border-[#D6EBF5] pb-3">
          {ORDER_CATEGORIES.map((cat) => (
            <a
              key={cat.id}
              href={`#order-cat-${cat.id}`}
              className="text-[13px] font-bold text-[#2E3B44] hover:text-[#0C96DF] transition-colors"
            >
              {getOrderCategoryName(cat, lang)}
            </a>
          ))}
        </nav>

        {/* Category Sections — editorial rows separated by hairlines */}
        {ORDER_CATEGORIES.map((cat) => {
          const items = ORDER_ITEMS.filter((i) => i.categoryId === cat.id);
          if (items.length === 0) return null;
          return (
            <section key={cat.id} id={`order-cat-${cat.id}`} className="mt-10 scroll-mt-28">
              <div className="flex items-baseline justify-between border-b-2 border-[#06384E] pb-2">
                <h2
                  className="text-xl font-black text-[#06384E]"
                  style={{ fontFamily: "var(--font-cairo)" }}
                >
                  {getOrderCategoryName(cat, lang)}
                </h2>
                <span className="font-mono text-[11px] text-[#53636E]">
                  {items.length} {t.heroItemsText || "çeşit"}
                </span>
              </div>

              <div>
                {items.map((item) => {
                  const name = getOrderItemName(
                    item,
                    lang,
                    menuT,
                    menuT
                  );
                  const qty = getItemQuantity(item.id);
                  return (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 py-3 border-b border-[#D6EBF5]"
                    >
                      {item.image ? (
                        <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 relative bg-white border border-[#D6EBF5]">
                          <Image
                            src={item.image}
                            alt={name}
                            fill
                            style={{ objectFit: "cover" }}
                            sizes="56px"
                          />
                        </div>
                      ) : (
                        <div className="w-14 h-14 rounded-xl bg-[#06384E] flex items-center justify-center shrink-0 text-[#F4F9FB]">
                          <CategoryIcon id={item.categoryId} size={22} />
                        </div>
                      )}

                      <div className="flex-1 min-w-0 text-start">
                        <p
                          className="text-sm font-black text-[#2E3B44] leading-snug"
                          style={{ fontFamily: "var(--font-cairo)" }}
                        >
                          {name}
                        </p>
                        {item.portion && (
                          <span className="text-[11px] font-semibold text-[#53636E]">
                            {item.portion}
                          </span>
                        )}
                      </div>

                      <span
                        className="text-sm font-black text-[#D15015] whitespace-nowrap"
                        style={{ fontFamily: "var(--font-inter)", fontVariantNumeric: "tabular-nums" }}
                      >
                        {convertPrice(getLivePrice(item))} {symbol}
                      </span>

                      {qty === 0 ? (
                        <button
                          onClick={() => addToCart(item)}
                          aria-label={`${t.addToCart || "Sepete Ekle"}: ${name}`}
                          className="w-9 h-9 rounded-xl bg-[#0C96DF] text-white flex items-center justify-center hover:bg-[#104760] transition-colors cursor-pointer shrink-0"
                        >
                          <Plus size={17} />
                        </button>
                      ) : (
                        <div className="flex items-center gap-1.5 shrink-0 bg-white rounded-xl p-1 border border-[#D6EBF5]">
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="w-7 h-7 rounded-lg bg-[#F4F9FB] flex items-center justify-center text-[#2E3B44] hover:bg-[#0C96DF] hover:text-white transition-colors cursor-pointer"
                            aria-label={t?.aria?.decreaseQuantity || "Adedi azalt"}
                          >
                            {qty === 1 ? <Trash2 size={13} /> : <Minus size={13} />}
                          </button>
                          <span className="w-5 text-center text-xs font-black text-[#2E3B44]">
                            {qty}
                          </span>
                          <button
                            onClick={() => addToCart(item)}
                            className="w-7 h-7 rounded-lg bg-[#0C96DF] flex items-center justify-center text-white hover:bg-[#104760] transition-colors cursor-pointer"
                            aria-label={t?.aria?.increaseQuantity || "Adedi artır"}
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}

        {/* Open-the-cart action under the list */}
        {cart.length > 0 && (
          <button
            onClick={() => setIsCartOpen(true)}
            className="mt-10 w-full py-3.5 rounded-xl bg-[#06384E] text-white font-extrabold text-sm hover:bg-[#0C96DF] transition-colors cursor-pointer"
            style={{ fontFamily: "var(--font-cairo)" }}
          >
            {t.orderFlow?.yourOrder || "Siparişiniz"} ({cart.reduce((s, i) => s + i.qty, 0)})
          </button>
        )}
      </div>
    </main>
  );
}

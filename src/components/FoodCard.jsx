"use client";

import React, { useState } from "react";
import { createPortal } from "react-dom";
import { useAppContext } from "../context/AppContext";
import { useMounted } from "../hooks/useMounted";
import {
  TbX as X,
  TbZoomIn as MagnifyingGlassPlus,
  TbPlus as Plus,
  TbMinus as Minus,
  TbShare as ShareNetwork,
  TbCheck as Check,
  TbChevronRight as CaretRight,
} from "react-icons/tb";
import Image from "next/image";
import { CategoryIcon, FishLineArt } from "./BrandIcons";
import { FaAward, FaLeaf, FaPepperHot } from "react-icons/fa6";
import DishWhatsAppActions from "./DishWhatsAppActions";
import menuTr from "@/i18n/menu/tr.json";

function CartCounter({ item, compact = false }) {
  const { addToCart, removeFromCart, getItemQuantity, t } = useAppContext();
  const qty = getItemQuantity(item.id);

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(item);
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    removeFromCart(item.id);
  };

  if (qty === 0) {
    return (
      <button
        onClick={handleAdd}
        aria-label={t?.addToCart || "Listeme Ekle"}
        className={`flex items-center justify-center gap-1.5 rounded-xl bg-[#0773AC] text-white hover:bg-[#104760] active:scale-95 transition-all shadow-sm cursor-pointer ${compact ? "w-9 h-9" : "px-5 py-2.5 w-full max-w-[220px] font-bold text-sm"
          }`}
      >
        <Plus size={compact ? 18 : 20} weight="bold" />
        {!compact && <span>{t?.addToCart || "Listeme Ekle"}</span>}
      </button>
    );
  }

  return (
    <div
      className="flex items-center min-h-[36px] rounded-xl border border-[#90C6DF]/30 bg-[#E7F3F9] px-1 py-0.5 gap-1 shrink-0"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={handleRemove}
        aria-label={t?.aria?.decreaseQuantity || "Adedi azalt"}
        className="w-7 h-7 flex items-center justify-center rounded-lg bg-white text-[#2E3B44] hover:text-[#0C96DF] transition-colors shadow-2xs cursor-pointer"
      >
        <Minus size={13} weight="bold" />
      </button>
      <span key={qty} className="text-center font-extrabold text-[#2E3B44] w-5 text-xs">
        {qty}
      </span>
      <button
        onClick={handleAdd}
        aria-label={t?.aria?.increaseQuantity || "Adedi artır"}
        className="w-7 h-7 flex items-center justify-center rounded-lg bg-[#0773AC] text-white hover:bg-[#104760] transition-colors shadow-2xs cursor-pointer"
      >
        <Plus size={13} weight="bold" />
      </button>
    </div>
  );
}

export default function FoodCard({ item, categoryId = "izgaralar", isVertical = false, priority = false }) {
  const {
    menuT,
    t,
    convertPrice,
    getLivePrice,
    getCurrencySymbol,
    getItemQuantity,
    lang,
    pricesLoading,
  } = useAppContext();
  const isRTL = lang === "ar" || lang === "fa";
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFullscreenImage, setIsFullscreenImage] = useState(false);
  const isMounted = useMounted();
  const [isCopied, setIsCopied] = useState(false);

  // Dish names stay Turkish in every language; the description below
  // carries the page language.
  const name = menuTr?.items?.[item.id]?.name || item?.name?.tr || "Balık Ürünü";
  const description =
    menuT?.items?.[item.id]?.desc ||
    item?.description?.[lang] ||
    item?.description?.tr ||
    item?.description?.en ||
    "";

  const rawPrice = getLivePrice(item);
  const displayPrice = rawPrice !== null ? convertPrice(rawPrice) : null;
  const symbol = getCurrencySymbol();
  const qty = getItemQuantity(item.id);

  const placeholderLabel =
    lang === "ar"
      ? "مكان الصورة"
      : lang === "tr"
        ? "Görsel Alanı"
        : "Photo Slot";

  const handleCopyLink = async (e) => {
    e.stopPropagation();
    try {
      const baseUrl = window.location.origin;
      const dishUrl = lang === "tr" ? `/dish/${item.id}` : `/${lang}/dish/${item.id}`;
      await navigator.clipboard.writeText(`${baseUrl}${dishUrl}`);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy link:", err);
    }
  };

  return (
    <>
      {/* Card Layout matching `media_1794142386195_ac1f9251.jpg` */}
      <div
        id={item.id}
        dir={isRTL ? "rtl" : "ltr"}
        className={`group relative rounded-2xl bg-[#F4F9FB] border border-[#D6EBF5] shadow-sm hover:shadow-md hover:border-[#90C6DF]/50 overflow-hidden transition-all duration-200 flex ${isVertical ? "flex-col" : "flex-row"
          } items-stretch ${isVertical ? "h-auto" : "min-h-[136px]"} text-start`}
      >
        {/* Left Dish Image / Ceramic Plate Slot */}
        <div
          className={`${isVertical ? "w-full aspect-[4/3]" : "w-[136px] sm:w-[162px] shrink-0"
            } relative overflow-hidden bg-[#06384E] z-10 cursor-pointer flex flex-col items-center justify-center p-2.5`}
          onClick={() => setIsModalOpen(true)}
        >
          {item.image ? (
            <div className="absolute inset-0 bg-white group-hover:scale-105 transition-transform duration-500">
              <Image
                src={item.image}
                alt={name}
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 768px) 136px, 162px"
                priority={priority}
                fetchPriority={priority ? "high" : undefined}
              />
            </div>
          ) : (
            /* Ceramic Plate Illustration Slot matching Reference Concept */
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#F4F9FB]/95 border-2 border-[#104760] shadow-inner flex flex-col items-center justify-center p-2 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full rounded-full border border-dashed border-[#90C6DF]/40 flex flex-col items-center justify-center text-[#2E3B44]">
                <CategoryIcon id={categoryId} size={32} className="text-[#0C96DF]" />
                <span className="text-[8px] font-extrabold uppercase tracking-wider text-[#53636E] mt-0.5">
                  {placeholderLabel}
                </span>
              </div>
              {/* Lemon & Herb Garnish Dots on Plate Rim */}
              <span className="absolute top-2 end-2 w-3.5 h-3.5 rounded-full bg-[#EE7B3F] border border-white shadow-2xs" />
              <span className="absolute top-1.5 start-3 w-2.5 h-2.5 rounded-full bg-[#104760]/80" />
            </div>
          )}

          {/* Bottom-Left Tag Pill Over Image */}
          <div className="absolute bottom-2 start-2 z-20 flex flex-wrap gap-1 pointer-events-none">
            {item.tags?.includes("signature") ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[9px] uppercase tracking-wider text-white bg-[#06384E]/90 backdrop-blur-xs rounded-full font-extrabold border border-white/15 shadow-xs">
                <FaAward size={10} className="text-[#EE7B3F]" />
                <span>{t.signature || "ŞEFİN SEÇİMİ"}</span>
              </span>
            ) : item.tags?.includes("vegetarian") ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[9px] uppercase tracking-wider text-white bg-[#06384E]/90 backdrop-blur-xs rounded-full font-extrabold border border-white/15 shadow-xs">
                <FaLeaf size={10} className="text-[#0C96DF]" />
                <span>{t.vegetarian || "VEJETARYEN"}</span>
              </span>
            ) : item.tags?.includes("spicy") ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[9px] uppercase tracking-wider text-white bg-[#0773AC]/95 backdrop-blur-xs rounded-full font-extrabold border border-white/15 shadow-xs">
                <FaPepperHot size={10} className="text-white" />
                <span>{t.spicy || "ACILI"}</span>
              </span>
            ) : null}
          </div>
        </div>

        {/* Right Content Section matching `media_1794142386195_ac1f9251.jpg` */}
        <div
          dir={isRTL ? "rtl" : "ltr"}
          className="flex flex-col flex-grow p-3.5 sm:p-4 justify-between relative z-10 w-full min-w-0 bg-[#F4F9FB] text-start"
        >
          {/* Top Row: Sea-Glass Brush Price Pill on Left + Chevron on Right */}
          <div
            className="cursor-pointer flex-1 text-start flex flex-col"
            onClick={() => setIsModalOpen(true)}
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              {/* Sea-Glass Brush Price Badge */}
              <span
                className="inline-flex items-center px-3 py-0.5 rounded-md bg-[#E7F3F9] text-[#B23E0E] font-black text-xs sm:text-sm tracking-wide"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {pricesLoading && displayPrice == null ? (
                  <span className="animate-pulse">...</span>
                ) : displayPrice == null ? (
                  <span className="text-[#B23E0E]">- {symbol}</span>
                ) : (
                  <>
                    {displayPrice} {symbol}
                  </>
                )}
              </span>

              {/* Top-Right Chevron */}
              <CaretRight
                size={15}
                weight="bold"
                className={`text-[#2E3B44]/70 group-hover:text-[#2E3B44] transition-transform ${isRTL ? "-scale-x-100" : ""
                  }`}
              />
            </div>

            {/* Dish Title */}
            <h3
              className="font-black text-base sm:text-[18px] text-[#2E3B44] leading-snug group-hover:text-[#0C96DF] transition-colors text-start"
              style={{ fontFamily: "var(--font-cairo)" }}
            >
              {name}
            </h3>

            {/* Description + Add Button Row */}
            <div className="flex items-end justify-between gap-2 mt-1">
              <p
                className="text-xs text-[#53636E] line-clamp-2 leading-relaxed font-medium text-start flex-1"
                style={{ fontFamily: isRTL ? "var(--font-cairo)" : "var(--font-inter)" }}
              >
                {description}
              </p>

              <div className="shrink-0" onClick={(e) => e.stopPropagation()}>
                <CartCounter item={item} compact={true} />
              </div>
            </div>
          </div>
          <div className="mt-3">
            <DishWhatsAppActions itemId={item.id} priceTRY={rawPrice} lang={lang} compact />
          </div>
        </div>

        {/* Quantity Badge Overlay */}
        {qty > 0 && (
          <div className="absolute top-2 start-2 z-20 w-6 h-6 rounded-full bg-[#0773AC] text-white text-xs font-extrabold flex items-center justify-center border-2 border-[#F4F9FB] shadow-xs pointer-events-none">
            {qty}
          </div>
        )}
      </div>

      {/* MODAL — Item Details + Cart Action */}
      {isMounted &&
        isModalOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#06384E]/80 backdrop-blur-sm p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <div
              dir={isRTL ? "rtl" : "ltr"}
              className="bg-[#F4F9FB] rounded-2xl w-full max-w-md max-h-[90vh] overflow-hidden flex flex-col shadow-2xl relative border border-[#D6EBF5] text-start"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Action Buttons: Share & Close */}
              <div className="absolute top-3.5 end-3.5 z-50 flex items-center gap-2">
                <button
                  onClick={handleCopyLink}
                  aria-label={t?.aria?.copyDishLink || "Yemeğin bağlantısını kopyala"}
                  className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/90 text-[#2E3B44] hover:text-[#0C96DF] transition-all border border-[#D6EBF5] shadow-xs cursor-pointer"
                >
                  {isCopied ? (
                    <Check size={16} weight="bold" className="text-[#0C96DF]" />
                  ) : (
                    <ShareNetwork size={16} weight="bold" />
                  )}
                </button>

                <button
                  onClick={() => setIsModalOpen(false)}
                  aria-label={t?.aria?.closeWindow || "Pencereyi kapat"}
                  className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/90 text-[#2E3B44] hover:text-[#0C96DF] transition-all border border-[#D6EBF5] shadow-xs cursor-pointer"
                >
                  <X size={18} weight="bold" />
                </button>
              </div>

              {/* Modal Header Visual */}
              {item.image ? (
                <div className="w-full h-56 sm:h-64 shrink-0 relative bg-white">
                  <Image
                    src={item.image}
                    alt={name}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 768px) 100vw, 450px"
                  />
                  <button
                    onClick={() => setIsFullscreenImage(true)}
                    aria-label={t?.aria?.viewFullscreen || "Görseli tam ekranda görüntüle"}
                    className="absolute bottom-3 end-3 z-20 w-9 h-9 flex items-center justify-center rounded-xl bg-[#06384E] text-white hover:bg-[#0C96DF] transition-colors shadow-md cursor-pointer"
                  >
                    <MagnifyingGlassPlus size={16} weight="bold" />
                  </button>
                </div>
              ) : (
                <div className="w-full h-44 shrink-0 relative bg-[#06384E] flex flex-col items-center justify-center p-4 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-white/10 border border-[#D6EBF5]/30 flex items-center justify-center text-[#F4F9FB] mb-2">
                    <CategoryIcon id={categoryId} size={36} className="text-[#F4F9FB]" />
                  </div>
                  <div className="flex items-center gap-2 text-[#D6EBF5] text-xs font-bold uppercase tracking-widest">
                    <FishLineArt className="w-5 h-2.5 text-[#D6EBF5]" />
                    <span>Ulaş Balıkçılık • {placeholderLabel}</span>
                  </div>
                </div>
              )}

              {/* Modal Details */}
              <div className="p-5 sm:p-6 overflow-y-auto no-scrollbar flex flex-col gap-4">
                <div className="flex justify-between items-start gap-3">
                  <h2
                    className="text-xl sm:text-2xl font-black text-[#2E3B44] leading-tight"
                    style={{ fontFamily: "var(--font-cairo)" }}
                  >
                    {name}
                  </h2>
                  <span
                    className="shrink-0 text-base sm:text-lg font-extrabold text-[#B23E0E] bg-[#E7F3F9] px-3 py-1 rounded-xl border border-[#D6EBF5]"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {displayPrice != null ? (
                      <>
                        {displayPrice} {symbol}
                      </>
                    ) : (
                      `- ${symbol}`
                    )}
                  </span>
                </div>

                {description && (
                  <div className="mt-1">
                    <h4 className="text-xs font-extrabold text-[#0773AC] mb-1 uppercase tracking-widest">
                      {t.description || "Detaylar"}
                    </h4>
                    <p
                      className="text-[#53636E] leading-relaxed text-sm"
                      style={{ fontFamily: isRTL ? "var(--font-cairo)" : "var(--font-inter)" }}
                    >
                      {description}
                    </p>
                  </div>
                )}

                <div className="mt-3 flex items-center justify-center">
                  <CartCounter item={item} compact={false} />
                </div>

                <DishWhatsAppActions itemId={item.id} priceTRY={rawPrice} lang={lang} />

                <button
                  onClick={() => setIsModalOpen(false)}
                  aria-label={t?.aria?.closeWindow || "Pencereyi kapat"}
                  className="mt-1 w-full py-2.5 rounded-xl bg-white text-[#2E3B44] font-bold hover:bg-[#06384E] hover:text-white transition-colors border border-[#D6EBF5] text-xs uppercase tracking-wider cursor-pointer"
                >
                  {t.close || "Kapat"}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Fullscreen Image Lightbox */}
      {isMounted &&
        isFullscreenImage &&
        item.image &&
        createPortal(
          <div
            className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4"
            onClick={() => setIsFullscreenImage(false)}
          >
            <button
              onClick={() => setIsFullscreenImage(false)}
              aria-label={t?.aria?.closeFullscreen || "Tam ekranı kapat"}
              className="absolute top-6 end-6 z-[9999999] w-12 h-12 flex items-center justify-center rounded-full bg-white text-[#2E3B44] hover:bg-[#0C96DF] hover:text-white transition-all shadow-lg cursor-pointer"
            >
              <X size={26} weight="bold" />
            </button>

            <div
              className="relative w-full h-full max-w-5xl max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={item.image}
                alt={name}
                fill
                style={{ objectFit: "contain" }}
                sizes="100vw"
                quality={100}
              />
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

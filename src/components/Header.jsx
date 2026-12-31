import React from "react";
import Link from "next/link";
import Image from "next/image";
import HeaderControls from "./HeaderControls";
import { RESERVATION_NAV_LABELS } from "../data/reservationPageCopy";

// Server-rendered header shell. Only the controls (currency, language,
// hamburger) hydrate, as one small client island.
export default function Header({ lang = "tr", t = {} }) {
  const prefix = lang === "tr" ? "" : `/${lang}`;
  const labels = {
    home: lang === "ar" ? "الرئيسية" : lang === "tr" ? "Ana Sayfa" : t.home || "Home",
    menu: lang === "ar" ? "قائمة الطعام" : lang === "tr" ? "Menü" : t.menu || "Menu",
    about: lang === "ar" ? "من نحن" : lang === "tr" ? "Hakkımızda" : t.about || "About Us",
    branches: lang === "ar" ? "فروعنا" : lang === "tr" ? "Şubelerimiz" : t.branchesNav || "Our Branches",
    contact: lang === "ar" ? "الفروع والتواصل" : lang === "tr" ? "Şubeler & İletişim" : t.contact || "Branches & Contact",
    reservation: RESERVATION_NAV_LABELS[lang] || RESERVATION_NAV_LABELS.en,
    navigationMenu: t?.aria?.navigationMenu || "Gezinme menüsü",
  };

  return (
    <header
      className="sticky top-0 z-40 w-full bg-gradient-to-r from-[#104760] via-[#104760] to-[#06384E] text-white overflow-visible select-none"
    >
      {/* Background Decorative Layer: Topographic Sea Contour Lines + Radial Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <svg
          viewBox="0 0 1000 180"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full opacity-[0.18]"
        >
          <g fill="none" stroke="#FFFFFF" strokeWidth="1.2">
            <path d="M-50,20 C180,90 360,-30 620,55 C820,120 940,30 1060,70" />
            <path d="M-50,55 C200,125 380,5 640,90 C840,155 950,65 1060,105" />
            <path d="M-50,90 C220,160 400,40 660,125 C860,190 960,100 1060,140" />
            <path d="M120,-20 C240,60 480,20 720,110 C880,170 980,95 1050,130" />
            <path d="M350,-10 C430,85 590,45 790,145" />
          </g>
        </svg>

        <div
          className="absolute -top-10 end-12 w-72 h-44 rounded-full opacity-30 blur-2xl"
          style={{
            background: "radial-gradient(circle, #90C6DF 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Main Header Content */}
      <div className="relative max-w-5xl mx-auto px-3 sm:px-5 pt-2.5 pb-3">
        {/* Top Row: Official Ulaş Balık Logo (`/ulas-logo.webp`) + ULAŞ BALIKÇILIK | Controls */}
        <div className="flex items-center justify-between gap-2 relative z-40">
          {/* Official Restaurant Logo Icon + Brand Name */}
          <Link prefetch={false}
            href={prefix || "/"}
            className="flex items-center gap-2.5 sm:gap-3 hover:opacity-95 transition-opacity shrink-0 group"
          >
            <div className="relative w-12 h-10 sm:w-14 sm:h-11 shrink-0 rounded-xl bg-white border border-white/50 shadow-md overflow-hidden flex items-center justify-center p-1.5">
              <Image
                src="/ulas-fish-icon.webp"
                alt="Ulaş Balıkçılık"
                fill
                sizes="56px"

                style={{ objectFit: "contain", padding: "2px" }}
                className="transition-transform duration-200 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-col justify-center">
              <span
                className="text-lg sm:text-xl font-black text-white tracking-[0.16em] uppercase leading-none drop-shadow-xs"
                style={{ fontFamily: "var(--font-cairo)" }}
              >
                ULAŞ
              </span>
              <span
                className="text-[10px] sm:text-[11px] font-bold text-[#E7F3F9] tracking-[0.26em] uppercase mt-1 leading-none"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                BALIKÇILIK
              </span>
            </div>
          </Link>

          <HeaderControls lang={lang} labels={labels} />
        </div>

        {/* Lower Right: Handwritten Tagline + Detailed Black Sea Fishing Trawler Silhouette */}
        <div className="flex items-end justify-end gap-2 sm:gap-3 mt-0.5 pe-1 relative z-10 pointer-events-none">
          <div
            className="text-[14px] sm:text-[17px] font-semibold text-white/95 leading-[1.05] text-center -rotate-6"
            style={{ fontFamily: "var(--font-caveat), cursive" }}
          >
            <div>
              {({
                tr: "Karadeniz'in Bereketi", en: "Bounty of the Black Sea",
                ar: "خيرات البحر الأسود", ru: "Дары Чёрного моря",
                fa: "برکت دریای سیاه", fr: "Les trésors de la mer Noire",
                de: "Schätze des Schwarzen Meeres", it: "Tesori del Mar Nero",
                es: "Tesoros del mar Negro", zh: "黑海的馈赠",
              })[lang] || "Bounty of the Black Sea"}
            </div>
            <div>
              {({
                tr: "Soframızda", en: "On Our Table", ar: "على مائدتنا",
                ru: "На нашем столе", fa: "بر سفره ما", fr: "Sur notre table",
                de: "Auf unserem Tisch", it: "Sulla nostra tavola",
                es: "En nuestra mesa", zh: "摆上餐桌",
              })[lang] || "On Our Table"}
            </div>
          </div>

          {/* Black Sea Trawler Silhouette */}
          <svg
            viewBox="0 0 120 50"
            className="w-18 h-8 sm:w-22 sm:h-9 text-[#06384E] shrink-0 translate-y-1"
            aria-hidden="true"
          >
            <path
              d="M0 40 Q25 35 55 39 T120 38 L120 44 L0 44 Z"
              fill="#104760"
              opacity="0.7"
            />
            <path
              d="M52 6 L52 30 M76 10 L76 30 M52 9 L30 29 M52 9 L76 14 M76 12 L98 27 M45 16 L59 16"
              stroke="#06384E"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path d="M56 20 H74 L77 29 H54 Z" fill="#06384E" />
            <rect x="60" y="22" width="5" height="3.5" fill="#E7F3F9" opacity="0.85" />
            <rect x="67" y="22" width="5" height="3.5" fill="#E7F3F9" opacity="0.85" />
            <path d="M22 26 L50 29 L96 27 L90 38 L30 38 Z" fill="#06384E" />
            <path
              d="M18 40 Q45 38 75 41 T112 40"
              stroke="#FFFFFF"
              strokeWidth="1"
              fill="none"
              opacity="0.65"
            />
          </svg>
        </div>
      </div>

      {/* Transparent Bottom Wave Overhang */}
      <div className="absolute left-0 right-0 top-full w-full overflow-hidden leading-none pointer-events-none z-10 -mt-px">
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 44"
          preserveAspectRatio="none"
          className="w-full h-5 sm:h-6 block drop-shadow-xs"
        >
          <defs>
            <linearGradient id="ulasHeaderWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#104760" />
              <stop offset="50%" stopColor="#104760" />
              <stop offset="100%" stopColor="#06384E" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 L1200,0 L1200,34 C1080,42 940,38 740,22 C480,2 240,2 0,24 Z"
            fill="url(#ulasHeaderWaveGrad)"
          />
          <path
            d="M0,24 C240,2 480,2 740,22 C940,38 1080,42 1200,34"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            opacity="0.55"
          />
        </svg>
      </div>
    </header>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { TbArrowUp as ArrowUp, TbChevronRight as ChevronRight, TbChevronLeft as ChevronLeft, TbChevronDown as ChevronDown } from "react-icons/tb";

const ReservationModal = dynamic(() => import("./ReservationModal"), { ssr: false });

export function BackToTopButton({ label, text }) {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={label}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D6EBF5]/80 hover:border-[#0C96DF] hover:text-white transition-colors duration-300 cursor-pointer shrink-0"
    >
      <ArrowUp size={12} />
      <span className="hidden sm:inline">{text}</span>
    </button>
  );
}

export function FooterReserveButton({ label, isRTL }) {
  const [resOpen, setResOpen] = useState(false);
  const ArrowIcon = isRTL ? ChevronLeft : ChevronRight;
  return (
    <>
      <button
        type="button"
        onClick={() => setResOpen(true)}
        className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-3 rounded-lg bg-[#F28C4F] hover:bg-[#B23E0E] text-[#06384E] hover:text-white font-bold text-xs uppercase tracking-[0.2em] transition-colors duration-300 cursor-pointer shadow-sm"
      >
        <span>{label}</span>
        <ArrowIcon size={14} />
      </button>
      {resOpen && <ReservationModal isOpen={resOpen} onClose={() => setResOpen(false)} />}
    </>
  );
}

function isBranchOpenIstanbul(branch) {
  try {
    const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Istanbul" }));
    const day = now.getDay();
    const mins = now.getHours() * 60 + now.getMinutes();
    // Both branches close at midnight. Cihangir opens 11:00 (Sun 13:00),
    // Maslak opens 09:00 every day.
    const openMins = branch === "maslak" ? 9 * 60 : day === 0 ? 13 * 60 : 11 * 60;
    return mins >= openMins;
  } catch {
    return true;
  }
}

export function OpenNowBadge({ lang, branch = "cihangir" }) {
  // Initial state is computed during SSR too, so crawlers and no-JS
  // visitors never read "Open" before opening time.
  const [isOpenNow, setIsOpenNow] = useState(() => isBranchOpenIstanbul(branch));
  useEffect(() => {
    const id = requestAnimationFrame(() => setIsOpenNow(isBranchOpenIstanbul(branch)));
    return () => cancelAnimationFrame(id);
  }, [branch]);
  const OPEN_LABELS = {
    tr: ["Açık", "Kapalı"], en: ["Open", "Closed"], ar: ["مفتوح", "مغلق"],
    de: ["Geöffnet", "Geschlossen"], fr: ["Ouvert", "Fermé"], ru: ["Открыто", "Закрыто"],
    es: ["Abierto", "Cerrado"], it: ["Aperto", "Chiuso"], fa: ["باز است", "بسته است"],
    zh: ["营业中", "已打烊"],
  };
  const labels = OPEN_LABELS[lang] || OPEN_LABELS.tr;
  const text = isOpenNow ? labels[0] : labels[1];
  return (
    <span className={`inline-flex items-center gap-1 text-[10px] font-semibold ${isOpenNow ? "text-[#90C6DF]" : "text-[#D6EBF5]/60"}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${isOpenNow ? "bg-[#0C96DF]" : "bg-white/30"}`} />
      {text}
    </span>
  );
}

export function QuickLinksToggle({ heading, children }) {
  const [linksOpen, setLinksOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setLinksOpen((v) => !v)}
        aria-expanded={linksOpen}
        className="sm:pointer-events-none flex items-center justify-between w-full text-xs font-bold text-white tracking-[0.18em] uppercase mb-3 sm:mb-4 pb-2.5 border-b border-white/10 cursor-pointer sm:cursor-default"
      >
        <span>{heading}</span>
        <ChevronDown size={15} className={`sm:hidden text-[#90C6DF] transition-transform duration-300 ${linksOpen ? "rotate-180" : ""}`} />
      </button>
      <ul className={`${linksOpen ? "flex" : "hidden"} sm:flex flex-col space-y-1 text-xs sm:text-sm w-full`}>
        {children}
      </ul>
    </>
  );
}

const RestaurantMap = dynamic(() => import("./RestaurantMap"), {
  ssr: false,
  loading: () => <div className="h-44 sm:h-52 rounded-2xl bg-[#104760]" aria-hidden="true" />,
});

export function LazyRestaurantMap(props) {
  return <RestaurantMap {...props} />;
}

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

function branchStatusIstanbul(branch) {
  try {
    const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Istanbul" }));
    const day = now.getDay();
    const mins = now.getHours() * 60 + now.getMinutes();
    // Both branches close at midnight. Cihangir opens 11:00 (Sun 13:00),
    // Maslak opens 09:00 every day.
    const openMins = branch === "maslak" ? 9 * 60 : day === 0 ? 13 * 60 : 11 * 60;
    const hh = String(Math.floor(openMins / 60)).padStart(2, "0");
    return { isOpen: mins >= openMins, opensAt: `${hh}:00` };
  } catch {
    return { isOpen: true, opensAt: "11:00" };
  }
}

export function OpenNowBadge({ lang, branch = "cihangir" }) {
  // Pages are prerendered and cached, so a status computed during SSR
  // would be baked at build time and stay wrong all day (cycle 313:
  // static HTML said "Closed, opens today" at 22:10). Render nothing
  // until mount, then compute from the visitor's clock in Istanbul
  // time. Crawlers and no-JS visitors still get the hours lines in
  // the footer, never a stale open/closed claim.
  const [status, setStatus] = useState(null);
  useEffect(() => {
    const id = requestAnimationFrame(() => setStatus(branchStatusIstanbul(branch)));
    return () => cancelAnimationFrame(id);
  }, [branch]);
  const OPEN_LABELS = {
    tr: ["Açık", "Kapalı", "00:00'a kadar", "bugün {t} açılır"],
    en: ["Open", "Closed", "until 00:00", "opens today at {t}"],
    ar: ["مفتوح", "مغلق", "حتى 00:00", "يفتح اليوم {t}"],
    de: ["Geöffnet", "Geschlossen", "bis 00:00 Uhr", "öffnet heute um {t} Uhr"],
    fr: ["Ouvert", "Fermé", "jusqu'à 00:00", "ouvre aujourd'hui à {t}"],
    ru: ["Открыто", "Закрыто", "до 00:00", "откроется сегодня в {t}"],
    es: ["Abierto", "Cerrado", "hasta las 00:00", "abre hoy a las {t}"],
    it: ["Aperto", "Chiuso", "fino alle 00:00", "apre oggi alle {t}"],
    fa: ["باز است", "بسته است", "تا ۰۰:۰۰", "امروز ساعت {t} باز می‌شود"],
    zh: ["营业中", "已打烊", "营业至00:00", "今天{t}开门"],
  };
  const labels = OPEN_LABELS[lang] || OPEN_LABELS.tr;
  if (!status) {
    return <span aria-hidden="true" className="inline-flex items-center gap-1 text-[10px] font-semibold min-h-[15px]" />;
  }
  const isOpenNow = status.isOpen;
  const opensAt = lang === "fa" ? status.opensAt.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]) : status.opensAt;
  const detail = isOpenNow ? labels[2] : labels[3].replace("{t}", opensAt);
  const text = `${isOpenNow ? labels[0] : labels[1]} · ${detail}`;
  return (
    <span className={`inline-flex items-center gap-1 text-[10px] font-semibold ${isOpenNow ? "text-[#90C6DF]" : "text-[#D6EBF5]/60"}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${isOpenNow ? "bg-[#0C96DF]" : "bg-white/30"}`} />
      {text}
    </span>
  );
}

export function CurrentYear({ serverYear }) {
  // Pages are prerendered and cached, so a year computed during SSR is
  // baked at build time and stays stale across New Year (cycle 322:
  // static footer said 2026 on 17 of 20 pages on 1 Jan 2027). Start
  // from the server year to avoid a hydration mismatch, then correct
  // on mount to the current year in Istanbul time, the same pattern
  // as OpenNowBadge above.
  const [year, setYear] = useState(serverYear);
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const istanbulYear = Number(
          new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Istanbul", year: "numeric" }).format(new Date())
        );
        if (istanbulYear) setYear(istanbulYear);
      } catch {
        setYear(new Date().getFullYear());
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);
  return <>{year}</>;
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

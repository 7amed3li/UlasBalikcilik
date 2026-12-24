"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useAppContext } from "@/context/AppContext";

const ReservationModal = dynamic(() => import("@/components/ReservationModal"), { ssr: false });

// Hero poster paints first (LCP); the 3.9 MB video only loads after the
// visitor interacts or a few seconds pass, then fades over the poster.
export function HeroMedia() {
  const { t } = useAppContext();
  const [videoReady, setVideoReady] = useState(false);
  useEffect(() => {
    const start = () => setVideoReady(true);
    const timer = setTimeout(start, 4000);
    window.addEventListener("pointerdown", start, { once: true, passive: true });
    window.addEventListener("scroll", start, { once: true, passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("scroll", start);
    };
  }, []);
  return (
    <div className="absolute inset-0 overflow-hidden">
      <Image
        src="/videos/emekten-sofraya-poster.jpg"
        alt={t.heroImageAlt}
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        quality={70}
        className="object-cover object-center"
      />
      {videoReady && (
        <video
          src="/videos/emekten-sofraya.mp4"
          poster="/videos/emekten-sofraya-poster.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      )}
    </div>
  );
}

export function ReserveButton({ label, className, style }) {
  const [resOpen, setResOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setResOpen(true)} className={className} style={style}>
        {label}
      </button>
      {resOpen && <ReservationModal isOpen={resOpen} onClose={() => setResOpen(false)} />}
    </>
  );
}

// Live price from the database feed, converted to the chosen currency.
// The server renders the current database price first; this island keeps
// it in sync after mount and when the currency changes.
export function PriceText({ id, initial }) {
  const { getLivePrice, convertPrice, getCurrencySymbol, currency } = useAppContext();
  const raw = getLivePrice({ id }) ?? (Number(initial) > 0 ? Number(initial) : null);
  if (raw == null) return "-";
  const symbol = getCurrencySymbol();
  const val = currency === "TRY" ? Number(raw).toLocaleString("tr-TR") : convertPrice(raw);
  return typeof symbol === "string" ? `${val} ${symbol}` : <>{val} {symbol}</>;
}

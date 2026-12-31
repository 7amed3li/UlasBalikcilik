"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  TbMapPin as MapPin,
  TbPhone as Phone,
  TbClock as Clock,
  TbStarFilled as Star,
  TbAnchor as Anchor,
  TbBuildingSkyscraper as Building,
  TbCalendarCheck as CalendarCheck,
  TbNavigation as Navigation,
} from "react-icons/tb";
import { useAppContext } from "@/context/AppContext";
import RestaurantMap from "@/components/RestaurantMap";
import ReservationModal from "@/components/ReservationModal";
import FaqAccordion from "@/components/FaqAccordion";
import OfferBanner from "@/components/OfferBanner";
import ContextualGuideLinks from "@/components/ContextualGuideLinks";
import { ULAS_CONFIG } from "@/data/ulasConfig";
import { reservationCopy, RESERVATION_LANG_LABELS_TR } from "@/data/reservationCopy";
import { buildWhatsAppDirectReservationUrl } from "@/lib/whatsappOrder";
import {
  CIHANGIR_BRANCH_PHOTO,
  CIHANGIR_BRANCH_PHOTO_ALT,
  MASLAK_BRANCH_PHOTO,
  MASLAK_BRANCH_PHOTO_ALT,
} from "@/data/branchPhotos";

const BRANCH_VISUALS = {
  cihangir: {
    photo: CIHANGIR_BRANCH_PHOTO,
    alt: CIHANGIR_BRANCH_PHOTO_ALT,
    storyIcon: Anchor,
  },
  maslak: {
    photo: MASLAK_BRANCH_PHOTO,
    alt: MASLAK_BRANCH_PHOTO_ALT,
    storyIcon: Building,
  },
};

function BranchSection({ branchId, bp, lang, directionsLabel, onReserve }) {
  const cfg = ULAS_CONFIG.branches[branchId];
  const visual = BRANCH_VISUALS[branchId];
  const hours =
    cfg.hours && typeof cfg.hours[lang] === "string" ? cfg.hours[lang] : cfg.hours?.tr || null;
  const mapsUrl = cfg.googleMapsUrl || cfg.mapUrl;

  return (
    <section id={branchId} className="scroll-mt-28">
      <div className="rounded-3xl bg-white border border-[#D6EBF5] shadow-sm overflow-hidden">
        <div className="relative w-full aspect-[16/10] sm:aspect-[16/6]">
          <Image
            src={visual.photo}
            alt={visual.alt[lang] || visual.alt.en}
            fill
            sizes="(max-width: 768px) 100vw, 1152px"
            className={`object-cover ${branchId === "cihangir" ? "object-[center_22%]" : ""}`}
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06384E]/85 to-transparent px-5 sm:px-8 pt-14 pb-4">
            <h3
              className="text-2xl sm:text-3xl font-black text-white tracking-tight"
              style={{ fontFamily: "var(--font-cairo)" }}
            >
              {cfg.name[lang] || cfg.name.tr}
            </h3>
            <a href={cfg.googleMapsUrl || mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 mt-1.5 text-white/95 text-sm font-bold hover:underline underline-offset-4">
              <Star size={16} className="text-amber-400" />
              <span>{cfg.rating}</span>
              <span className="text-white/70 font-semibold">
                • {cfg.reviewsCount} {bp.googleReviews}
              </span>
            </a>
          </div>
        </div>

        <div className="p-5 sm:p-8 space-y-5">
          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            <div className="flex items-start gap-2.5 rounded-xl bg-[#F4F9FB] border border-[#D6EBF5] px-4 py-3">
              <MapPin size={18} className="text-[#0C96DF] shrink-0 mt-0.5" />
              <span className="font-semibold text-[#2E3B44]">{cfg.address}</span>
            </div>
            {hours ? (
              <div className="flex items-start gap-2.5 rounded-xl bg-[#F4F9FB] border border-[#D6EBF5] px-4 py-3">
                <Clock size={18} className="text-[#0C96DF] shrink-0 mt-0.5" />
                <span className="font-semibold text-[#2E3B44]"><bdi>{hours}</bdi></span>
              </div>
            ) : cfg.confirmedPhoneDisplay ? (
              <a
                href={cfg.phoneHref}
                className="flex items-start gap-2.5 rounded-xl bg-[#F4F9FB] border border-[#D6EBF5] px-4 py-3 hover:border-[#0C96DF] transition-colors"
              >
                <Phone size={18} className="text-[#0C96DF] shrink-0 mt-0.5" />
                <span dir="ltr" className="font-semibold text-[#2E3B44]">{cfg.confirmedPhoneDisplay}</span>
              </a>
            ) : null}
          </div>

          <RestaurantMap branch={branchId} heightClass="h-64 sm:h-80" className="mb-0" showDirectionsButton={false} />

          <p className="text-sm font-bold text-[#06384E]">{reservationCopy(lang).line}</p>
          <a
            href={buildWhatsAppDirectReservationUrl(branchId, RESERVATION_LANG_LABELS_TR[lang])}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1DA851] text-white font-extrabold text-sm tracking-wide py-3.5 px-4 transition-colors shadow-sm"
          >
            <CalendarCheck size={18} />
            <span>{reservationCopy(lang).whatsappReserve} · {cfg.name[lang] || cfg.name.tr}</span>
          </a>

          <div className="grid grid-cols-2 gap-3">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3.5 px-4 rounded-xl bg-[#0C96DF] hover:bg-[#06384E] text-white font-extrabold text-sm tracking-wide flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <Navigation size={18} />
              <span>{directionsLabel}</span>
            </a>
            <button
              onClick={() => onReserve(branchId)}
              className="py-3.5 px-4 rounded-xl bg-[#06384E] hover:bg-[#0C96DF] text-white font-extrabold text-sm tracking-wide flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <CalendarCheck size={18} />
              <span>{bp.reserve}</span>
            </button>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`py-3.5 px-4 rounded-xl bg-white border-2 border-[#0C96DF] text-[#0C96DF] hover:bg-[#E7F3F9] font-extrabold text-sm tracking-wide flex items-center justify-center gap-2 transition-colors ${cfg.phoneHref ? "" : "col-span-2"}`}
            >
              <MapPin size={18} />
              <span>Google Maps</span>
            </a>
            {cfg.phoneHref && (
              <a
                href={cfg.phoneHref}
                className="py-3.5 px-4 rounded-xl bg-white border-2 border-[#0C96DF] text-[#0C96DF] hover:bg-[#E7F3F9] font-extrabold text-sm tracking-wide flex items-center justify-center gap-2 transition-colors"
              >
                <Phone size={18} />
                <span dir="ltr">{cfg.confirmedPhoneDisplay}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function BranchesPage() {
  const { t, lang, isRtl } = useAppContext();
  const bp = t?.branchesPage || {};
  const [resOpen, setResOpen] = useState(false);
  const [resBranch, setResBranch] = useState("cihangir");

  const openReserve = (branchId) => {
    setResBranch(branchId);
    setResOpen(true);
  };

  const CihangirIcon = BRANCH_VISUALS.cihangir.storyIcon;
  const MaslakIcon = BRANCH_VISUALS.maslak.storyIcon;

  return (
    <main dir={isRtl ? "rtl" : "ltr"} className="bg-[#F4F9FB] min-h-screen">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-28">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-md bg-[#0C96DF]/15 border border-[#90C6DF]/30 text-[#0C96DF] text-xs font-bold uppercase tracking-wider mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0C96DF]"></span>
            <span>{t?.branchesNav || "Şubelerimiz"}</span>
          </div>
          <h1
            className="text-3xl sm:text-5xl font-black text-[#2E3B44] tracking-tight"
            style={{ fontFamily: "var(--font-cairo)" }}
          >
            {bp.title}
          </h1>
          <p className="text-[#53636E] text-sm sm:text-base mt-3 max-w-2xl mx-auto">
            {bp.subtitle}
          </p>
          <p className="mt-3 text-sm sm:text-base">
            <Link href={lang === "tr" ? "/" : `/${lang}`} className="font-semibold text-[#0C96DF] underline underline-offset-4">
              Ulaş Balıkçılık
            </Link>
          </p>
        </div>

        <OfferBanner lang={lang} placement="branches" className="mb-12" />

        {/* Story */}
        <section className="mb-12">
          <h2
            className="text-2xl sm:text-3xl font-black text-[#2E3B44] tracking-tight text-center mb-6"
            style={{ fontFamily: "var(--font-cairo)" }}
          >
            {bp.storyTitle}
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            <article className="rounded-3xl bg-white border border-[#D6EBF5] shadow-sm p-6 sm:p-8">
              <h3
                className="text-xl font-black text-[#2E3B44] mb-2 flex items-center gap-2.5"
                style={{ fontFamily: "var(--font-cairo)" }}
              >
                <CihangirIcon size={24} className="text-[#0C96DF] shrink-0" />
                <span>{bp.storyCihangirTitle}</span>
              </h3>
              <p className="text-sm leading-7 text-[#53636E]">{bp.storyCihangir}</p>
            </article>
            <article className="rounded-3xl bg-white border border-[#D6EBF5] shadow-sm p-6 sm:p-8">
              <h3
                className="text-xl font-black text-[#2E3B44] mb-2 flex items-center gap-2.5"
                style={{ fontFamily: "var(--font-cairo)" }}
              >
                <MaslakIcon size={24} className="text-[#0C96DF] shrink-0" />
                <span>{bp.storyMaslakTitle}</span>
              </h3>
              <p className="text-sm leading-7 text-[#53636E]">{bp.storyMaslak}</p>
            </article>
          </div>
        </section>

        {/* Branches */}
        <div className="space-y-10">
          <BranchSection branchId="cihangir" bp={bp} lang={lang} directionsLabel={t?.directions || "Yol Tarifi"} onReserve={openReserve} />
          <BranchSection branchId="maslak" bp={bp} lang={lang} directionsLabel={t?.directions || "Yol Tarifi"} onReserve={openReserve} />
        </div>

        {/* Branch questions, answered in the visitor's own language */}
        <div className="mt-14">
          <ContextualGuideLinks lang={lang} slugs={["cihangir-fish-restaurant", "maslak-fish-restaurant", "taksim-beyoglu-fish-restaurant", "fish-menu-and-prices", "whatsapp-fish-order-discount", "alcohol-free-family-fish-restaurant", "fish-restaurant-reservation", "maslak-lunch-fish-restaurant", "cihangir-fish-dinner", "family-group-fish-dinner-istanbul"]} />
        </div>

        {Array.isArray(bp.faq) && bp.faq.length > 0 && (
          <section className="mt-14">
            <h2
              className="text-2xl sm:text-3xl font-black text-[#2E3B44] tracking-tight text-center mb-6"
              style={{ fontFamily: "var(--font-cairo)" }}
            >
              {bp.faqTitle}
            </h2>
            <FaqAccordion items={bp.faq} />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: bp.faq.map((item) => ({
                    "@type": "Question",
                    name: item.q,
                    acceptedAnswer: { "@type": "Answer", text: item.a },
                  })),
                }),
              }}
            />
          </section>
        )}
      </div>

      <ReservationModal
        isOpen={resOpen}
        onClose={() => setResOpen(false)}
        initialBranch={resBranch}
      />
    </main>
  );
}

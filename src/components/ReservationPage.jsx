import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  TbMapPin as MapPin,
  TbPhone as Phone,
  TbClock as Clock,
  TbBook2 as BookOpen,
  TbMessageCircle as MessageCircle,
} from "react-icons/tb";
import { ULAS_CONFIG } from "@/data/ulasConfig";
import { reservationPageCopy } from "@/data/reservationPageCopy";
import ReservationForm from "@/components/ReservationForm";
import OfferBanner from "@/components/OfferBanner";
import { reservationCopy, RESERVATION_LANG_LABELS_TR } from "@/data/reservationCopy";
import { buildWhatsAppDirectReservationUrl } from "@/lib/whatsappOrder";

// Shareable reservation page, server-rendered in the route language
// (/reservation, /en/reservation, ...). The form is the same
// optional WhatsApp form as the modal; the offer card and menu link
// keep the ordering path one tap away. Header and footer come from
// SiteChrome, like every core page.
export default function ReservationPage({ lang = "tr" }) {
  const copy = reservationPageCopy(lang);
  const reserveCopy = reservationCopy(lang);
  const prefix = lang === "tr" ? "" : `/${lang}`;

  return (
    <div className="min-h-screen bg-[#E7F3F9] text-[#2E3B44] pt-7 pb-20">
      <div className="max-w-4xl mx-auto px-3 sm:px-5 space-y-6">
        <section className="rounded-3xl bg-[#06384E] text-white p-6 sm:p-8 text-center border border-[#D6EBF5]/30 shadow-md">
          <div className="relative w-32 h-20 mx-auto mb-3 rounded-2xl bg-white p-2 border border-[#D6EBF5] shadow-xs">
            <Image
              src="/ulas-logo.webp"
              alt="Ulaş Balıkçılık"
              fill
              unoptimized={true}
              style={{ objectFit: "contain", padding: "6px" }}
            />
          </div>
          <p className="text-[#90C6DF] text-[11px] font-bold tracking-[0.2em] uppercase">
            {copy.kicker}
          </p>
          <h1
            className="text-3xl sm:text-4xl font-black text-white mt-2 mb-2"
            style={{ fontFamily: "var(--font-cairo)" }}
          >
            {copy.heading}
          </h1>
          <p className="text-[#D6EBF5] text-sm sm:text-base font-semibold leading-relaxed max-w-2xl mx-auto">
            {copy.intro}
          </p>
        </section>

        <section className="rounded-3xl bg-[#F4F9FB] border border-[#D6EBF5] shadow-sm p-6 sm:p-8">
          <ReservationForm lang={lang} variant="page" headingLevel={2} />
        </section>

        <section className="rounded-3xl bg-white border border-[#D6EBF5] shadow-sm p-6 sm:p-8">
          <h2
            className="text-xl sm:text-2xl font-black text-[#06384E] mb-4"
            style={{ fontFamily: "var(--font-cairo)" }}
          >
            {copy.stepsTitle}
          </h2>
          <ol className="space-y-3">
            {copy.steps.map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-sm sm:text-base font-medium leading-relaxed">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#06384E] text-sm font-black text-white">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <Link
            prefetch={false}
            href={`${prefix}/menu`}
            className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#06384E] px-6 py-3 text-sm font-black text-white transition-colors hover:bg-[#0C96DF]"
          >
            <BookOpen size={18} />
            <span>{copy.menuCta}</span>
          </Link>
        </section>

        <OfferBanner lang={lang} placement="reservation" />

        <section aria-label={copy.branchesTitle}>
          <h2
            className="text-xl sm:text-2xl font-black text-[#06384E] mb-4"
            style={{ fontFamily: "var(--font-cairo)" }}
          >
            {copy.branchesTitle}
          </h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {Object.values(ULAS_CONFIG.branches).map((branch) => {
              const hours =
                typeof branch.hours?.[lang] === "string" ? branch.hours[lang] : branch.hours?.tr;
              return (
                <article
                  key={branch.id}
                  className="rounded-3xl bg-white border border-[#D6EBF5] shadow-sm p-6 space-y-3"
                >
                  <h3 className="text-lg font-black text-[#06384E]">
                    {branch.name[lang] || branch.name.tr}
                  </h3>
                  <p className="flex items-start gap-2.5 text-sm font-medium">
                    <MapPin size={17} className="mt-0.5 shrink-0 text-[#0C96DF]" />
                    <span>{branch.address}</span>
                  </p>
                  {hours ? (
                    <p className="flex items-start gap-2.5 text-sm font-medium">
                      <Clock size={17} className="mt-0.5 shrink-0 text-[#0C96DF]" />
                      <bdi>{hours}</bdi>
                    </p>
                  ) : null}
                  <a
                    href={branch.phoneHref}
                    aria-label={`${copy.call} · ${branch.name[lang] || branch.name.tr}`}
                    className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#0C96DF] px-5 py-3 text-sm font-extrabold text-white transition-colors hover:bg-[#06384E]"
                  >
                    <Phone size={17} />
                    <span dir="ltr">{branch.confirmedPhoneDisplay}</span>
                  </a>
                  <a
                    href={buildWhatsAppDirectReservationUrl(branch.id, RESERVATION_LANG_LABELS_TR[lang])}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${reserveCopy.whatsappReserve} · ${branch.name[lang] || branch.name.tr}`}
                    className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-extrabold text-[#06384E] transition-colors hover:bg-[#1DA851] hover:text-white"
                  >
                    <MessageCircle size={17} />
                    <span>{reserveCopy.whatsappReserve} · {branch.name[lang] || branch.name.tr}</span>
                  </a>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

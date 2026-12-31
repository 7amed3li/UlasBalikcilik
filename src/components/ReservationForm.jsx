"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  TbCalendar as Calendar,
  TbClock as Clock,
  TbUsers as Users,
  TbUser as User,
  TbMessageCircle as MessageCircle,
  TbMapPin as MapPin,
  TbShare2 as Share,
} from "react-icons/tb";
import { ULAS_CONFIG } from "../data/ulasConfig";
import { buildWhatsAppReservationUrl, buildWhatsAppDirectReservationUrl } from "../lib/whatsappOrder";
import { reservationCopy, RESERVATION_LANG_LABELS_TR } from "../data/reservationCopy";
import { reservationPageCopy } from "../data/reservationPageCopy";
import { privacyCopy } from "../data/privacyCopy";
import { trackEvent } from "../lib/trackingUtils";

// Form labels in every locale, shared by the reservation modal and
// the shareable /reservation page so the two can never drift.
const reservationTranslations = {
  tr: {
    title: "Masa Rezervasyonu",
    subtitle: "Ulaş Balıkçılık'de yerinizi hemen ayırtın",
    branchLabel: "Şube",
    nameLabel: "Adınız Soyadınız",
    namePlaceholder: "Örn: Ahmet Yılmaz",
    guestsLabel: "Kişi Sayısı",
    dateLabel: "Tarih",
    timeLabel: "Saat",
    notesLabel: "Özel İstek / Not (İsteğe bağlı)",
    notesPlaceholder: "Örn: Dış mekan masası, doğum günü vb.",
    submitWhatsApp: "WhatsApp ile Rezervasyon Yap",
    instantConfirmation: "WhatsApp açılır, şube onaylar",
  },
  en: {
    title: "Table Reservation",
    subtitle: "Reserve your table at Ulaş Balıkçılık",
    branchLabel: "Branch",
    nameLabel: "Full Name",
    namePlaceholder: "e.g. John Doe",
    guestsLabel: "Guests",
    dateLabel: "Date",
    timeLabel: "Time",
    notesLabel: "Special Requests / Notes (Optional)",
    notesPlaceholder: "e.g. Outdoor seating, celebration",
    submitWhatsApp: "Reserve via WhatsApp",
    instantConfirmation: "WhatsApp opens, the branch confirms",
  },
  ar: {
    title: "حجز طاولة",
    subtitle: "احجز طاولتك في مطعم أولاش باليكتشيليك",
    branchLabel: "الفرع",
    nameLabel: "الاسم الكامل",
    namePlaceholder: "مثال: أحمد محمد",
    guestsLabel: "عدد الأشخاص",
    dateLabel: "التاريخ",
    timeLabel: "الوقت",
    notesLabel: "طلبات خاصة / ملاحظات (اختياري)",
    notesPlaceholder: "مثال: طاولة خارجية، مناسبة خاصة",
    submitWhatsApp: "تأكيد الحجز عبر واتساب",
    instantConfirmation: "يفتح واتساب والفرع يؤكد الحجز",
  },
  ru: {
    title: "Бронирование Столика",
    subtitle: "Забронируйте столик в Ulaş Balıkçılık",
    branchLabel: "Филиал",
    nameLabel: "Ваше Имя",
    namePlaceholder: "например, Иван Петров",
    guestsLabel: "Количество гостей",
    dateLabel: "Дата",
    timeLabel: "Время",
    notesLabel: "Пожелания (необязательно)",
    notesPlaceholder: "например, столик на веранде",
    submitWhatsApp: "Забронировать в WhatsApp",
    instantConfirmation: "Откроется WhatsApp, филиал подтвердит",
  },
  fa: {
    title: "رزرو میز",
    subtitle: "میز خود را در رستوران اولاش بالیکچیلیک رزرو کنید",
    branchLabel: "شعبه",
    nameLabel: "نام و نام خانوادگی",
    namePlaceholder: "مثال: علی رضایی",
    guestsLabel: "تعداد نفرات",
    dateLabel: "تاریخ",
    timeLabel: "ساعت",
    notesLabel: "درخواست خاص (اختیاری)",
    notesPlaceholder: "مثال: میز در فضای باز",
    submitWhatsApp: "رزرو از طریق واتس‌اپ",
    instantConfirmation: "واتس‌اپ باز می‌شود و شعبه تایید می‌کند",
  },
  fr: {
    title: "Réservation de Table",
    subtitle: "Réservez votre table chez Ulaş Balıkçılık",
    branchLabel: "Succursale",
    nameLabel: "Nom Complet",
    namePlaceholder: "ex: Jean Dupont",
    guestsLabel: "Nombre de personnes",
    dateLabel: "Date",
    timeLabel: "Heure",
    notesLabel: "Demandes particulières (Optionnel)",
    notesPlaceholder: "ex: Terrasse, anniversaire",
    submitWhatsApp: "Réserver via WhatsApp",
    instantConfirmation: "WhatsApp s’ouvre, la succursale confirme",
  },
  de: {
    title: "Tischreservierung",
    subtitle: "Reservieren Sie Ihren Tisch im Ulaş Balıkçılık",
    branchLabel: "Filiale",
    nameLabel: "Vollständiger Name",
    namePlaceholder: "z.B. Max Mustermann",
    guestsLabel: "Gästeanzahl",
    dateLabel: "Datum",
    timeLabel: "Uhrzeit",
    notesLabel: "Besondere Wünsche / Notizen (Optional)",
    notesPlaceholder: "z.B. Außensitzplatz, Geburtstag",
    submitWhatsApp: "Über WhatsApp reservieren",
    instantConfirmation: "WhatsApp öffnet sich, die Filiale bestätigt",
  },
  it: {
    title: "Prenotazione Tavolo",
    subtitle: "Prenota il tuo tavolo da Ulaş Balıkçılık",
    branchLabel: "Filiale",
    nameLabel: "Nome Completo",
    namePlaceholder: "es: Mario Rossi",
    guestsLabel: "Numero di ospiti",
    dateLabel: "Data",
    timeLabel: "Ora",
    notesLabel: "Richieste particolari / Note (Opzionale)",
    notesPlaceholder: "es: Tavolo all'aperto, festa",
    submitWhatsApp: "Prenota su WhatsApp",
    instantConfirmation: "Si apre WhatsApp, la sede conferma",
  },
  es: {
    title: "Reserva de Mesa",
    subtitle: "Reserva tu mesa en Ulaş Balıkçılık",
    branchLabel: "Sucursal",
    nameLabel: "Nombre Completo",
    namePlaceholder: "ej: Juan Pérez",
    guestsLabel: "Número de personas",
    dateLabel: "Fecha",
    timeLabel: "Hora",
    notesLabel: "Peticiones especiales / Notas (Opcional)",
    notesPlaceholder: "ej: Mesa exterior, aniversario",
    submitWhatsApp: "Reservar por WhatsApp",
    instantConfirmation: "Se abre WhatsApp y la sucursal confirma",
  },
  zh: {
    title: "餐位预订",
    subtitle: "在 Ulaş Balıkçılık 预订您的专属餐位",
    branchLabel: "分店",
    nameLabel: "姓名",
    namePlaceholder: "例如：张先生",
    guestsLabel: "用餐人数",
    dateLabel: "日期",
    timeLabel: "时间",
    notesLabel: "特殊要求 / 备注（选填）",
    notesPlaceholder: "例如：室外座位、生日聚会",
    submitWhatsApp: "通过 WhatsApp 预订",
    instantConfirmation: "将打开 WhatsApp，由分店确认",
  },
};

const inputClass =
  "w-full rounded-lg border border-[#90C6DF]/40 bg-white px-3.5 py-2.5 text-sm text-[#2E3B44] placeholder:text-[#8AA5B5] focus:outline-none focus:border-[#0C96DF] focus:ring-2 focus:ring-[#0C96DF]/25 transition";
const labelClass =
  "flex items-center gap-1.5 text-xs font-bold text-[#2E3B44] mb-1.5 uppercase tracking-wide";

// Optional reservation form: branch routing plus date, time, party
// size, name and notes, every one of them optional (booking has no
// conditions). Submitting only opens WhatsApp with a ready message;
// the guest sends it and the branch confirms. Nothing is posted to
// this site. variant "page" adds the share-link button used on the
// shareable reservation page; the modal keeps the plain form.
export default function ReservationForm({
  lang = "tr",
  initialBranch = "cihangir",
  variant = "modal",
  headingLevel = 3,
}) {
  const t = reservationTranslations[lang] || reservationTranslations.en;
  const rc = reservationCopy(lang);
  const pc = reservationPageCopy(lang);
  const privacy = privacyCopy(lang);
  const prefix = lang === "tr" ? "" : `/${lang}`;
  const idPrefix = variant === "page" ? "res-page" : "res";
  const Heading = headingLevel === 2 ? "h2" : "h3";

  const [branch, setBranch] = useState(initialBranch);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState("2");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  // Branch-specific share links (/reservation?branch=maslak) preselect
  // that branch. Read on the client so the page itself stays static.
  useEffect(() => {
    if (variant !== "page") return undefined;
    const param = new URLSearchParams(window.location.search).get("branch");
    if (param !== "cihangir" && param !== "maslak") return undefined;
    const id = requestAnimationFrame(() => setBranch(param));
    return () => cancelAnimationFrame(id);
  }, [variant]);

  const branchCfg = ULAS_CONFIG.branches[branch];
  const branchHours =
    branchCfg?.hours && typeof branchCfg.hours[lang] === "string"
      ? branchCfg.hours[lang]
      : branchCfg?.hours?.tr || null;

  const whatsappUrl = buildWhatsAppReservationUrl({
    branch,
    name,
    date,
    time,
    guests,
    notes,
    langLabel: RESERVATION_LANG_LABELS_TR[lang] || null,
  });

  const today = new Date().toLocaleDateString("en-CA", {
    timeZone: "Europe/Istanbul",
  });

  const shareUrl = `https://www.ulasbalikcilik.com${prefix}/reservation`;
  const onShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: pc.heading, url: shareUrl });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Share sheet dismissed or clipboard unavailable: the page URL
      // itself is the shareable link, nothing else to do.
    }
  };

  return (
    <div>
      <div className="text-center mb-6">
        <Heading className="text-2xl sm:text-3xl font-black text-[#2E3B44] tracking-tight" style={{ fontFamily: "var(--font-cairo)" }}>
          {t.title}
        </Heading>
        <p className="text-[#53636E] text-xs sm:text-sm mt-1" style={{ fontFamily: "var(--font-inter)" }}>
          {t.subtitle}
        </p>
        <p className="text-[#06384E] text-sm font-bold mt-3" style={{ fontFamily: "var(--font-inter)" }}>
          {rc.line}
        </p>
        <a
          href={buildWhatsAppDirectReservationUrl(branch, RESERVATION_LANG_LABELS_TR[lang])}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1DA851] text-white font-bold text-base py-3.5 px-6 transition-colors shadow-lg"
        >
          <MessageCircle size={20} />
          <span>{rc.whatsappReserve} · {branchCfg?.name?.[lang] || branchCfg?.name?.tr}</span>
        </a>
        <p className="text-[#53636E] text-xs mt-3">{rc.formOptional}</p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (whatsappUrl) {
            trackEvent("reservation_whatsapp_click", {
              language: lang,
              branch,
              source: variant === "page" ? "reservation_page" : "form",
            });
            window.open(whatsappUrl, "_blank", "noopener,noreferrer");
          }
        }}
        className="space-y-4"
      >
        <div>
          <label htmlFor={`${idPrefix}-branch`} className={labelClass}>
            <MapPin size={14} className="text-[#0C96DF]" />
            <span>{t.branchLabel}</span>
          </label>
          <select
            id={`${idPrefix}-branch`}
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            className={inputClass}
          >
            {Object.values(ULAS_CONFIG.branches).map((b) => (
              <option key={b.id} value={b.id}>
                {b.name[lang] || b.name.tr}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${idPrefix}-name`} className={labelClass}>
            <User size={14} className="text-[#0C96DF]" />
            <span>{t.nameLabel} ({pc.optional})</span>
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.namePlaceholder}
            maxLength={80}
            autoComplete="name"
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor={`${idPrefix}-date`} className={labelClass}>
              <Calendar size={14} className="text-[#0C96DF]" />
              <span>{t.dateLabel} ({pc.optional})</span>
            </label>
            <input
              id={`${idPrefix}-date`}
              type="date"
              value={date}
              min={today}
              onChange={(e) => setDate(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor={`${idPrefix}-time`} className={labelClass}>
              <Clock size={14} className="text-[#0C96DF]" />
              <span>{t.timeLabel} ({pc.optional})</span>
            </label>
            <input
              id={`${idPrefix}-time`}
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor={`${idPrefix}-guests`} className={labelClass}>
            <Users size={14} className="text-[#0C96DF]" />
            <span>{t.guestsLabel} ({pc.optional})</span>
          </label>
          <select
            id={`${idPrefix}-guests`}
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className={inputClass}
          >
            <option value="">— ({pc.optional})</option>
            {Array.from({ length: 12 }, (_, i) => String(i + 1)).map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
            <option value="12+">12+</option>
          </select>
        </div>

        <div>
          <label htmlFor={`${idPrefix}-notes`} className={labelClass}>
            <MessageCircle size={14} className="text-[#0C96DF]" />
            <span>{t.notesLabel}</span>
          </label>
          <textarea
            id={`${idPrefix}-notes`}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={t.notesPlaceholder}
            rows={2}
            maxLength={300}
            className={`${inputClass} resize-none`}
          />
        </div>

        <p className="text-xs leading-relaxed text-[#53636E]">
          {privacy.formNotice}{" "}
          <Link
            prefetch={false}
            href={`${prefix}/kvkk`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#0773AC] underline underline-offset-2 hover:text-[#06384E]"
          >
            {privacy.formNoticeLink}
          </Link>
          .
        </p>

        <div className="pt-2">
          <button
            type="submit"
            disabled={!whatsappUrl}
            className="w-full py-4 px-6 rounded-xl bg-[#25D366] hover:bg-[#1DA851] disabled:bg-[#B9CBD4] disabled:cursor-not-allowed text-white font-bold text-base tracking-wide flex items-center justify-center gap-3 transition-colors shadow-lg"
          >
            <MessageCircle size={22} />
            <span>{t.submitWhatsApp}</span>
          </button>
          <p className="text-center text-xs font-semibold text-[#53636E] mt-3">
            {t.instantConfirmation}. {pc.confirmationNote}
          </p>
        </div>
      </form>

      {variant === "page" ? (
        <button
          type="button"
          onClick={onShare}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#90C6DF]/50 bg-white px-6 py-3 text-sm font-bold text-[#06384E] transition-colors hover:border-[#0C96DF] hover:text-[#0773AC]"
        >
          <Share size={17} />
          <span>{copied ? pc.copied : pc.share}</span>
        </button>
      ) : null}

      <p className="text-center text-[11px] text-[#53636E] mt-4">
        <span>{branchCfg?.address}</span>
        {branchHours && <span> • <bdi>{branchHours}</bdi></span>}
      </p>
    </div>
  );
}

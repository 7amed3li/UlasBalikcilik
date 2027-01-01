import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  TbMapPin as MapPin,
  TbPhone as Phone,
  TbClock as Clock,
  TbChevronRight as ChevronRight,
  TbChevronLeft as ChevronLeft,
  TbNavigation as Navigation,
} from "react-icons/tb";
import { FaStar, FaInstagram } from "react-icons/fa6";
import { BackToTopButton, CurrentYear, FooterReserveButton, OpenNowBadge, QuickLinksToggle, LazyRestaurantMap } from "./FooterIslands";
import { ULAS_CONFIG } from "../data/ulasConfig";
import { buildWhatsAppContactUrl } from "../lib/whatsappOrder";
import { GUIDE_HEADING, GUIDE_LABELS, GUIDE_SLUGS } from "../data/guideLinks";
import { RESERVATION_NAV_LABELS } from "../data/reservationPageCopy";
import { privacyCopy } from "../data/privacyCopy";

// Reservation strip copy in every locale, authored per language.
const RESERVE_STRIP = {
  tr: { kicker: "Ulaş Balıkçılık • İstanbul", heading: "Akşam sofranız için yerinizi ayırtın", button: "Rezervasyon Yap", top: "Yukarı", topLabel: "Yukarı çık", directions: "Yol Tarifi", newBadge: "Yeni" },
  en: { kicker: "Ulaş Balıkçılık • Istanbul", heading: "Reserve your table by the Black Sea catch", button: "Reserve a Table", top: "Top", topLabel: "Back to top", directions: "Directions", newBadge: "New" },
  ar: { kicker: "أولاش باليكتشيليك • إسطنبول", heading: "احجز طاولتك لمائدة البحر الأسود", button: "احجز طاولة", top: "الأعلى", topLabel: "العودة إلى الأعلى", directions: "الاتجاهات", newBadge: "جديد" },
  de: { kicker: "Ulaş Balıkçılık • Istanbul", heading: "Reservieren Sie Ihren Tisch für den Fang aus dem Schwarzen Meer", button: "Tisch reservieren", top: "Nach oben", topLabel: "Nach oben", directions: "Route", newBadge: "Neu" },
  fr: { kicker: "Ulaş Balıkçılık • Istanbul", heading: "Réservez votre table autour de la pêche de la mer Noire", button: "Réserver une table", top: "Haut", topLabel: "Retour en haut", directions: "Itinéraire", newBadge: "Nouveau" },
  ru: { kicker: "Ulaş Balıkçılık • Стамбул", heading: "Забронируйте столик к улову Чёрного моря", button: "Забронировать столик", top: "Наверх", topLabel: "Наверх", directions: "Маршрут", newBadge: "Новый" },
  es: { kicker: "Ulaş Balıkçılık • Estambul", heading: "Reserve su mesa para la pesca del mar Negro", button: "Reservar una mesa", top: "Arriba", topLabel: "Volver arriba", directions: "Cómo llegar", newBadge: "Nuevo" },
  it: { kicker: "Ulaş Balıkçılık • Istanbul", heading: "Prenota il tuo tavolo per il pescato del Mar Nero", button: "Prenota un tavolo", top: "Su", topLabel: "Torna su", directions: "Indicazioni", newBadge: "Nuovo" },
  fa: { kicker: "اولاش بالیک • استانبول", heading: "میزتان را برای صید دریای سیاه رزرو کنید", button: "رزرو میز", top: "بالا", topLabel: "بازگشت به بالا", directions: "مسیریابی", newBadge: "جدید" },
  zh: { kicker: "Ulaş Balıkçılık • 伊斯坦布尔", heading: "预订您的餐桌，品尝黑海渔获", button: "预订餐桌", top: "顶部", topLabel: "回到顶部", directions: "路线", newBadge: "新店" },
};


// Payment line in every locale. Wording is taken from the KVKK notice
// (src/data/privacyCopy.js), where this fact already lives in all ten
// languages, and moved into the footer so it sits on the buying path
// (home, menu, contact, reservation) instead of only on the legal page.
const PAYMENT_LINE = {
  tr: "Kapıda nakit ya da kartla ödeme. Sitede çevrimiçi ödeme yapılmaz.",
  en: "Cash or card at the door. There is no online payment on the site.",
  ar: "الدفع نقداً أو بالبطاقة عند الباب. لا يوجد دفع إلكتروني في الموقع.",
  de: "Bar oder Karte an der Tür. Es gibt keine Online-Zahlung auf der Website.",
  fr: "Espèces ou carte à la porte. Il n'y a pas de paiement en ligne sur le site.",
  ru: "Оплата наличными или картой у двери. Онлайн-оплаты на сайте нет.",
  es: "Efectivo o tarjeta en la puerta. No hay pago en línea en el sitio.",
  it: "Contanti o carta alla porta. Non c'è pagamento online sul sito.",
  fa: "پرداخت نقدی یا کارتی دم در. پرداخت آنلاین در سایت وجود ندارد.",
  zh: "到付现金或刷卡。网站没有在线支付。",
};

// Branch WhatsApp chat label and greeting in every locale.
const WHATSAPP_CHAT = {
  tr: { label: "WhatsApp ile Yaz", hello: "Merhaba, {branch} şubeniz hakkında bilgi almak istiyorum." },
  en: { label: "Chat on WhatsApp", hello: "Hello, I would like some information about your {branch} branch." },
  ar: { label: "راسلنا على واتساب", hello: "مرحباً، أريد معلومات عن فرع {branch}." },
  de: { label: "Per WhatsApp schreiben", hello: "Hallo, ich hätte gern eine Auskunft zu Ihrer Filiale {branch}." },
  fr: { label: "Écrire sur WhatsApp", hello: "Bonjour, je voudrais un renseignement sur votre restaurant {branch}." },
  ru: { label: "Написать в WhatsApp", hello: "Здравствуйте, хочу уточнить информацию о филиале {branch}." },
  es: { label: "Escribir por WhatsApp", hello: "Hola, quiero información sobre su sucursal {branch}." },
  it: { label: "Scrivere su WhatsApp", hello: "Buongiorno, vorrei un'informazione sulla sede {branch}." },
  fa: { label: "پیام در واتس‌اپ", hello: "سلام، درباره شعبه {branch} اطلاعاتی می‌خواهم." },
  zh: { label: "WhatsApp 联系我们", hello: "您好，我想咨询 {branch} 分店。" },
};

// Server-rendered footer. Back-to-top, reservation, open-now badge and
// the mobile quick-links toggle hydrate as small client islands.
export default function Footer({ lang = "tr", t = {} }) {
  const currentYear = new Date().getFullYear();
  const fc = t?.footer || {};
  const isRTL = lang === "ar" || lang === "fa";
  const ArrowIcon = isRTL ? ChevronLeft : ChevronRight;
  const prefix = lang === "tr" ? "" : `/${lang}`;
  const cihangir = ULAS_CONFIG?.branches?.cihangir || {};
  const maslak = ULAS_CONFIG?.branches?.maslak || {};
  const waChat = WHATSAPP_CHAT[lang] || WHATSAPP_CHAT.tr;
  const maslakHoursText =
    typeof maslak?.hours?.[lang] === "string" ? maslak.hours[lang] : maslak?.hours?.tr || "";
  const cihangirHoursText =
    typeof cihangir?.hours?.[lang] === "string"
      ? cihangir.hours[lang]
      : typeof cihangir?.hours?.tr === "string"
      ? cihangir.hours.tr
      : "Pzt–Cmt: 11:00–00:00 • Pazar: 13:00–00:00";

  return (
    <>
      <footer className="relative bg-gradient-to-b from-[#06384E] to-[#082A3A] text-[#F4F9FB] pt-16 pb-32 sm:pb-24 px-5 sm:px-8 border-t border-white/10 select-none">
        <div className="max-w-5xl mx-auto">
          {/* Top Luxury Reservation & Back-to-Top Strip */}
          <div className="pb-10 mb-10 border-b border-white/10 text-start">
            <div className="flex items-center justify-between gap-4 mb-3">
              <p className="lux-kicker text-[#90C6DF]">
                {RESERVE_STRIP[lang]?.kicker || RESERVE_STRIP.tr.kicker}
              </p>

              <BackToTopButton
                label={t?.aria?.backToTop || RESERVE_STRIP[lang]?.topLabel || RESERVE_STRIP.tr.topLabel}
                text={RESERVE_STRIP[lang]?.top || RESERVE_STRIP.tr.top}
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <h2 className="lux-serif text-[clamp(1.75rem,5vw,2.5rem)] text-white leading-[1.15] text-balance max-w-lg">
                {RESERVE_STRIP[lang]?.heading || RESERVE_STRIP.tr.heading}
              </h2>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <FooterReserveButton
                  isRTL={isRTL}
                  label={RESERVE_STRIP[lang]?.button || RESERVE_STRIP.tr.button}
                />
                <Link
                  prefetch={false}
                  href={`${prefix}/menu`}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-3 rounded-lg border border-white/40 hover:border-white hover:bg-white/10 text-white font-bold text-xs uppercase tracking-[0.2em] transition-colors duration-300"
                >
                  <span>{t?.orderOnline || "Online Sipariş"}</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Open 4-column editorial grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-white/10 text-start">
            {/* 1. Brand Anchor */}
            <div className="flex flex-col items-start">
              <div className="relative w-32 h-14 rounded-lg bg-[#F4F9FB] p-2 shadow-sm mb-4">
                <Image
                  src="/ulas-logo.webp"
                  alt="Ulaş Balıkçılık Logo"
                  fill
                  sizes="128px"
                  style={{ objectFit: "contain", padding: "4px" }}
                />
              </div>
              <p className="text-[#90C6DF] text-[11px] font-semibold tracking-[0.2em] uppercase mb-2.5">
                {t?.heroTagline || "Karadeniz'in Bereketi Soframızda"}
              </p>
              <p className="text-[#D6EBF5]/85 text-xs leading-relaxed mb-4">
                {t?.subtitle ||
                  "Cihangir ve Maslak 1453 şubelerimizde günlük taze Karadeniz balıkları, ızgaralar, tavalar ve deniz mezeleri."}
              </p>
              <p className="text-[#D6EBF5]/85 text-xs leading-relaxed mb-4">
                {PAYMENT_LINE[lang] || PAYMENT_LINE.tr}
              </p>
              <a
                href="https://www.instagram.com/ulasbalik_restaurant/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`@ulasbalik_restaurant ${t?.aria?.instagram || "Ulaş Balıkçılık Instagram hesabı"}`}
                className="lux-link inline-flex items-center gap-2 min-h-[40px] text-xs font-semibold text-[#5FB6E8] hover:text-[#D6EBF5] transition-colors"
              >
                <FaInstagram size={15} />
                <span>@ulasbalik_restaurant</span>
              </a>
            </div>

            {/* 2. Cihangir Branch */}
            <div className="flex flex-col items-start">
              <div className="flex items-center justify-between w-full mb-4 pb-2.5 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <h3 className="text-xs font-bold text-white tracking-[0.18em] uppercase">
                    Cihangir
                  </h3>
                  <OpenNowBadge lang={lang} />
                </div>
                <a href={cihangir.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F4F9FB] hover:text-white hover:underline underline-offset-4">
                  <FaStar size={11} className="text-[#EE7B3F]" />
                  <span>4.8 (604 Google)</span>
                </a>
              </div>

              <a
                href={cihangir.googleMapsUrl || cihangir.mapUrl || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 mb-3 text-[#D6EBF5]/85 hover:text-white transition-colors"
              >
                <MapPin size={15} className="text-[#90C6DF] mt-0.5 shrink-0" />
                <span className="text-xs leading-relaxed">
                  Kuloğlu, Liva Sk. No: 15/A,
                  <br />
                  34433 Beyoğlu/İstanbul
                </span>
              </a>

              <div className="flex items-start gap-2.5 mb-2 text-[#D6EBF5]/80">
                <Clock size={15} className="text-[#90C6DF] mt-0.5 shrink-0" />
                <span className="text-xs leading-relaxed"><bdi>{cihangirHoursText}</bdi></span>
              </div>

              <a
                href={cihangir.phoneHref || "tel:+902124342502"}
                className="inline-flex items-center gap-2.5 min-h-[44px] text-sm font-bold text-white hover:text-[#0C96DF] transition-colors"
              >
                <Phone size={15} className="text-[#0C96DF] shrink-0" />
                <span dir="ltr">{cihangir.confirmedPhone || "+90 212 434 25 02"}</span>
              </a>

              <a
                href={buildWhatsAppContactUrl("cihangir", waChat.hello.replace("{branch}", "Cihangir"))}
                target="_blank"
                rel="noopener noreferrer"
                className="lux-link inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold text-[#5FB6E8] hover:text-[#D6EBF5] transition-colors"
              >
                <span>{waChat.label}</span>
              </a>

              <a
                href={cihangir.googleMapsUrl || cihangir.mapUrl || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="lux-link inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold text-[#5FB6E8] hover:text-[#D6EBF5] transition-colors"
              >
                <Navigation size={13} />
                <span>{RESERVE_STRIP[lang]?.directions || RESERVE_STRIP.tr.directions}</span>
              </a>
            </div>

            {/* 3. Maslak 1453 Branch */}
            <div className="flex flex-col items-start">
              <div className="flex items-center justify-between w-full mb-4 pb-2.5 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <h3 className="text-xs font-bold text-white tracking-[0.18em] uppercase">
                    Maslak 1453
                  </h3>
                  <OpenNowBadge lang={lang} branch="maslak" />
                </div>
                <a href={maslak.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F4F9FB] hover:text-white hover:underline underline-offset-4">
                  <FaStar size={11} className="text-[#EE7B3F]" />
                  <span>4.9 (363 Google)</span>
                  {/* No badge in Turkish: the address below already starts
                      with "Yeni Ağaoğlu", so the badge read "Yeni Yeni"
                      on every Turkish page (cycles 313 and 322). */}
                  {lang !== "tr" ? (
                    <span className="text-[10px] text-[#90C6DF] font-medium">• {RESERVE_STRIP[lang]?.newBadge || RESERVE_STRIP.tr.newBadge}</span>
                  ) : null}
                </a>
              </div>

              <a
                href={maslak.mapUrl || maslak.yandexMapsUrl || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 mb-3 text-[#D6EBF5]/85 hover:text-white transition-colors"
              >
                <MapPin size={15} className="text-[#90C6DF] mt-0.5 shrink-0" />
                <span className="text-xs leading-relaxed">
                  Yeni Ağaoğlu Maslak 1453,
                  <br />
                  Maslak, Sarıyer/İstanbul
                </span>
              </a>

              {maslakHoursText ? (
                <div className="flex items-start gap-2.5 mb-2 text-[#D6EBF5]/80">
                  <Clock size={15} className="text-[#90C6DF] mt-0.5 shrink-0" />
                  <span className="text-xs leading-relaxed"><bdi>{maslakHoursText}</bdi></span>
                </div>
              ) : null}

              <a
                href={maslak.phoneHref || "tel:+902128135757"}
                className="inline-flex items-center gap-2.5 min-h-[44px] text-sm font-bold text-white hover:text-[#0C96DF] transition-colors"
              >
                <Phone size={15} className="text-[#0C96DF] shrink-0" />
                <span dir="ltr">{maslak.confirmedPhoneDisplay || "+90 212 813 57 57"}</span>
              </a>

              <a
                href={buildWhatsAppContactUrl("maslak", waChat.hello.replace("{branch}", "Maslak 1453"))}
                target="_blank"
                rel="noopener noreferrer"
                className="lux-link inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold text-[#5FB6E8] hover:text-[#D6EBF5] transition-colors"
              >
                <span>{waChat.label}</span>
              </a>

              <a
                href={maslak.mapUrl || maslak.yandexMapsUrl || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="lux-link inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold text-[#5FB6E8] hover:text-[#D6EBF5] transition-colors"
              >
                <Navigation size={13} />
                <span>{RESERVE_STRIP[lang]?.directions || RESERVE_STRIP.tr.directions}</span>
              </a>
            </div>

            {/* 4. Quick Links (collapsible on mobile, open on desktop) */}
            <div className="flex flex-col items-start">
              <QuickLinksToggle heading={fc.quickLinks || "Hızlı Bağlantılar"}>
                <li>
                  <Link prefetch={false}
                    href={prefix || "/"}
                    className="text-[#D6EBF5]/85 hover:text-white transition-colors inline-flex items-center gap-1.5 min-h-[40px]"
                  >
                    <ArrowIcon size={13} className="text-[#0C96DF]" />
                    <span>{fc.home || "Ana Sayfa"}</span>
                  </Link>
                </li>
                <li>
                  <Link prefetch={false}
                    href={`${prefix}/menu`}
                    className="text-white hover:text-[#0C96DF] transition-colors inline-flex items-center gap-1.5 min-h-[40px] font-semibold"
                  >
                    <ArrowIcon size={13} className="text-[#0C96DF]" />
                    <span>{fc.menu || "Dijital Menü"}</span>
                  </Link>
                </li>
                <li>
                  <Link prefetch={false}
                    href={`${prefix}/about`}
                    className="text-[#D6EBF5]/85 hover:text-white transition-colors inline-flex items-center gap-1.5 min-h-[40px]"
                  >
                    <ArrowIcon size={13} className="text-[#0C96DF]" />
                    <span>{fc.about || "Hakkımızda"}</span>
                  </Link>
                </li>
                <li>
                  <Link prefetch={false}
                    href={`${prefix}/contact`}
                    className="text-[#D6EBF5]/85 hover:text-white transition-colors inline-flex items-center gap-1.5 min-h-[40px]"
                  >
                    <ArrowIcon size={13} className="text-[#0C96DF]" />
                    <span>{fc.contact || "Şubeler & İletişim"}</span>
                  </Link>
                </li>
                <li>
                  <Link prefetch={false}
                    href={`${prefix}/reservation`}
                    className="text-[#D6EBF5]/85 hover:text-white transition-colors inline-flex items-center gap-1.5 min-h-[40px]"
                  >
                    <ArrowIcon size={13} className="text-[#0C96DF]" />
                    <span>{RESERVATION_NAV_LABELS[lang] || RESERVATION_NAV_LABELS.en}</span>
                  </Link>
                </li>
                <li>
                  <Link prefetch={false}
                    href={`${prefix}/kvkk`}
                    className="text-[#D6EBF5]/85 hover:text-white transition-colors inline-flex items-center gap-1.5 min-h-[40px]"
                  >
                    <ArrowIcon size={13} className="text-[#0C96DF]" />
                    <span>{privacyCopy(lang).footerLabel}</span>
                  </Link>
                </li>
              </QuickLinksToggle>
            </div>
          </div>

          {/* Guides: always visible, readable size, own section */}
          <nav
            aria-label={GUIDE_HEADING[lang] || GUIDE_HEADING.en}
            className="py-10 border-b border-white/10 text-start"
          >
            <h3 className="text-base sm:text-lg font-bold text-white mb-5">
              {GUIDE_HEADING[lang] || GUIDE_HEADING.en}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1">
              {GUIDE_SLUGS.map((slug) => (
                <li key={slug}>
                  <Link prefetch={false}
                    href={`/${lang}/guide/${slug}`}
                    className="text-[15px] leading-snug text-[#D6EBF5] hover:text-white underline decoration-[#0C96DF]/60 underline-offset-4 hover:decoration-white transition-colors inline-flex items-center gap-2 min-h-[44px] py-1"
                  >
                    <ArrowIcon size={15} className="text-[#0C96DF] shrink-0" />
                    <span>{GUIDE_LABELS[slug][lang] || GUIDE_LABELS[slug].en}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Interactive Map Strip */}
          <div className="py-8 border-b border-white/10">
            <LazyRestaurantMap heightClass="h-44 sm:h-52" />
          </div>

          {/* Bottom Colophon Bar */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-start">
            <p className="text-[#D6EBF5]/75 text-xs">
              &copy; <CurrentYear serverYear={currentYear} /> Ulaş Balıkçılık (Cihangir &amp; Maslak 1453).{" "}
              {fc.rights || "Tüm Hakları Saklıdır."}
            </p>
            <p className="text-[#90C6DF] text-[11px] flex items-center gap-1.5">
              <span>{fc.madeBy || "Tasarım ve geliştirme:"}</span>
              <a
                href={`https://www.hamedmohamed.dev/${
                  lang === "tr" || lang === "ar" ? lang : "en"
                }`}
                target="_blank"
                rel="noopener"
                className="hover:opacity-80 transition-opacity underline underline-offset-4 font-semibold"
              >
                {lang === "ar" || lang === "fa"
                  ? "حامد محمد"
                  : lang === "ru"
                  ? "Хамед Мохамед"
                  : "Hamed Mohamed"}
              </a>
            </p>
          </div>
        </div>
      </footer>

    </>
  );
}

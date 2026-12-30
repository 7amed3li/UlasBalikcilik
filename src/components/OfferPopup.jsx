"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { WHATSAPP_DISCOUNT } from "@/data/ulasConfig";
import { trackEvent } from "@/lib/trackingUtils";

const COPY = {
  tr: { tag: "ONLINE SİPARİŞE ÖZEL", percent: "%15", word: "İNDİRİM", slogan: "Sofranız büyüsün, hesabınız küçülsün.", condition: "İndirim sonrası ödenecek tutar en az 1.000 TL olmalıdır.", cta: "İndirimli Sipariş Ver", close: "Kapat", alt: "Ulaş Balıkçılık ızgara levrek ve mezeler" },
  en: { tag: "ONLINE ORDERS ONLY", percent: "15%", word: "OFF", slogan: "A fuller table, a smaller bill.", condition: "The amount payable after the discount must be at least TRY 1,000.", cta: "Order with the Discount", close: "Close", alt: "Grilled sea bass and meze at Ulaş Balıkçılık" },
  ar: { tag: "خاص بالطلب أونلاين", percent: "15%", word: "خصم", slogan: "سفرة أكبر، وحساب أصغر.", condition: "يجب أن يكون المبلغ المستحق بعد الخصم 1.000 ليرة تركية على الأقل.", cta: "اطلب بالخصم", close: "إغلاق", alt: "قاروص مشوي ومقبلات في مطعم أولاش باليك" },
  ru: { tag: "ТОЛЬКО ОНЛАЙН-ЗАКАЗ", percent: "15%", word: "СКИДКА", slogan: "Стол богаче, счёт меньше.", condition: "Сумма к оплате после скидки должна быть не менее 1 000 TL.", cta: "Заказать со скидкой", close: "Закрыть", alt: "Сибас на гриле и мезе в Ulaş Balıkçılık" },
  fa: { tag: "ویژه سفارش آنلاین", percent: "15%", word: "تخفیف", slogan: "سفره بزرگ‌تر، صورت‌حساب کوچک‌تر.", condition: "مبلغ قابل پرداخت پس از تخفیف باید حداقل ۱٬۰۰۰ لیر باشد.", cta: "سفارش با تخفیف", close: "بستن", alt: "ماهی سی‌باس کبابی و مزه در اولاش بالک" },
  fr: { tag: "COMMANDES EN LIGNE", percent: "15 %", word: "DE RÉDUCTION", slogan: "Une table plus généreuse, une addition plus légère.", condition: "Le montant à payer après réduction doit être d’au moins 1 000 TL.", cta: "Commander avec la réduction", close: "Fermer", alt: "Bar grillé et mezzés chez Ulaş Balıkçılık" },
  de: { tag: "NUR ONLINE-BESTELLUNG", percent: "15 %", word: "RABATT", slogan: "Mehr auf dem Tisch, weniger auf der Rechnung.", condition: "Der Zahlbetrag nach dem Rabatt muss mindestens 1.000 TL betragen.", cta: "Mit Rabatt bestellen", close: "Schließen", alt: "Gegrillter Wolfsbarsch und Meze bei Ulaş Balıkçılık" },
  it: { tag: "SOLO ORDINI ONLINE", percent: "15%", word: "DI SCONTO", slogan: "Una tavola più ricca, un conto più leggero.", condition: "L’importo da pagare dopo lo sconto deve essere di almeno 1.000 TL.", cta: "Ordina con lo sconto", close: "Chiudi", alt: "Branzino alla griglia e antipasti da Ulaş Balıkçılık" },
  es: { tag: "SOLO PEDIDOS ONLINE", percent: "15%", word: "DE DESCUENTO", slogan: "Una mesa más grande, una cuenta más pequeña.", condition: "El importe a pagar tras el descuento debe ser de al menos 1.000 TL.", cta: "Pedir con descuento", close: "Cerrar", alt: "Lubina a la parrilla y mezze en Ulaş Balıkçılık" },
  zh: { tag: "仅限在线订餐", percent: "15%", word: "优惠", slogan: "餐桌更丰盛，账单更轻松。", condition: "折扣后应付金额至少为 1,000 土耳其里拉。", cta: "享优惠订餐", close: "关闭", alt: "Ulaş Balıkçılık 烤海鲈鱼和前菜" },
};

const DISMISS_KEY = "ulas-offer-popup-dismissed-until";
const SESSION_KEY = "ulas-offer-popup-shown";

export default function OfferPopup({ lang = "tr" }) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);
  const copy = COPY[lang] || COPY.tr;
  const rtl = lang === "ar" || lang === "fa";
  const menuHref = lang === "tr" ? "/menu" : `/${lang}/menu`;

  const dismiss = useCallback((rememberDays = 7) => {
    setOpen(false);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
      if (rememberDays > 0) {
        localStorage.setItem(DISMISS_KEY, String(Date.now() + rememberDays * 24 * 60 * 60 * 1000));
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (pathname.startsWith("/admin")) return undefined;
    let dismissedUntil = 0;
    let shown = false;
    try {
      dismissedUntil = Number(localStorage.getItem(DISMISS_KEY) || 0);
      shown = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {}
    if (shown || dismissedUntil > Date.now()) return undefined;

    let done = false;
    const show = () => {
      if (done) return;
      done = true;
      try { sessionStorage.setItem(SESSION_KEY, "1"); } catch {}
      setOpen(true);
      trackEvent("offer_popup_view", { language: lang });
    };
    const timer = window.setTimeout(show, 8000);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= 0.4) show();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname, lang]);

  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") dismiss();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, dismiss]);

  if (!open || pathname.startsWith("/admin")) return null;

  return (
    <div
      className="fixed inset-0 z-[99995] flex items-end justify-center p-3 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${copy.percent} ${copy.word}`}
      dir={rtl ? "rtl" : "ltr"}
    >
      <button
        type="button"
        aria-label={copy.close}
        onClick={() => dismiss()}
        className="absolute inset-0 bg-[#02131d]/55 backdrop-blur-[2px]"
      />
      <section className="relative h-[min(76vh,660px)] w-full max-w-[430px] overflow-hidden rounded-[30px] bg-[#06384e] text-white shadow-[0_30px_85px_rgba(0,0,0,.55)] sm:h-[620px] sm:max-w-[560px]">
        <img
          src="/images/offer-levrek.webp"
          alt={copy.alt}
          className={`absolute top-0 h-full w-[94%] object-cover ${rtl ? "-left-[20%] [clip-path:polygon(0_0,71%_0,100%_100%,0_100%)]" : "-right-[20%] [clip-path:polygon(29%_0,100%_0,100%_100%,0_100%)]"}`}
          style={{ objectPosition: "center 58%" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: rtl
              ? "linear-gradient(270deg, rgba(6,56,78,.995) 0%, rgba(6,56,78,.96) 39%, rgba(6,56,78,.72) 63%, rgba(6,56,78,.04) 88%)"
              : "linear-gradient(90deg, rgba(6,56,78,.995) 0%, rgba(6,56,78,.96) 39%, rgba(6,56,78,.72) 63%, rgba(6,56,78,.04) 88%)",
          }}
        />
        <img
          src="/images/ulas-logo-light.png"
          alt="Ulaş Balık"
          className={`absolute top-5 z-10 w-[142px] drop-shadow-[0_4px_14px_rgba(0,0,0,.45)] sm:w-[170px] ${rtl ? "right-[22px]" : "left-[22px]"}`}
        />
        <button
          ref={closeRef}
          type="button"
          aria-label={copy.close}
          onClick={() => dismiss()}
          className={`absolute top-4 z-20 grid h-12 w-12 place-items-center rounded-full bg-white text-[30px] leading-none text-[#102a36] shadow-[0_8px_24px_rgba(0,0,0,.3)] ${rtl ? "left-4" : "right-4"}`}
        >
          ×
        </button>
        <div className={`absolute top-[112px] z-10 w-[270px] sm:top-[132px] sm:w-[330px] ${rtl ? "right-[22px]" : "left-[22px]"}`}>
          <span className="inline-block rounded-full bg-[#ee7b3f] px-3 py-1.5 text-[11.5px] font-black tracking-[.09em] text-white">
            {copy.tag}
          </span>
          <div className="mt-2 text-[104px] font-black leading-[.87] tracking-[-.065em] [text-shadow:0_6px_28px_rgba(0,0,0,.42)] sm:text-[126px]" dir="ltr" style={{ textAlign: rtl ? "right" : "left" }}>
            {lang === "tr" ? (<><span className="text-[#ffb25e]">%</span>{WHATSAPP_DISCOUNT.percent}</>) : copy.percent}
          </div>
          <h2 className="m-0 text-[38px] font-black leading-none sm:text-[46px]">{copy.word}</h2>
          <p className="mt-4 max-w-[15em] font-serif text-[25px] font-bold leading-[1.16] [text-shadow:0_3px_16px_rgba(0,0,0,.65)] sm:text-[30px]">
            {copy.slogan}
          </p>
          <p className="mt-4 max-w-[252px] text-[12.5px] font-semibold leading-[1.42] text-white/90 [text-shadow:0_2px_10px_rgba(0,0,0,.72)] sm:max-w-[300px] sm:text-[14px]">
            {copy.condition}
          </p>
        </div>
        <Link
          href={menuHref}
          onClick={() => { trackEvent("offer_popup_click", { language: lang }); dismiss(0); }}
          className="absolute bottom-[18px] left-[18px] right-[18px] z-10 flex h-[62px] items-center justify-center gap-2 rounded-[17px] bg-[#128c4a] text-[19px] font-black text-white shadow-[0_14px_32px_rgba(0,0,0,.32)] transition hover:bg-[#0f7a3f] focus:outline-none focus:ring-4 focus:ring-white/70"
        >
          {copy.cta}
          <span aria-hidden="true" className={rtl ? "-scale-x-100" : ""}>↗</span>
        </Link>
      </section>
    </div>
  );
}

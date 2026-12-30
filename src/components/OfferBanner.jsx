"use client";

import Image from "next/image";
import Link from "next/link";
import { GUIDE_LABELS } from "@/data/guideLinks";
import { trackEvent } from "@/lib/trackingUtils";

// First-screen 15% offer card, adapted from the approved Kardeşler
// pattern to Ulaş identity: real dish photo, logo, one big percent,
// exact condition in small print, no crossed-out prices. The percent
// and the 1,000 TL payable-after-discount condition are the confirmed
// offer (WHATSAPP_DISCOUNT in ulasConfig); the cart applies it
// automatically and shows progress toward it.
const COPY = {
  tr: { tag: "WhatsApp siparişine özel", percent: "%15", word: "İNDİRİM", line: "Menüden sepetini kur, indirim otomatik uygulansın.", condition: "İndirim sonrası ödenecek tutar en az 1.000 TL olduğunda geçerlidir. Cihangir ve Maslak 1453.", cta: "İndirimli Sipariş Ver", alt: "Ulaş Balıkçılık ızgara levrek ve mezeler" },
  en: { tag: "WhatsApp orders only", percent: "15%", word: "OFF", line: "Build your basket from the menu and the discount applies automatically.", condition: "Valid when the amount payable after the discount is at least TRY 1,000. Cihangir and Maslak 1453.", cta: "Order with the Discount", alt: "Grilled sea bass and meze at Ulaş Balıkçılık" },
  ar: { tag: "خاص بطلب واتساب", percent: "15%", word: "خصم", line: "كوّن سلتك من القائمة ويُطبق الخصم تلقائياً.", condition: "يسري عندما يكون المبلغ المستحق بعد الخصم 1.000 ليرة تركية على الأقل. جيهانغير ومسلك 1453.", cta: "اطلب بالخصم", alt: "قاروص مشوي ومقبلات في مطعم أولاش باليك" },
  ru: { tag: "Только заказ в WhatsApp", percent: "15%", word: "СКИДКА", line: "Соберите корзину в меню, скидка применится автоматически.", condition: "Действует, когда сумма к оплате после скидки не менее 1 000 TL. Джихангир и Маслак 1453.", cta: "Заказать со скидкой", alt: "Сибас на гриле и мезе в Ulaş Balıkçılık" },
  fa: { tag: "ویژه سفارش واتس‌اپ", percent: "15%", word: "تخفیف", line: "سبدتان را از منو بسازید تا تخفیف خودکار اعمال شود.", condition: "وقتی مبلغ قابل پرداخت پس از تخفیف حداقل ۱٬۰۰۰ لیر باشد معتبر است. جیهانگیر و مسلک ۱۴۵۳.", cta: "سفارش با تخفیف", alt: "ماهی سی‌باس کبابی و مزه در اولاش بالک" },
  fr: { tag: "Commandes WhatsApp", percent: "15 %", word: "DE RÉDUCTION", line: "Composez votre panier depuis le menu, la réduction s’applique automatiquement.", condition: "Valable lorsque le montant à payer après réduction est d’au moins 1 000 TL. Cihangir et Maslak 1453.", cta: "Commander avec la réduction", alt: "Bar grillé et mezzés chez Ulaş Balıkçılık" },
  de: { tag: "Nur WhatsApp-Bestellung", percent: "15 %", word: "RABATT", line: "Stellen Sie Ihren Korb im Menü zusammen, der Rabatt wird automatisch angewendet.", condition: "Gültig, wenn der Zahlbetrag nach dem Rabatt mindestens 1.000 TL beträgt. Cihangir und Maslak 1453.", cta: "Mit Rabatt bestellen", alt: "Gegrillter Wolfsbarsch und Meze bei Ulaş Balıkçılık" },
  it: { tag: "Solo ordini WhatsApp", percent: "15%", word: "DI SCONTO", line: "Componi il carrello dal menu e lo sconto si applica automaticamente.", condition: "Valido quando l’importo da pagare dopo lo sconto è di almeno 1.000 TL. Cihangir e Maslak 1453.", cta: "Ordina con lo sconto", alt: "Branzino alla griglia e antipasti da Ulaş Balıkçılık" },
  es: { tag: "Solo pedidos por WhatsApp", percent: "15%", word: "DE DESCUENTO", line: "Arma tu cesta desde el menú y el descuento se aplica automáticamente.", condition: "Válido cuando el importe a pagar tras el descuento es de al menos 1.000 TL. Cihangir y Maslak 1453.", cta: "Pedir con descuento", alt: "Lubina a la parrilla y mezze en Ulaş Balıkçılık" },
  zh: { tag: "仅限 WhatsApp 订餐", percent: "15%", word: "优惠", line: "从菜单组建购物车，优惠自动生效。", condition: "折扣后应付金额至少为 1,000 土耳其里拉时有效。Cihangir 与 Maslak 1453。", cta: "享优惠订餐", alt: "Ulaş Balıkçılık 烤海鲈鱼和前菜" },
};

export default function OfferBanner({ lang = "tr", placement = "page", className = "" }) {
  const copy = COPY[lang] || COPY.tr;
  const rtl = lang === "ar" || lang === "fa";
  const prefix = lang === "tr" ? "" : `/${lang}`;
  const guideLabel = GUIDE_LABELS["whatsapp-fish-order-discount"]?.[lang];
  return (
    <section
      dir={rtl ? "rtl" : "ltr"}
      aria-label={`${copy.percent} ${copy.word}`}
      className={`relative overflow-hidden rounded-3xl bg-[#06384E] text-white shadow-md ${className}`}
    >
      <div className="grid sm:grid-cols-[1.25fr_1fr]">
        <div className="relative z-10 p-5 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="inline-flex rounded-lg bg-white px-2 py-1">
              <Image src="/ulas-logo.webp" alt="Ulaş Balıkçılık" width={92} height={34} className="h-7 w-auto object-contain" />
            </span>
            <span className="rounded-full bg-[#EE7B3F] px-3 py-1 text-[11px] font-black uppercase tracking-wide">
              {copy.tag}
            </span>
          </div>
          <p className="mt-4 flex flex-wrap items-baseline gap-x-3 leading-none">
            <span dir="ltr" className="text-6xl font-black tracking-tight text-[#FFB25E] sm:text-7xl">{copy.percent}</span>
            <span className="text-3xl font-black sm:text-4xl">{copy.word}</span>
          </p>
          <p className="mt-3 max-w-md text-sm font-semibold leading-relaxed text-[#D6EBF5] sm:text-base">{copy.line}</p>
          <p className="mt-2 max-w-md text-xs font-medium leading-relaxed text-white/85">{copy.condition}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              prefetch={false}
              href={`${prefix}/menu`}
              onClick={() => trackEvent("offer_banner_click", { language: lang, placement })}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-black text-[#06384E] transition-colors hover:bg-[#1DA851] hover:text-white"
            >
              {copy.cta}
              <span aria-hidden="true" className={rtl ? "-scale-x-100" : ""}>↗</span>
            </Link>
            {guideLabel ? (
              <Link
                prefetch={false}
                href={`/${lang}/guide/whatsapp-fish-order-discount`}
                className="text-sm font-bold text-[#D6EBF5] underline underline-offset-4 hover:text-white"
              >
                {guideLabel}
              </Link>
            ) : null}
          </div>
        </div>
        <div className="relative min-h-[190px] sm:min-h-full">
          <Image
            src="/images/offer-levrek.webp"
            alt={copy.alt}
            fill
            sizes="(max-width: 640px) 100vw, 420px"
            className="object-cover"
            style={{ objectPosition: "center 58%" }}
          />
        </div>
      </div>
    </section>
  );
}

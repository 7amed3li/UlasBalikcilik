import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ULAS_CONFIG } from "@/data/ulasConfig";
import { HeroMedia, ReserveButton, PriceText } from "./HomeIslands";
import { CIHANGIR_BRANCH_PHOTO, CIHANGIR_BRANCH_PHOTO_ALT } from "@/data/branchPhotos";
import { formatWhatsAppDiscountOffer } from "@/lib/whatsappDiscount";
import { reservationCopy, RESERVATION_LANG_LABELS_TR } from "@/data/reservationCopy";
import { buildWhatsAppDirectReservationUrl } from "@/lib/whatsappOrder";
import OfferBanner from "@/components/OfferBanner";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import ContextualGuideLinks from "@/components/ContextualGuideLinks";

// Server component: the whole homepage renders on the server in the
// route language. Only the hero video, reservation button and live
// price labels hydrate, as small client islands.

/* Palette — logo hue line, 60-30-10 */
const C = {
  sea: "#06384E",
  abyss: "#082A3A",
  mid: "#104760",
  foam: "#F4F9FB",
  tint1: "#D6EBF5",
  tint2: "#E7F3F9",
  haze: "#90C6DF",
  azure: "#0773AC",
  ink: "#2E3B44",
  soft: "#53636E",
  sand: "#F1E8D8",
  amber: "#F28C4F",
  amberDeep: "#B23E0E",
};

const PHONE_MASLAK = { display: "+90 212 813 57 57", href: "tel:+902128135757" };
const PHONE_CIHANGIR = { display: "+90 212 434 25 02", href: "tel:+902124342502" };

const SIGNATURE = [
  {
    id: "levrek_izgara",
    name: "Levrek Izgara",
    line: "Kömür ateşinde derisi çıtır, içi sulu, bütün levrek.",
    src: "/images/ulas_photos/levrek-izgara.webp",
  },
  {
    id: "hamsi_tava",
    name: "Hamsi Tava",
    line: "Mısır ununa bulanıp tavada çıtırdayan Karadeniz hamsisi.",
    src: "/images/ulas_photos/KL20-hamsi-tava.webp",
    lead: true,
  },
  {
    id: "kalamar_tava",
    name: "Kalamar Tava",
    line: "Altın sarısı çıtır kaplama, içi yumuşacık taze kalamar.",
    src: "/images/ulas_photos/kalamar-tava.webp",
  },
];

const MORE = [
  { id: "cipura_izgara", name: "Çipura Izgara", line: "Zeytinyağı ve deniz tuzuyla, ızgarada tam kıvamında." },
  { id: "fener_kavurma", name: "Fener Kavurma", line: "Sebze ve özel sosla sotelenir, güveçte sıcak servis edilir." },
  { id: "jumbo_karides", name: "Jumbo Karides", line: "Izgara ateşinde, sarımsak ve tereyağı dokunuşuyla." },
  { id: "midye_dolma", name: "Midye Dolma", line: "Baharatlı iç pilavla doldurulur, limonla servis edilir; adet fiyatıdır." },
];

const MEZE = [
  { id: "ahtapot_salatasi", name: "Ahtapot Salatası" },
  { id: "isli_midye", name: "İsli Midye" },
  { id: "lekarda", name: "Lakerda" },
  { id: "ciroz", name: "Çiroz" },
  { id: "saksuka_ulas", name: "Şakşuka" },
  { id: "haydari", name: "Haydari" },
];

const CHAPTERS = [
  { n: "01", title: "Deniz", text: "Karadeniz'in günlük avı, mevsiminde seçilir.", bg: C.foam },
  { n: "02", title: "Hal", text: "Şefimiz her gece 01.00'de halde balığı tek tek eliyle seçer.", bg: C.sand },
  { n: "03", title: "Sofra", text: "Tezgâhtan çıkıp aile masasına gelir.", bg: C.tint2 },
];

/* Numbered typographic section marker — replaces the tracked eyebrow kicker */
function Marker({ children, tone = C.soft, className = "" }) {
  return (
    <p className={`font-mono text-[11px] font-medium uppercase tracking-[0.18em] ${className}`} style={{ color: tone }}>
      {children}
    </p>
  );
}

function Stars({ n = 5, size = 11 }) {
  return (
    <span aria-hidden="true" className="inline-flex gap-[3px] align-middle">
      {Array.from({ length: n }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={C.amber}>
          <path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7.3L12 17.8 5.7 21.5l1.7-7.3L2 9.5l7.1-.6L12 2z" />
        </svg>
      ))}
    </span>
  );
}

function Leader({ name, price, big = false }) {
  return (
    <div className="flex items-baseline gap-3">
      <h3 className={`lux-serif ${big ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"} leading-none`} style={{ color: C.ink }}>
        {name}
      </h3>
      <span className="flex-1 translate-y-[-4px] border-b border-dotted" style={{ borderColor: C.haze }} />
      <span className="lux-sans text-sm sm:text-base font-semibold tabular-nums" style={{ color: C.amberDeep }}>
        {price}
      </span>
    </div>
  );
}

export function LuxHeader({ extra = null }) {
  const links = [
    { href: "/menu", label: "Menü" },
    { href: "/about", label: "Hikayemiz" },
    { href: "#subeler", label: "Şubelerimiz" },
    { href: "/contact", label: "İletişim" },
  ];
  return (
    <header
      className="sticky top-0 z-40 border-b"
      style={{ background: C.foam, borderColor: C.tint1 }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3 sm:px-10">
        <Link href="/" prefetch={false} aria-label="Ulaş Balıkçılık" className="shrink-0">
          <Image src="/ulas-logo.webp" alt="Ulaş Balıkçılık" width={150} height={56} className="h-10 w-auto sm:h-12" priority />
        </Link>
        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <Link key={l.label} href={l.href} prefetch={false} className="lux-link lux-sans text-[13px] tracking-wide" style={{ color: C.ink }}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          {extra}
          <a
            href={PHONE_MASLAK.href}
            className="lux-sans inline-flex flex-col items-center px-5 py-2 text-white transition-colors duration-300 hover:bg-[#104760]"
            style={{ background: C.azure }}
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">Rezervasyon</span>
            <span dir="ltr" className="text-[11px] opacity-90 tabular-nums">{PHONE_MASLAK.display}</span>
          </a>
        </div>
      </div>
      <nav className="flex justify-center gap-6 border-t px-5 py-2 md:hidden" style={{ borderColor: C.tint1 }}>
        {links.map((l) => (
          <Link key={l.label} href={l.href} prefetch={false} className="lux-sans text-[12px]" style={{ color: C.ink }}>
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

function Hero({ h, lang, offer }) {
  const prefix = lang === "tr" ? "" : `/${lang}`;
  return (
    <section
      className="relative flex min-h-[85vh] md:min-h-[calc(100vh-110px)] items-end overflow-hidden"
      style={{ background: C.sea }}
    >
      <HeroMedia />

      {/* Balanced dark-sea scrim so the background video stays atmospheric while hero typography remains crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,56,78,0.38) 0%, rgba(6,56,78,0.52) 45%, rgba(6,56,78,0.86) 76%, rgba(8,42,58,0.96) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-36 pb-32 sm:px-6 md:pt-20 md:pb-20">
        <h1>
          <span className="lux-sans mb-4 block text-[11px] font-semibold uppercase tracking-[0.22em] drop-shadow-[0_1px_8px_rgba(0,0,0,0.5)] md:mb-8" style={{ color: C.tint1 }}>
            {h.eyebrow || "Ulaş Balıkçılık · Cihangir ve Maslak 1453"}
          </span>
          <span className="lux-serif block text-[clamp(2.6rem,11vw,8rem)] leading-[0.96] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
            {h.titleLine1 || "Karadeniz'in"}
            <br />
            {h.titleLine2 || "Bereketi Soframızda"}
          </span>
        </h1>

        {/* Variant 2 (Hamed's pick): actions sit on the photo, one dominant
            primary, reservation quiet, branches as dark pills, discount pill. */}
        <div className="mt-6 max-w-[560px] md:mt-10">
          <Link
            prefetch={false}
            href={`${prefix}/menu`}
            className="lux-sans flex min-h-[54px] w-full items-center justify-center rounded-full bg-[#0773AC] px-8 py-3.5 text-[13px] font-extrabold uppercase tracking-[0.18em] text-white shadow-lg transition-colors duration-300 hover:bg-[#104760]"
          >
            {h.ctaMenu || "Menüyü Keşfet"}
          </Link>
          <ReserveButton
            label={
              <>
                {h.ctaReserve || "Rezervasyon Yap"}
                <span aria-hidden="true" className="text-[17px] leading-none text-[#F2A65A] rtl:-scale-x-100">→</span>
              </>
            }
            className="lux-sans mt-1.5 flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 px-8 py-3 text-[13px] font-extrabold uppercase tracking-[0.14em] text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.65)] transition-colors duration-300 hover:text-[#F2A65A]"
          />
          <div className="mt-2 mb-2.5 flex items-center gap-3" aria-hidden="true">
            <span className="h-px flex-1 bg-[#D6EBF5]/45" />
            <span className="lux-sans text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#D6EBF5] drop-shadow-[0_1px_6px_rgba(0,0,0,0.7)]">
              {reservationCopy(lang).heroDivider}
            </span>
            <span className="h-px flex-1 bg-[#D6EBF5]/45" />
          </div>
          <div className="flex gap-2.5">
            {[
              ["cihangir", "Cihangir"],
              ["maslak", "Maslak 1453"],
            ].map(([branchId, branchName]) => (
              <a
                key={branchId}
                href={buildWhatsAppDirectReservationUrl(branchId, RESERVATION_LANG_LABELS_TR[lang])}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${reservationCopy(lang).whatsappReserve} · ${branchName}`}
                className="lux-sans flex min-h-[48px] flex-1 items-center justify-center gap-[7px] rounded-full border border-[#D6EBF5]/55 bg-[#082A3A]/75 px-4 py-3 text-[13.5px] font-extrabold text-white transition-colors duration-300 hover:bg-[#082A3A]/90"
              >
                <span className="text-[#25D366]"><WhatsAppIcon size={17} /></span>
                <span>{branchName}</span>
              </a>
            ))}
          </div>
          {offer?.title && (
            <Link
              prefetch={false}
              href={`${prefix}/menu`}
              className="lux-sans mt-3 flex items-center gap-[11px] rounded-full border-[1.5px] border-[#90C6DF] bg-white py-2 pe-2.5 ps-2 shadow-lg transition-colors duration-300 hover:border-[#0773AC]"
            >
              <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-[#25D366] text-white">
                <WhatsAppIcon size={20} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-extrabold leading-tight text-[#12303D]">{offer.title}</span>
                <span className="block text-[10.5px] leading-snug text-[#5C737C]">{offer.condition}</span>
              </span>
              <span className="ms-auto flex-none rounded-full bg-[#06384E] px-[13px] py-2 text-[17px] font-extrabold leading-none text-white">
                {offer.percent}
              </span>
            </Link>
          )}
        </div>
      </div>

    </section>
  );
}

function Manifesto({ h }) {
  return (
    <section id="manifesto" className="flex min-h-[58vh] items-center px-6 py-16 md:min-h-screen md:py-24" style={{ background: C.foam }}>
      <div className="mx-auto max-w-4xl">
        <Marker className="mb-6">{h.manifestoMarker || "Biz Kimiz?"}</Marker>
        <p className="lux-serif text-[clamp(2rem,5vw,3.75rem)] leading-[1.15]" style={{ color: C.ink }}>
          {h.manifestoLead || "Denizin en tazesini, usta ellerde ve doğru pişirme teknikleriyle sofranıza getiriyoruz."}
        </p>
        <p className="lux-sans mt-6 max-w-2xl text-[15px] leading-relaxed sm:text-[17px]" style={{ color: C.soft }}>
          {h.manifestoSub || "Kalite ve lezzet anlayışımızla, keyifli anlarınızın bir parçası olmaktan mutluluk duyuyoruz."}
        </p>
        <p className="lux-sans mt-14 flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] tracking-[0.1em]" style={{ color: C.soft }}>
          <a href={ULAS_CONFIG.branches.cihangir.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:underline underline-offset-4"><Stars n={1} size={10} /> Cihangir <span className="tabular-nums">4.8 Google</span></a>
          <span aria-hidden="true">·</span>
          <a href={ULAS_CONFIG.branches.maslak.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:underline underline-offset-4"><Stars n={1} size={10} /> Maslak 1453 <span className="tabular-nums">4.9 Google</span></a>
        </p>
      </div>
    </section>
  );
}

function Signature({ h, lang, menuT, prices }) {
  const prefix = lang === "tr" ? "" : `/${lang}`;
  const countNote = (h.sigCountNote || "Menü, mevsimin avına göre her gün yeniden şekillenir. {cats} kategoride {items} çeşit.")
    .replace("{cats}", "11")
    .replace("{items}", "136");
  const getDishName = (d) => d.name; // dish names stay Turkish in every language
  const getDishLine = (d) => h.sigLines?.[d.id] || menuT?.items?.[d.id]?.desc || d.line;

  return (
    <section id="imza" className="px-5 py-16 sm:px-10 md:py-36" style={{ background: C.foam }}>
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 md:mb-24">
          <Marker className="mb-5">{h.sigMarker || "01 / İmza Lezzetler"}</Marker>
          <h2 className="lux-serif text-5xl sm:text-7xl" style={{ color: C.ink }}>{h.sigTitle || "İmza lezzetler"}</h2>
        </div>

        {/* Three editorial photographs — Hamsi Tava centred, larger, dropped lower */}
        <div className="grid grid-cols-1 items-start gap-16 md:grid-cols-[1fr_1.3fr_1fr] md:gap-10">
          {SIGNATURE.map((d) => {
            const dishName = getDishName(d);
            return (
              <figure key={d.id} className={d.lead ? "md:mt-24" : ""}>
                <div className="relative overflow-hidden" style={{ background: C.tint2, aspectRatio: "4 / 5" }}>
                  <Image
                    src={d.src}
                    alt={dishName}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    quality={70}
                    style={{ objectFit: "cover" }}
                    className="transition-transform duration-[1200ms] ease-out hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-6">
                  <Leader name={dishName} price={<PriceText id={d.id} initial={prices[d.id]} />} big={d.lead} />
                  <p className="lux-sans mt-3 text-[13px] leading-relaxed" style={{ color: C.soft }}>{getDishLine(d)}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Remaining dishes — calm two-column list */}
        <div className="mx-auto mt-32 grid max-w-5xl grid-cols-1 gap-x-20 gap-y-12 md:grid-cols-2">
          {MORE.map((d) => (
            <div key={d.id}>
              <Leader name={getDishName(d)} price={<PriceText id={d.id} initial={prices[d.id]} />} />
              <p className="lux-sans mt-3 text-[13px] leading-relaxed" style={{ color: C.soft }}>{getDishLine(d)}</p>
            </div>
          ))}
        </div>

        <div className="mt-32 text-center">
          <p className="lux-serif text-3xl sm:text-5xl" style={{ color: C.ink }}>{h.sigQuote || "Tezgâhta ne varsa, sofrada o var."}</p>
          <p className="lux-sans mx-auto mt-6 max-w-md text-[12px] leading-relaxed tracking-wide" style={{ color: C.soft }}>
            {countNote}
          </p>
          <Link prefetch={false} href={`${prefix}/menu`} className="lux-link lux-sans mt-10 inline-block pb-1 text-[12px] font-semibold uppercase tracking-[0.25em]" style={{ color: C.azure }}>
            {h.sigAllMenu || "Tüm menü"}
          </Link>
        </div>
      </div>
    </section>
  );
}

function Journey({ h }) {
  const localizedChapters = CHAPTERS.map((c, idx) => ({
    ...c,
    title: h.chapters?.[idx]?.title || c.title,
    text: h.chapters?.[idx]?.text || c.text,
  }));

  return (
    <section aria-label={h.journeyAria || "Denizden sofraya"}>
      <div className="px-6 pt-24 sm:px-10 sm:pt-32" style={{ background: C.foam }}>
        <div className="mx-auto max-w-6xl">
          <Marker>{h.journeyMarker || "02 / Denizden Sofraya"}</Marker>
        </div>
      </div>
      {localizedChapters.map((c, i) => (
        <div key={c.n} className="px-6 py-24 sm:px-10 sm:py-36" style={{ background: i === 0 ? C.foam : c.bg }}>
          <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[auto_1fr] md:gap-20">
            <span aria-hidden="true" className="lux-serif text-[clamp(6rem,18vw,15rem)] leading-none" style={{ color: "#4A84A8" }}>
              {c.n}
            </span>
            <div>
              <h3 className="lux-serif mb-5 text-4xl sm:text-5xl" style={{ color: C.ink }}>{c.title}</h3>
              <p className="lux-serif max-w-xl text-3xl leading-tight sm:text-4xl" style={{ color: C.ink }}>{c.text}</p>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

function Meze({ h, menuT, prices }) {
  const noteTemplate = h.mezeNote || "Porsiyonlar yaklaşık 200 gramdır. Midye Dolma adet fiyatı {price}.";
  const noteParts = noteTemplate.split("{price}");

  return (
    <section className="px-6 py-28 sm:px-10 sm:py-40" style={{ background: C.sea, color: C.foam }}>
      <div className="mx-auto max-w-5xl">
        <Marker tone={C.haze} className="mb-5">{h.mezeMarker || "03 / Meze"}</Marker>
        <h2 className="lux-serif text-5xl sm:text-7xl">{h.mezeTitle || "Soğuk başlangıçlar"}</h2>
        <div className="mt-20 grid grid-cols-1 gap-x-16 sm:grid-cols-2">
          {MEZE.map((m) => (
            <div key={m.id} className="flex items-baseline gap-3 border-b py-6" style={{ borderColor: "rgba(144,198,223,0.35)" }}>
              <span className="lux-serif text-2xl sm:text-3xl">{m.name}</span>
              <span className="flex-1 translate-y-[-4px] border-b border-dotted" style={{ borderColor: "rgba(144,198,223,0.5)" }} />
              <span className="lux-sans text-sm font-semibold tabular-nums sm:text-base" style={{ color: C.amber }}>
                <PriceText id={m.id} initial={prices[m.id]} />
              </span>
            </div>
          ))}
        </div>
        <p className="lux-sans mt-10 text-[12px] leading-relaxed tracking-wide" style={{ color: C.haze }}>
          {noteParts.length > 1 ? (
            <>
              {noteParts[0]}
              <PriceText id="midye_dolma" initial={prices.midye_dolma} />
              {noteParts[1]}
            </>
          ) : (
            noteTemplate
          )}
        </p>
      </div>
    </section>
  );
}

function Branches({ h, lang }) {
  const cihMap = ULAS_CONFIG?.branches?.cihangir?.googleMapsUrl || ULAS_CONFIG?.branches?.cihangir?.mapUrl;
  const masMap = ULAS_CONFIG?.branches?.maslak?.googleMapsUrl || ULAS_CONFIG?.branches?.maslak?.mapUrl;
  return (
    <section id="subeler" className="px-6 py-28 sm:px-10 sm:py-40" style={{ background: C.foam }}>
      <div className="mx-auto max-w-7xl">
        <div className="mb-20">
          <Marker className="mb-5">{h.branchesMarker || "04 / Şubelerimiz"}</Marker>
          <h2 className="lux-serif text-5xl sm:text-7xl" style={{ color: C.ink }}>{h.branchesTitle || "Cihangir ve Maslak 1453"}</h2>
        </div>
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={CIHANGIR_BRANCH_PHOTO}
                alt={CIHANGIR_BRANCH_PHOTO_ALT[lang] || CIHANGIR_BRANCH_PHOTO_ALT.en}
                fill
                sizes="(max-width: 768px) 100vw, 720px"
                quality={70}
                className="object-cover object-[center_22%]"
              />
            </div>
            <div style={{ background: C.tint1 }} className="p-10 sm:p-14">
              <p className="lux-sans mb-6 text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: C.soft }}>Cihangir</p>
              <a href={cihMap} target="_blank" rel="noopener noreferrer" className="lux-serif block text-6xl tabular-nums hover:underline underline-offset-8" style={{ color: C.ink }}>4.8 <span className="lux-sans align-middle text-sm font-bold">Google</span></a>
              <p className="lux-sans mt-8 text-[14px] leading-relaxed" style={{ color: C.ink }}>
                Kuloğlu, Liva Sk. No: 15/A, Beyoğlu
              </p>
              <p className="lux-sans mt-2 text-[13px] leading-relaxed tabular-nums" style={{ color: C.soft }}>
                <bdi>{h.cihangirHours || "Pzt–Cmt 11:00–00:00, Paz 13:00–00:00"}</bdi>
              </p>
              <a href={PHONE_CIHANGIR.href} className="lux-serif mt-6 block text-3xl tabular-nums" style={{ color: C.ink }}><span dir="ltr">{PHONE_CIHANGIR.display}</span></a>
              <a href={cihMap} target="_blank" rel="noopener noreferrer" className="lux-link lux-sans mt-8 inline-block pb-1 text-[12px] font-semibold uppercase tracking-[0.25em]" style={{ color: C.azure }}>
                {h.directions || "Yol Tarifi"}
              </a>
            </div>
          </div>
          <div className="md:col-span-5 md:mt-32">
            <div style={{ background: C.tint2 }} className="p-10 sm:p-14">
              <p className="lux-sans mb-6 text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: C.soft }}>Maslak 1453</p>
              <a href={masMap} target="_blank" rel="noopener noreferrer" className="lux-serif block text-6xl tabular-nums hover:underline underline-offset-8" style={{ color: C.ink }}>4.9 <span className="lux-sans align-middle text-sm font-bold">Google</span></a>
              <p className="lux-sans mt-2 text-[11px] uppercase tracking-[0.25em]" style={{ color: C.soft }}>{h.maslakBadge || "Yeni Şube"}</p>
              <p className="lux-sans mt-8 text-[14px] leading-relaxed" style={{ color: C.ink }}>Yeni Ağaoğlu Maslak 1453, Sarıyer</p>
              <p className="lux-sans mt-2 text-[13px] leading-relaxed tabular-nums" style={{ color: C.soft }}>
                <bdi>{h.maslakHours || "Her gün 09:00–00:00"}</bdi>
              </p>
              <a href={PHONE_MASLAK.href} className="lux-serif mt-6 block text-3xl tabular-nums" style={{ color: C.ink }}><span dir="ltr">{PHONE_MASLAK.display}</span></a>
              <a href={masMap} target="_blank" rel="noopener noreferrer" className="lux-link lux-sans mt-8 inline-block pb-1 text-[12px] font-semibold uppercase tracking-[0.25em]" style={{ color: C.azure }}>
                {h.directions || "Yol Tarifi"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Facts({ h }) {
  const rows = h.factsRows || [
    { label: "Alkolsüz", value: "Her iki şubede de içki servisi yok. Aile restoranıdır." },
    { label: "Fiyatlar", value: "Sitedeki fiyatlar, menüdeki fiyatlarla aynıdır." },
    { label: "Balık", value: "Günlük av mevsime göre değişir; menü her gün buna göre şekillenir." },
  ];
  return (
    <section className="px-6 py-28 sm:px-10 sm:py-40" style={{ background: C.foam }}>
      <div className="mx-auto max-w-5xl">
        <Marker className="mb-5">{h.factsMarker || "05 / Bilmeniz Gerekenler"}</Marker>
        <h2 className="lux-serif text-5xl sm:text-7xl" style={{ color: C.ink }}>{h.factsTitle || "Bilmeniz gerekenler"}</h2>
        <div className="mt-16">
          {rows.map((r) => (
            <div key={r.label} className="grid gap-2 border-t py-8 sm:grid-cols-[180px_1fr] sm:gap-8" style={{ borderColor: C.tint1 }}>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em]" style={{ color: C.soft }}>{r.label}</p>
              <p className="lux-sans max-w-[65ch] text-[15px] leading-relaxed" style={{ color: C.ink }}>{r.value}</p>
            </div>
          ))}
          <div className="grid gap-2 border-t py-8 sm:grid-cols-[180px_1fr] sm:gap-8" style={{ borderColor: C.tint1 }}>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em]" style={{ color: C.soft }}>{h.reservationLabel || "Rezervasyon"}</p>
            <p className="lux-sans text-[15px] leading-relaxed" style={{ color: C.ink }}>
              Cihangir <a dir="ltr" href={PHONE_CIHANGIR.href} className="lux-link tabular-nums" style={{ color: C.azure }}>{PHONE_CIHANGIR.display}</a>
              {" · "}
              Maslak 1453 <a dir="ltr" href={PHONE_MASLAK.href} className="lux-link tabular-nums" style={{ color: C.azure }}>{PHONE_MASLAK.display}</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Colophon() {
  return (
    <footer className="px-6 py-24 text-center sm:py-32" style={{ background: C.abyss, color: C.foam }}>
      <div className="mx-auto max-w-3xl">
        <div className="mx-auto inline-flex items-center justify-center p-4" style={{ background: C.foam }}>
          <Image src="/ulas-logo.webp" alt="Ulaş Balıkçılık" width={140} height={52} className="h-12 w-auto" />
        </div>
        <a href={PHONE_MASLAK.href} className="lux-serif mt-14 block text-[clamp(2.6rem,7vw,5rem)] leading-none tabular-nums"><span dir="ltr">{PHONE_MASLAK.display}</span></a>
        <a
          href="https://www.instagram.com/ulasbalik_restaurant/"
          target="_blank"
          rel="noopener noreferrer"
          className="lux-link lux-sans mt-10 inline-block pb-1 text-[13px] tracking-[0.12em]"
          style={{ color: C.azure }}
        >
          @ulasbalik_restaurant
        </a>
        <p className="lux-sans mt-20 text-[11px] tracking-[0.1em]" style={{ color: C.haze }}>
          © 2026 Ulaş Balıkçılık · Cihangir ve Maslak 1453
        </p>
      </div>
    </footer>
  );
}

export default function LuxuryHome({ lang = "tr", dicts, prices = {} }) {
  const h = dicts?.ui?.home || {};
  const menuT = dicts?.menu || {};
  const isRtl = lang === "ar" || lang === "fa";
  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="lux-sans luxury-home" style={{ background: C.foam, color: C.ink }}>
      <Hero
        h={h}
        lang={lang}
        offer={{
          title: dicts?.ui?.orderUi?.whatsappDiscountStripTitle,
          condition: formatWhatsAppDiscountOffer(dicts?.ui?.orderUi?.whatsappDiscountStripCondition, lang),
          percent: formatWhatsAppDiscountOffer(dicts?.ui?.orderUi?.whatsappDiscountStripPercent, lang),
        }}
      />
      <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-6">
        <OfferBanner lang={lang} placement="home" />
      </div>
      <Manifesto h={h} />
      <Signature h={h} lang={lang} menuT={menuT} prices={prices} />
      <Journey h={h} />
      <Meze h={h} menuT={menuT} prices={prices} />
      <Branches h={h} lang={lang} />
      <div className="mx-auto max-w-5xl px-6 pb-4 sm:px-10">
        <ContextualGuideLinks lang={lang} slugs={["alcohol-free-family-fish-restaurant", "fish-menu-and-prices", "cihangir-fish-restaurant", "maslak-fish-restaurant", "taksim-beyoglu-fish-restaurant", "whatsapp-fish-order-discount", "fish-restaurant-reservation", "family-group-fish-dinner-istanbul", "first-visit-fish-restaurant-istanbul", "turkish-breakfast-maslak-1453"]} />
      </div>
      <Facts h={h} />
    </div>
  );
}

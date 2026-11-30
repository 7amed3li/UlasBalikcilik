"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ULAS_CONFIG } from "@/data/ulasConfig";
import ReservationModal from "@/components/ReservationModal";

/* Palette — logo hue line, 60-30-10 */
const C = {
  sea: "#06384E",
  abyss: "#082A3A",
  mid: "#104760",
  foam: "#F4F9FB",
  tint1: "#D6EBF5",
  tint2: "#E7F3F9",
  haze: "#90C6DF",
  azure: "#0C96DF",
  ink: "#2E3B44",
  soft: "#53636E",
  sand: "#F1E8D8",
  amber: "#EE7B3F",
  amberDeep: "#D15015",
};

const PHONE_MASLAK = { display: "0212 813 57 57", href: "tel:+902128135757" };
const PHONE_CIHANGIR = { display: "0212 434 25 02", href: "tel:+902124342502" };

const SIGNATURE = [
  {
    name: "Levrek Izgara",
    price: "700 ₺",
    line: "Kömür ateşinde derisi çıtır, içi sulu, bütün levrek.",
    src: "/images/ulas_photos/BA07-levrek-izgara.webp",
  },
  {
    name: "Hamsi Tava",
    price: "600 ₺",
    line: "Mısır ununa bulanıp tavada çıtırdayan Karadeniz hamsisi.",
    src: "/images/ulas_photos/KL20-hamsi-tava.webp",
    lead: true,
  },
  {
    name: "Kalamar Tava",
    price: "600 ₺",
    line: "Altın sarısı çıtır kaplama, içi yumuşacık taze kalamar.",
    src: "/images/ulas_photos/KL32-kalamar-tava.webp",
  },
];

const MORE = [
  { name: "Çipura Izgara", price: "700 ₺", line: "Zeytinyağı ve deniz tuzuyla, ızgarada tam kıvamında." },
  { name: "Fener Kavurma", price: "900 ₺", line: "Sebze ve özel sosla sotelenir, güveçte sıcak servis edilir." },
  { name: "Jumbo Karides", price: "1.100 ₺", line: "Izgara ateşinde, sarımsak ve tereyağı dokunuşuyla." },
  { name: "Midye Dolma", price: "20 ₺", line: "Baharatlı iç pilavla doldurulur, limonla servis edilir; adet fiyatıdır." },
];

const MEZE = [
  { name: "Ahtapot Salatası", price: "600 ₺" },
  { name: "İsli Midye", price: "600 ₺" },
  { name: "Lakerda", price: "550 ₺" },
  { name: "Çiroz", price: "550 ₺" },
  { name: "Şakşuka", price: "350 ₺" },
  { name: "Haydari", price: "300 ₺" },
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
        <Link href="/" aria-label="Ulaş Balıkçılık" className="shrink-0">
          <Image src="/ulas-logo.webp" alt="Ulaş Balıkçılık" width={150} height={56} className="h-10 w-auto sm:h-12" priority />
        </Link>
        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className="lux-link lux-sans text-[13px] tracking-wide" style={{ color: C.ink }}>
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
          <span className="text-[11px] opacity-90 tabular-nums">{PHONE_MASLAK.display}</span>
        </a>
        </div>
      </div>
      <nav className="flex justify-center gap-6 border-t px-5 py-2 md:hidden" style={{ borderColor: C.tint1 }}>
        {links.map((l) => (
          <Link key={l.label} href={l.href} className="lux-sans text-[12px]" style={{ color: C.ink }}>
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

function Hero() {
  const [resOpen, setResOpen] = useState(false);

  return (
    <section
      className="relative flex min-h-[85vh] md:min-h-[calc(100vh-110px)] items-end overflow-hidden"
      style={{ background: C.sea }}
    >
      <div className="absolute inset-0">
        <Image
          src="/images/ulas-hero-mobile-indoor.webp"
          alt="Ulaş Balıkçılık, ızgara levrek ve hamsi tava"
          fill
          priority
          sizes="100vw"
          className="md:hidden"
          style={{ objectFit: "cover", objectPosition: "center top" }}
        />
        <Image
          src="/images/ulas-hero-desktop-indoor.webp"
          alt="Ulaş Balıkçılık, ızgara levrek ve hamsi tava"
          fill
          priority
          sizes="100vw"
          className="hidden md:block"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
      </div>

      {/* Light top scrim so the food stays bright & visible, deeper lower scrim for crisp text contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,56,78,0.12) 0%, rgba(6,56,78,0.28) 42%, rgba(6,56,78,0.82) 72%, rgba(8,42,58,0.94) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-48 pb-24 sm:px-6 md:py-24">
        <p className="lux-sans mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] md:mb-8" style={{ color: C.tint1 }}>
          Ulaş Balıkçılık · Cihangir ve Maslak 1453
        </p>
        <h1 className="lux-serif text-[clamp(2.6rem,11vw,8rem)] leading-[0.96] tracking-tight text-white drop-shadow-sm">
          Karadeniz&apos;in
          <br />
          Bereketi Soframızda
        </h1>
        <div className="mt-6 flex items-center gap-3 md:mt-10 md:gap-4">
          <span className="h-px w-8 md:w-10" style={{ background: C.amber }} />
          <p className="lux-sans text-xs sm:text-sm tracking-[0.12em]" style={{ color: C.amber }}>
            Günün Avı: Hamsi Tava <span className="tabular-nums">600 ₺</span>
          </p>
        </div>

        <div className="mt-8 flex max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:items-center md:mt-10">
          <Link
            href="/menu"
            className="lux-sans inline-flex min-h-[46px] w-full items-center justify-center bg-[#0C96DF] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-white shadow-lg transition-colors duration-300 hover:bg-[#104760] sm:w-auto sm:min-w-[210px]"
          >
            Menüyü Keşfet
          </Link>
          <button
            type="button"
            onClick={() => setResOpen(true)}
            className="lux-sans inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center border px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#F4F9FB] transition-colors duration-300 hover:border-[#EE7B3F] hover:text-[#EE7B3F] sm:w-auto sm:min-w-[210px]"
            style={{ background: C.abyss, borderColor: "rgba(244,249,251,0.5)" }}
          >
            Rezervasyon Yap
          </button>
        </div>
      </div>

      <a href="#manifesto" aria-label="Aşağı kaydır" className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 md:block">
        <span className="block h-12 w-px" style={{ background: C.tint1 }} />
      </a>
      <ReservationModal isOpen={resOpen} onClose={() => setResOpen(false)} />
    </section>
  );
}

function Manifesto() {
  return (
    <section id="manifesto" className="flex min-h-[58vh] items-center px-6 py-16 md:min-h-screen md:py-24" style={{ background: C.foam }}>
      <div className="mx-auto max-w-4xl">
        <p className="lux-serif text-[clamp(2rem,5vw,4rem)] leading-[1.15]" style={{ color: C.ink }}>
          Balık halde tek tek seçilir, öğlen önünüzde olur.
        </p>
        <p className="lux-sans mt-14 flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] tracking-[0.1em]" style={{ color: C.soft }}>
          <span className="inline-flex items-center gap-2"><Stars n={1} size={10} /> Cihangir <span className="tabular-nums">4.8</span></span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-2"><Stars n={1} size={10} /> Maslak 1453 <span className="tabular-nums">4.9</span></span>
        </p>
      </div>
    </section>
  );
}

function Signature() {
  return (
    <section id="imza" className="px-5 py-16 sm:px-10 md:py-36" style={{ background: C.foam }}>
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 md:mb-24">
          <Marker className="mb-5">01 / İmza Lezzetler</Marker>
          <h2 className="lux-serif text-5xl sm:text-7xl" style={{ color: C.ink }}>İmza lezzetler</h2>
        </div>

        {/* Three editorial photographs — Hamsi Tava centred, larger, dropped lower */}
        <div className="grid grid-cols-1 items-start gap-16 md:grid-cols-[1fr_1.3fr_1fr] md:gap-10">
          {SIGNATURE.map((d) => (
            <figure key={d.name} className={d.lead ? "md:mt-24" : ""}>
              <div className="relative overflow-hidden" style={{ background: C.tint2, aspectRatio: "4 / 5" }}>
                <Image
                  src={d.src}
                  alt={d.name}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  style={{ objectFit: "cover" }}
                  className="transition-transform duration-[1200ms] ease-out hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-6">
                <Leader name={d.name} price={d.price} big={d.lead} />
                <p className="lux-sans mt-3 text-[13px] leading-relaxed" style={{ color: C.soft }}>{d.line}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Remaining dishes — calm two-column list */}
        <div className="mx-auto mt-32 grid max-w-5xl grid-cols-1 gap-x-20 gap-y-12 md:grid-cols-2">
          {MORE.map((d) => (
            <div key={d.name}>
              <Leader name={d.name} price={d.price} />
              <p className="lux-sans mt-3 text-[13px] leading-relaxed" style={{ color: C.soft }}>{d.line}</p>
            </div>
          ))}
        </div>

        <div className="mt-32 text-center">
          <p className="lux-serif text-3xl sm:text-5xl" style={{ color: C.ink }}>Tezgâhta ne varsa, sofrada o var.</p>
          <p className="lux-sans mx-auto mt-6 max-w-md text-[12px] leading-relaxed tracking-wide" style={{ color: C.soft }}>
            Menü, mevsimin avına göre her gün yeniden şekillenir. 9 kategoride 84 çeşit.
          </p>
          <Link href="/menu" className="lux-link lux-sans mt-10 inline-block pb-1 text-[12px] font-semibold uppercase tracking-[0.25em]" style={{ color: C.azure }}>
            Tüm menü
          </Link>
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section aria-label="Denizden sofraya">
      <div className="px-6 pt-24 sm:px-10 sm:pt-32" style={{ background: C.foam }}>
        <div className="mx-auto max-w-6xl">
          <Marker>02 / Denizden Sofraya</Marker>
        </div>
      </div>
      {CHAPTERS.map((c, i) => (
        <div key={c.n} className="px-6 py-24 sm:px-10 sm:py-36" style={{ background: i === 0 ? C.foam : c.bg }}>
          <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[auto_1fr] md:gap-20">
            <span className="lux-serif text-[clamp(6rem,18vw,15rem)] leading-none" style={{ color: i === 1 ? C.haze : C.tint1 }}>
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

function Meze() {
  return (
    <section className="px-6 py-28 sm:px-10 sm:py-40" style={{ background: C.sea, color: C.foam }}>
      <div className="mx-auto max-w-5xl">
        <Marker tone={C.haze} className="mb-5">03 / Meze</Marker>
        <h2 className="lux-serif text-5xl sm:text-7xl">Soğuk başlangıçlar</h2>
        <div className="mt-20 grid grid-cols-1 gap-x-16 sm:grid-cols-2">
          {MEZE.map((m) => (
            <div key={m.name} className="flex items-baseline gap-3 border-b py-6" style={{ borderColor: "rgba(144,198,223,0.35)" }}>
              <span className="lux-serif text-2xl sm:text-3xl">{m.name}</span>
              <span className="flex-1 translate-y-[-4px] border-b border-dotted" style={{ borderColor: "rgba(144,198,223,0.5)" }} />
              <span className="lux-sans text-sm font-semibold tabular-nums sm:text-base" style={{ color: C.amber }}>
                {m.price}
              </span>
            </div>
          ))}
        </div>
        <p className="lux-sans mt-10 text-[12px] leading-relaxed tracking-wide" style={{ color: C.haze }}>
          Porsiyonlar yaklaşık 200 gramdır. Midye Dolma adet fiyatı 20 ₺.
        </p>
      </div>
    </section>
  );
}

function Branches() {
  const cihMap = ULAS_CONFIG?.branches?.cihangir?.googleMapsUrl || ULAS_CONFIG?.branches?.cihangir?.mapUrl;
  const masMap = ULAS_CONFIG?.branches?.maslak?.mapUrl;
  return (
    <section id="subeler" className="px-6 py-28 sm:px-10 sm:py-40" style={{ background: C.foam }}>
      <div className="mx-auto max-w-7xl">
        <div className="mb-20">
          <Marker className="mb-5">04 / Şubelerimiz</Marker>
          <h2 className="lux-serif text-5xl sm:text-7xl" style={{ color: C.ink }}>Cihangir ve Maslak 1453</h2>
        </div>
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <div style={{ background: C.tint1 }} className="p-10 sm:p-14">
              <p className="lux-sans mb-6 text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: C.soft }}>Cihangir</p>
              <p className="lux-serif text-6xl tabular-nums" style={{ color: C.ink }}>4.8</p>
              <p className="lux-sans mt-8 text-[14px] leading-relaxed" style={{ color: C.ink }}>
                Kuloğlu, Liva Sk. No: 15/A, Beyoğlu
              </p>
              <p className="lux-sans mt-2 text-[13px] leading-relaxed tabular-nums" style={{ color: C.soft }}>
                Pzt–Cmt 11:00–02:00, Paz 13:00–02:00
              </p>
              <a href={PHONE_CIHANGIR.href} className="lux-serif mt-6 block text-3xl tabular-nums" style={{ color: C.ink }}>{PHONE_CIHANGIR.display}</a>
              <a href={cihMap} target="_blank" rel="noopener noreferrer" className="lux-link lux-sans mt-8 inline-block pb-1 text-[12px] font-semibold uppercase tracking-[0.25em]" style={{ color: C.azure }}>
                Yol Tarifi
              </a>
            </div>
          </div>
          <div className="md:col-span-5 md:mt-32">
            <div style={{ background: C.tint2 }} className="p-10 sm:p-14">
              <p className="lux-sans mb-6 text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: C.soft }}>Maslak 1453</p>
              <p className="lux-serif text-6xl tabular-nums" style={{ color: C.ink }}>4.9</p>
              <p className="lux-sans mt-2 text-[11px] uppercase tracking-[0.25em]" style={{ color: C.soft }}>Yeni Şube</p>
              <p className="lux-sans mt-8 text-[14px] leading-relaxed" style={{ color: C.ink }}>Ağaoğlu Maslak 1453, Sarıyer</p>
              <a href={PHONE_MASLAK.href} className="lux-serif mt-6 block text-3xl tabular-nums" style={{ color: C.ink }}>{PHONE_MASLAK.display}</a>
              <a href={masMap} target="_blank" rel="noopener noreferrer" className="lux-link lux-sans mt-8 inline-block pb-1 text-[12px] font-semibold uppercase tracking-[0.25em]" style={{ color: C.azure }}>
                Yol Tarifi
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Facts() {
  const rows = [
    { label: "Alkolsüz", value: "Her iki şubede de içki servisi yok. Aile restoranıdır." },
    { label: "Fiyatlar", value: "Sitedeki fiyatlar, menüdeki fiyatlarla aynıdır." },
    { label: "Balık", value: "Günlük av mevsime göre değişir; menü her gün buna göre şekillenir." },
  ];
  return (
    <section className="px-6 py-28 sm:px-10 sm:py-40" style={{ background: C.foam }}>
      <div className="mx-auto max-w-5xl">
        <Marker className="mb-5">05 / Bilmeniz Gerekenler</Marker>
        <h2 className="lux-serif text-5xl sm:text-7xl" style={{ color: C.ink }}>Bilmeniz gerekenler</h2>
        <div className="mt-16">
          {rows.map((r) => (
            <div key={r.label} className="grid gap-2 border-t py-8 sm:grid-cols-[180px_1fr] sm:gap-8" style={{ borderColor: C.tint1 }}>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em]" style={{ color: C.soft }}>{r.label}</p>
              <p className="lux-sans max-w-[65ch] text-[15px] leading-relaxed" style={{ color: C.ink }}>{r.value}</p>
            </div>
          ))}
          <div className="grid gap-2 border-t py-8 sm:grid-cols-[180px_1fr] sm:gap-8" style={{ borderColor: C.tint1 }}>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em]" style={{ color: C.soft }}>Rezervasyon</p>
            <p className="lux-sans text-[15px] leading-relaxed" style={{ color: C.ink }}>
              Cihangir <a href={PHONE_CIHANGIR.href} className="lux-link tabular-nums" style={{ color: C.azure }}>{PHONE_CIHANGIR.display}</a>
              {" · "}
              Maslak 1453 <a href={PHONE_MASLAK.href} className="lux-link tabular-nums" style={{ color: C.azure }}>{PHONE_MASLAK.display}</a>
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
        <a href={PHONE_MASLAK.href} className="lux-serif mt-14 block text-[clamp(2.6rem,7vw,5rem)] leading-none tabular-nums">{PHONE_MASLAK.display}</a>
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

export default function LuxuryHome() {
  return (
    <div className="lux-sans luxury-home" style={{ background: C.foam, color: C.ink }}>
      <Hero />
      <Manifesto />
      <Signature />
      <Journey />
      <Meze />
      <Branches />
      <Facts />
    </div>
  );
}

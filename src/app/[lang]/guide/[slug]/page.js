import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { GUIDE_CONTENT, GUIDE_IMAGES, GUIDE_UI } from "@/data/guideContent";
import { GUIDE_LABELS, GUIDE_SLUGS } from "@/data/guideLinks";
import {
  CIHANGIR_BRANCH_PHOTO,
  CIHANGIR_BRANCH_PHOTO_ALT,
  MASLAK_BRANCH_PHOTO,
  MASLAK_BRANCH_PHOTO_ALT,
} from "@/data/branchPhotos";
import { ULAS_CONFIG } from "@/data/ulasConfig";
import { GUIDE_RICH_A } from "@/data/guideRichA";
import { GUIDE_RICH_B } from "@/data/guideRichB";
import { GUIDE_RICH_C } from "@/data/guideRichC";
import { GUIDE_DISHES, SEASONAL_CALENDAR, GUIDE_RICH_UI, FISH_NAMES } from "@/data/guideRichData";
import { menuData } from "@/data/menuData";
import { getLivePricesMap } from "@/lib/services/priceService";
import menuTr from "@/i18n/menu/tr.json";
import menuEn from "@/i18n/menu/en.json";
import menuAr from "@/i18n/menu/ar.json";
import menuRu from "@/i18n/menu/ru.json";
import menuFa from "@/i18n/menu/fa.json";
import menuFr from "@/i18n/menu/fr.json";
import menuDe from "@/i18n/menu/de.json";
import menuIt from "@/i18n/menu/it.json";
import menuEs from "@/i18n/menu/es.json";
import menuZh from "@/i18n/menu/zh.json";

const MENU_I18N = { tr: menuTr, en: menuEn, ar: menuAr, ru: menuRu, fa: menuFa, fr: menuFr, de: menuDe, it: menuIt, es: menuEs, zh: menuZh };
const MENU_ITEMS = Object.fromEntries(menuData.flatMap((c) => c.items.map((i) => [i.id, i])));
const INTL_LOCALE = { tr: "tr-TR", en: "en-GB", ar: "ar-EG", ru: "ru-RU", fa: "fa-IR", fr: "fr-FR", de: "de-DE", it: "it-IT", es: "es-ES", zh: "zh-CN" };

const LOCALES = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"];
const siteUrl = ULAS_CONFIG.siteUrl;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => GUIDE_SLUGS.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const content = GUIDE_CONTENT[slug]?.[lang] || GUIDE_CONTENT[slug]?.en;
  if (!content) return {};
  const languages = { "x-default": `${siteUrl}/tr/guide/${slug}` };
  LOCALES.forEach((loc) => {
    languages[loc] = `${siteUrl}/${loc}/guide/${slug}`;
  });
  return {
    title: content.title,
    description: content.description,
    alternates: { canonical: `${siteUrl}/${lang}/guide/${slug}`, languages },
    openGraph: {
      title: content.title,
      description: content.description,
      url: `${siteUrl}/${lang}/guide/${slug}`,
      type: "article",
      images: [{ url: GUIDE_IMAGES[slug][0] }],
    },
  };
}

function restaurantSchema(branch, lang) {
  const isCihangir = branch.id === "cihangir";
  return {
    "@type": "Restaurant",
    name: `Ulaş Balıkçılık ${branch.name[lang] || branch.name.en}`,
    url: `${siteUrl}/${lang}/branches`,
    telephone: branch.confirmedPhoneDisplay,
    servesCuisine: ["Seafood", "Turkish"],
    priceRange: "$$",
    image: `${siteUrl}${isCihangir ? CIHANGIR_BRANCH_PHOTO : MASLAK_BRANCH_PHOTO}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: branch.address,
      addressLocality: isCihangir ? "Beyoğlu" : "Sarıyer",
      addressRegion: "İstanbul",
      addressCountry: "TR",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: branch.rating,
      reviewCount: branch.reviewsCount,
    },
    openingHoursSpecification: isCihangir
      ? [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "11:00",
            closes: "00:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Sunday"],
            opens: "13:00",
            closes: "00:00",
          },
        ]
      : [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "09:00",
            closes: "00:00",
          },
        ],
  };
}

export default async function GuidePage({ params }) {
  const { lang, slug } = await params;
  if (!LOCALES.includes(lang) || !GUIDE_SLUGS.includes(slug)) notFound();
  const content = GUIDE_CONTENT[slug][lang];
  const rich = GUIDE_RICH_A[slug]?.[lang] || GUIDE_RICH_B[slug]?.[lang] || GUIDE_RICH_C[slug]?.[lang] || { sections: [], faq: [] };
  const richUi = GUIDE_RICH_UI[lang] || GUIDE_RICH_UI.en;
  const livePrices = await getLivePricesMap().catch(() => ({}));
  const dishes = (GUIDE_DISHES[slug] || []).map((id) => {
    const item = MENU_ITEMS[id];
    const loc = MENU_I18N[lang]?.items?.[id] || MENU_I18N.en.items[id] || {};
    return { id, image: item?.image, name: loc.name || id, desc: loc.desc || "", price: livePrices[id] ?? item?.price };
  }).filter((d) => d.price);
  const allFaq = [...content.faq, ...rich.faq];
  const monthName = (i) => new Intl.DateTimeFormat(INTL_LOCALE[lang] || "en-GB", { month: "long" }).format(new Date(2026, i, 1));
  const ui = GUIDE_UI[lang] || GUIDE_UI.en;
  const images = GUIDE_IMAGES[slug];
  const imageAlt = (src, fallback) =>
    src === CIHANGIR_BRANCH_PHOTO
      ? CIHANGIR_BRANCH_PHOTO_ALT[lang] || CIHANGIR_BRANCH_PHOTO_ALT.en
      : src === MASLAK_BRANCH_PHOTO
      ? MASLAK_BRANCH_PHOTO_ALT[lang] || MASLAK_BRANCH_PHOTO_ALT.en
      : fallback;
  const imageClass = (src) =>
    src === CIHANGIR_BRANCH_PHOTO ? "object-cover object-[center_22%]" : "object-cover";
  const isRTL = lang === "ar" || lang === "fa";
  const prefix = `/${lang}`;
  const cihangir = ULAS_CONFIG.branches.cihangir;
  const maslak = ULAS_CONFIG.branches.maslak;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: allFaq.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
      restaurantSchema(cihangir, lang),
      restaurantSchema(maslak, lang),
    ],
  };

  return (
    <main dir={isRTL ? "rtl" : "ltr"} className="bg-[#F4F9FB] text-[#082A3A]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">{content.h1}</h1>
        <p className="mt-5 text-base leading-8 sm:text-lg">{content.intro}</p>

        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl">
          <Image src={images[0]} alt={imageAlt(images[0], content.h1)} fill className={imageClass(images[0])} priority sizes="(max-width: 896px) 100vw, 896px" />
        </div>

        {content.sections.map(([heading, body], i) => (
          <section key={heading} className="mt-10">
            <h2 className="text-2xl font-bold">{heading}</h2>
            <p className="mt-3 leading-8">{body}</p>
            {images[i + 1] ? (
              <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl">
                <Image src={images[i + 1]} alt={imageAlt(images[i + 1], heading)} fill className={imageClass(images[i + 1])} sizes="(max-width: 896px) 100vw, 896px" />
              </div>
            ) : null}
          </section>
        ))}

        {rich.sections.map(([heading, body]) => (
          <section key={heading} className="mt-10">
            <h2 className="text-2xl font-bold">{heading}</h2>
            <p className="mt-3 leading-8">{body}</p>
          </section>
        ))}

        <section className="mt-12">
          <h2 className="text-2xl font-bold">{richUi.dishes}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {dishes.map((d) => (
              <Link key={d.id} href={`${prefix}/dish/${d.id}`} className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm">
                {d.image ? (
                  <span className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl">
                    <Image src={d.image} alt={d.name} fill className="object-cover" sizes="96px" />
                  </span>
                ) : null}
                <span>
                  <span className="font-bold">{d.name}</span>
                  <span className="mt-1 block text-sm leading-6">{d.desc}</span>
                  <span className="mt-1 block font-extrabold text-[#0C96DF]">{d.price} ₺</span>
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-3 text-sm">{richUi.priceNote} <Link href={`${prefix}/menu`} className="font-semibold text-[#0C96DF] underline underline-offset-4">{richUi.fullMenu}</Link></p>
        </section>

        {slug === "seasonal-fish-istanbul" || slug === "best-fish-restaurant-istanbul" ? (
          <section className="mt-12">
            <h2 className="text-2xl font-bold">{richUi.calendar}</h2>
            <div className="mt-5 overflow-x-auto rounded-2xl bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#D6EBF5]">
                    <th className="px-4 py-3 font-bold">{richUi.month}</th>
                    <th className="px-4 py-3 font-bold">{richUi.fish}</th>
                  </tr>
                </thead>
                <tbody>
                  {SEASONAL_CALENDAR.map((fish, i) => (
                    <tr key={i} className="border-b border-[#EEF6FA] last:border-0">
                      <td className="px-4 py-2.5 font-semibold">{monthName(i)}</td>
                      <td className="px-4 py-2.5">{fish.map((name) => {
                        const local = FISH_NAMES[name]?.[lang];
                        return local ? `${local} (${name})` : name;
                      }).join(", ")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}

        <section className="mt-12 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold">{ui.branches}</h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            {[cihangir, maslak].map((branch) => (
              <div key={branch.id}>
                <h3 className="font-bold">{branch.name[lang] || branch.name.en} ★ {branch.rating}</h3>
                <p className="mt-1 text-sm leading-6">{branch.address}</p>
                <p className="text-sm leading-6">{branch.hours[lang] || branch.hours.en}</p>
                <a href={branch.phoneHref} className="mt-1 inline-block text-sm font-semibold text-[#0C96DF] underline underline-offset-4">
                  {ui.call}: {branch.confirmedPhoneDisplay}
                </a>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={`${prefix}/menu`} className="rounded-full bg-[#0C96DF] px-5 py-2.5 font-semibold text-white">
              {ui.menu}
            </Link>
            <Link href={`${prefix}/branches`} className="rounded-full border border-[#0C96DF] px-5 py-2.5 font-semibold text-[#0C96DF]">
              {ui.branches}
            </Link>
            <Link href={`${prefix}/siparis`} className="rounded-full border border-[#0C96DF] px-5 py-2.5 font-semibold text-[#0C96DF]">
              {ui.order}
            </Link>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">{ui.faq}</h2>
          {allFaq.map(([q, a]) => (
            <div key={q} className="mt-5">
              <h3 className="font-bold">{q}</h3>
              <p className="mt-1 leading-7">{a}</p>
            </div>
          ))}
        </section>

        <nav className="mt-12 border-t border-[#D6EBF5] pt-8" aria-label={ui.other}>
          <h2 className="text-xl font-bold">{ui.other}</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {GUIDE_SLUGS.filter((s) => s !== slug).map((s) => (
              <li key={s}>
                <Link href={`${prefix}/guide/${s}`} className="font-semibold text-[#0C96DF] underline underline-offset-4">
                  {GUIDE_LABELS[s][lang] || GUIDE_LABELS[s].en}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
    </main>
  );
}

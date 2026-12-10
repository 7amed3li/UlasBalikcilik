import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { GUIDE_CONTENT, GUIDE_IMAGES, GUIDE_UI } from "@/data/guideContent";
import { GUIDE_LABELS, GUIDE_SLUGS } from "@/data/guideLinks";
import { ULAS_CONFIG } from "@/data/ulasConfig";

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
    image: `${siteUrl}${isCihangir ? "/images/ulas-cihangir-branch.webp" : "/images/ulas-maslak-branch.webp"}`,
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
  const ui = GUIDE_UI[lang] || GUIDE_UI.en;
  const images = GUIDE_IMAGES[slug];
  const isRTL = lang === "ar" || lang === "fa";
  const prefix = `/${lang}`;
  const cihangir = ULAS_CONFIG.branches.cihangir;
  const maslak = ULAS_CONFIG.branches.maslak;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: content.faq.map(([q, a]) => ({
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
          <Image src={images[0]} alt={content.h1} fill className="object-cover" priority sizes="(max-width: 896px) 100vw, 896px" />
        </div>

        {content.sections.map(([heading, body], i) => (
          <section key={heading} className="mt-10">
            <h2 className="text-2xl font-bold">{heading}</h2>
            <p className="mt-3 leading-8">{body}</p>
            {images[i + 1] ? (
              <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl">
                <Image src={images[i + 1]} alt={heading} fill className="object-cover" sizes="(max-width: 896px) 100vw, 896px" />
              </div>
            ) : null}
          </section>
        ))}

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
          {content.faq.map(([q, a]) => (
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

import React from "react";
import Link from "next/link";
import { TbMapPin as MapPin, TbPhone as Phone } from "react-icons/tb";
import { ULAS_CONFIG } from "@/data/ulasConfig";
import { privacyCopy, PRIVACY_UPDATED } from "@/data/privacyCopy";

// KVKK aydınlatma metni / privacy notice, server-rendered in the
// route language (/kvkk, /en/kvkk, ...). Turkish is the operative
// text; translations say so and link back to it. Controller identity
// is exactly what the site publishes: the Ulaş Balıkçılık name with
// both branch addresses and phone numbers from ulasConfig. No legal
// trade name, KEP address or business email is published, so none
// is shown here.
export default function PrivacyPage({ lang = "tr" }) {
  const copy = privacyCopy(lang);

  return (
    <div className="min-h-screen bg-[#E7F3F9] text-[#2E3B44] pt-7 pb-20">
      <div className="max-w-4xl mx-auto px-3 sm:px-5 space-y-6">
        <section className="rounded-3xl bg-[#06384E] text-white p-6 sm:p-8 border border-[#D6EBF5]/30 shadow-md">
          <h1
            className="text-3xl sm:text-4xl font-black text-white mb-3"
            style={{ fontFamily: "var(--font-cairo)" }}
          >
            {copy.title}
          </h1>
          <p className="text-[#D6EBF5] text-sm sm:text-base font-semibold leading-relaxed">
            {copy.intro}
          </p>
          <p className="text-[#90C6DF] text-xs font-bold mt-4">
            {copy.updatedLabel}: <time dateTime={PRIVACY_UPDATED}>{PRIVACY_UPDATED}</time>
          </p>
          {copy.turkishPrevails ? (
            <p className="text-white text-sm font-bold leading-relaxed mt-3">
              {copy.turkishPrevails}{" "}
              <Link
                prefetch={false}
                href="/kvkk"
                hrefLang="tr"
                className="underline underline-offset-4 hover:text-[#90C6DF]"
              >
                {copy.turkishLinkLabel}
              </Link>
            </p>
          ) : null}
        </section>

        <section className="rounded-3xl bg-white border border-[#D6EBF5] shadow-sm p-6 sm:p-8">
          <h2
            className="text-xl sm:text-2xl font-black text-[#06384E] mb-3"
            style={{ fontFamily: "var(--font-cairo)" }}
          >
            {copy.controllerHeading}
          </h2>
          <p className="text-sm sm:text-base font-medium leading-relaxed mb-5">
            {copy.controllerIntro}
          </p>
          <div className="grid sm:grid-cols-2 gap-5">
            {Object.values(ULAS_CONFIG.branches).map((branch) => (
              <article
                key={branch.id}
                className="rounded-2xl bg-[#F4F9FB] border border-[#D6EBF5] p-5 space-y-2.5"
              >
                <h3 className="font-black text-[#06384E]">
                  Ulaş Balıkçılık · {branch.name[lang] || branch.name.tr}
                </h3>
                <p className="flex items-start gap-2.5 text-sm font-medium">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-[#0C96DF]" />
                  <span>{branch.address}</span>
                </p>
                <a
                  href={branch.phoneHref}
                  className="inline-flex min-h-[40px] items-center gap-2.5 text-sm font-extrabold text-[#0773AC] hover:text-[#06384E]"
                >
                  <Phone size={16} className="shrink-0" />
                  <span dir="ltr">{branch.confirmedPhoneDisplay}</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        {copy.sections.map((section) => (
          <section
            key={section.h}
            className="rounded-3xl bg-white border border-[#D6EBF5] shadow-sm p-6 sm:p-8"
          >
            <h2
              className="text-xl sm:text-2xl font-black text-[#06384E] mb-3"
              style={{ fontFamily: "var(--font-cairo)" }}
            >
              {section.h}
            </h2>
            <div className="space-y-3">
              {section.p.map((paragraph, i) => (
                <p key={i} className="text-sm sm:text-base font-medium leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

import Link from "next/link";
import { GUIDE_HEADING, GUIDE_LABELS } from "@/data/guideLinks";

// Contextual internal links from money pages to the intent guides.
// Labels are the descriptive guide names in the page language, never
// generic "click here" text. Turkish guides live under /tr/guide,
// every other language under /{lang}/guide, matching the guide route.
export default function ContextualGuideLinks({ lang = "tr", slugs = [], dark = false, className = "" }) {
  const visible = slugs.filter((slug) => GUIDE_LABELS[slug]);
  if (visible.length === 0) return null;
  return (
    <nav
      aria-label={GUIDE_HEADING[lang] || GUIDE_HEADING.en}
      className={`${dark ? "text-[#F4F9FB]" : "text-[#2E3B44]"} ${className}`}
    >
      <h2 className="text-base sm:text-lg font-black mb-3">
        {GUIDE_HEADING[lang] || GUIDE_HEADING.en}
      </h2>
      <ul className="flex flex-wrap gap-2">
        {visible.map((slug) => (
          <li key={slug}>
            <Link
              prefetch={false}
              href={`/${lang}/guide/${slug}`}
              className={
                dark
                  ? "inline-flex min-h-[40px] items-center rounded-full border border-[#90C6DF]/60 px-4 py-2 text-sm font-bold text-[#D6EBF5] hover:bg-white/10 transition-colors"
                  : "inline-flex min-h-[40px] items-center rounded-full border border-[#90C6DF] bg-white px-4 py-2 text-sm font-bold text-[#06384E] hover:border-[#0C96DF] hover:text-[#0C96DF] transition-colors"
              }
            >
              {GUIDE_LABELS[slug][lang] || GUIDE_LABELS[slug].en}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

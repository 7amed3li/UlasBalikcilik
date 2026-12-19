
/**
 * Fixed Bottom Coastal Wave Ribbon matching `media_1794143364186_a24d3f6d.jpg`
 * Stays pinned to the bottom of the viewport with a sleek, compact height,
 * calligraphic "Aynı Denizden / Daha Güzel Yarınlara" text, flowing turquoise wave strokes,
 * subtle fish-scale watermark, and "Karadeniz Ruhu, Gerçek Lezzet" on the right.
 */
const SLOGAN = {
  tr: ["Aynı Denizden", "Daha Güzel Yarınlara", "Karadeniz Ruhu, Gerçek Lezzet"],
  en: ["From the Same Sea", "To Brighter Tomorrows", "Black Sea Soul, True Flavor"],
  ar: ["من البحر نفسه", "إلى غد أجمل", "روح البحر الأسود، نكهة حقيقية"],
  ru: ["Из того же моря", "К светлому завтра", "Душа Чёрного моря, настоящий вкус"],
  fa: ["از همان دریا", "به فردایی روشن‌تر", "روح دریای سیاه، طعم واقعی"],
  fr: ["De la même mer", "Vers des lendemains plus beaux", "Âme de la mer Noire, saveur vraie"],
  de: ["Aus demselben Meer", "In eine schönere Zukunft", "Seele des Schwarzen Meeres, echter Geschmack"],
  it: ["Dallo stesso mare", "Verso domani più belli", "Anima del Mar Nero, sapore vero"],
  es: ["Del mismo mar", "Hacia mañanas más bonitos", "Alma del mar Negro, sabor auténtico"],
  zh: ["来自同一片海", "走向更美的明天", "黑海之魂，真实风味"],
};

export default function MobileStickyCTA({ lang = "tr" }) {
  const slogan = SLOGAN[lang] || SLOGAN.en;
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 w-full pointer-events-none select-none md:hidden">
      <div className="max-w-5xl mx-auto w-full">
        {/* Smooth Asymmetric S-Curve Top Wave Edge */}
        <div className="relative w-full leading-none -mb-px">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 42"
            preserveAspectRatio="none"
            className="w-full h-3.5 sm:h-4 block drop-shadow-[0_-2px_6px_rgba(8, 42, 58,0.18)]"
          >
            {/* Subtle Light Sea-Glass Rim Highlight */}
            <path
              d="M0,26 C210,3 440,2 670,22 C880,39 1050,9 1200,18 L1200,42 L0,42 Z"
              fill="#0C96DF"
              opacity="0.45"
            />
            {/* Deep Black Sea Navy Wave Body */}
            <path
              d="M0,29 C210,6 440,5 670,25 C880,42 1050,12 1200,21 L1200,42 L0,42 Z"
              fill="#082A3A"
            />
          </svg>
        </div>

        {/* Compact Dark Navy Banner Body */}
        <div className="relative bg-[#06384E] text-[#F4F9FB] px-3.5 sm:px-6 pt-0.5 pb-2 sm:pb-2.5 overflow-hidden shadow-2xl">
          {/* Subtle Scallop / Fish-Scale Pattern Watermark */}
          <svg
            className="absolute inset-0 w-full h-full opacity-[0.08] pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="ulas-sticky-scales"
                width="30"
                height="18"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M0 18 A15 15 0 0 1 30 18 M-15 9 A15 15 0 0 1 15 9 M15 9 A15 15 0 0 1 45 9"
                  fill="none"
                  stroke="#0C96DF"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#ulas-sticky-scales)" />
          </svg>

          <div className="relative z-10 flex items-center justify-between gap-2">
            {/* Left Side: Tilted Handwritten Text + Flowing Turquoise Wave Strokes */}
            <div className="flex items-center min-w-0">
              <div
                className="text-[16px] sm:text-[19px] font-semibold text-[#D6EBF5] leading-[0.98] -rotate-5 origin-bottom-left tracking-wide shrink-0"
                style={{
                  fontFamily: "var(--font-caveat), cursive",
                  textShadow: "0 1px 2px rgba(0,0,0,0.35)",
                }}
              >
                <div>{slogan[0]}</div>
                <div className="ps-2.5 text-white">{slogan[1]}</div>
              </div>

              {/* Crisp Calligraphic Turquoise Wave Ribbons */}
              <svg
                viewBox="0 0 180 38"
                className="w-24 sm:w-32 h-6 sm:h-7 -ms-3 sm:-ms-4 mt-1.5 shrink-0"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M18 28 C52 16, 88 19, 124 8 C142 3, 158 4, 174 8"
                  stroke="#90C6DF"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  opacity="0.85"
                />
                <path
                  d="M2 34 C38 24, 74 18, 110 15 C135 13, 156 5, 178 10 C156 12, 136 21, 108 22 C72 24, 36 29, 2 34 Z"
                  fill="#0C96DF"
                />
                <path
                  d="M16 36 C54 26, 92 31, 134 17 C148 13, 162 12, 174 15"
                  stroke="#90C6DF"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  opacity="0.9"
                />
              </svg>
            </div>

            {/* Right Side: Crisp Tagline */}
            <div
              className="text-[10.5px] sm:text-xs font-medium text-[#E7F3F9]/95 tracking-wide text-end shrink-0"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {slogan[2]}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

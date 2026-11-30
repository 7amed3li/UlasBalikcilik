# Anti-AI-Slop Audit — Ulaş Balıkçılık Next.js repo (homepage)
Date: 1 Dec 2026 · Scope: src/app/page.js → src/components/luxury/LuxuryHome.jsx (496 lines), src/app/layout.js, src/app/globals.css, homepage data flow.
Price authority: ~/workspace/ulas-balikcilik/menu-items.md (client's own menu PDF, 84 items).
Method: mockup audit (~/workspace/ulas-tasarim/AI-SLOP-AUDIT.md) used as a checklist; every item re-verified against the real code.

## Mockup findings — did they apply to the real code?
- Reveal fade-up system: APPLIES (worse — see R7).
- Eyebrow kickers in brand azure over every heading: APPLIES.
- Italic serif word inside the H1: APPLIES.
- Fabricated guest quote: APPLIES (different wording, same pattern).
- Wrong prices vs PDF: APPLIES (6 of the mockup's 11; the homepage shows fewer dishes).
- Wrong menu count "8 kategoride 81 çeşit": APPLIES verbatim.
- Competitor named on homepage: does NOT apply (no Sur Balık mention in the repo homepage).
- Dead CSS (dish-tag, photo-break…): does NOT apply as-is; repo has its own dead CSS (see R2).
- Hero badge strip framed in amber: PARTIALLY — repo hero has an amber-flanked "Günün Avı" line (same treatment, no border box).
- Glow orbs / mesh / purple→cyan gradients: do NOT apply (none in the luxury layer; one dead dot-grid class in globals, see R1).

## Rule 1 — Color & Lighting
- globals.css `.notebook-surface`: radial-gradient dot-grid texture (the banned dot-grid overlay). Defined but used by ZERO components — dead code, removed.
- LuxuryHome.jsx Hero secondary CTA ("Rezervasyon Yap"): `bg-[#06384E]/55 backdrop-blur-xs` translucent glass over the photo — decorative glassmorphism on a primary action. Replaced with a solid sea surface + 1px border.
- LuxuryHome.jsx LuxHeader (exported, unused by the TR homepage): `backdrop-blur` + rgba(244,249,251,0.94) translucent bar. Glass removed → solid foam.
- Accent fatigue: azure `#0C96DF` used as the section-tag colour on every kicker (İMZA LEZZETLER, DENİZDEN SOFRAYA, chapter titles ×3, ŞUBELERİMİZ) — accent sprinkled on tags. Azure now reserved for CTAs, links, focus rings. Amber confined to prices, rating stars, the catch-of-the-day line.
- CLEAN: no radial glow orbs, no mesh, no purple/indigo→cyan gradients in the luxury layer (the "remove AI gradients" commit d6b67c2 already cleared card gradients); hero scrim is a same-hue dark gradient over a real photo for text legibility — functional, kept. No raw #000; base is foam #F4F9FB. No #29ABE2 neon cyan anywhere in the homepage layer.
- Proportions: owner's system holds — deep-sea bands (hero, meze, footer colophon) + foam/sand support + amber restraint. No dark inversion (family-restaurant identity, same call as the mockup run).

## Rule 2 — Layout & Structure
- Hero: textbook centred hero — centred kicker + centred H1 + two centred buttons. Restructured: left-aligned, bottom-anchored, factual meta row.
- Meze section: 3-column symmetrical grid of 6 identical name-only cells with azure top borders — no prices, pure filler symmetry. Rebuilt as a priced typographic list (hairline rows, tabular numbers).
- Journey: three full-width colour bands of identical construction (numeral + kicker + line). Kept the editorial chapters but removed the repeated kicker layer and set titles as serif headings (sentence case), text as prose.
- Dead code in the audited file: `LuxHeader` and `Colophon` exports are not imported anywhere (the homepage chrome comes from SiteChrome → Header/Footer). Left in place (other locales' experiments may use them) but de-glassed; flagged here.
- globals.css dead CSS removed: `.notebook-surface` (unused dot-grid). `.lux-reveal` / `.lux-cue` CSS removed with R7 (used only by LuxuryHome).
- CLEAN: no fake terminal windows, no fake charts, no 3D blobs. Signature photos are asymmetric (1fr/1.3fr/1fr, centre dropped) — kept. Branch cards are asymmetric 7/5 with an offset — kept; they are structured data (dl-style rows).

## Rule 3 — Icons, Badges & Chrome
- `.lux-kicker` (globals.css): 0.28em-tracked uppercase eyebrow above EVERY heading (hero, signature, journey ×4, meze, branches ×3, guest voice) — the eyebrow cliché. In LuxuryHome all replaced by numbered monospace markers ("01 / İMZA LEZZETLER" …) in ink-soft. (Class kept in globals: Footer.jsx still uses it — out of homepage scope.)
- "EN ÇOK SEVİLEN" amber ribbon badge on the Hamsi Tava photo: decorative badge chrome + accent on a tag. Removed; the dish's primacy is carried by size/position.
- CLEAN: no Sparkles, no emojis in headings/lists, no icon-in-a-tinted-square. Star SVGs are rating data, kept.

## Rule 4 — Typography
- layout.js loads SIX font families (Outfit, Plus Jakarta Sans, Alexandria, Caveat, Cormorant Garamond, Manrope) — over the 3–4 max. Reality check: Caveat is load-bearing for Header/about/DishDetailClient/MobileStickyCTA script accents; Alexandria serves AR/FA; Cormorant is the luxury serif; Outfit drives global h1–h6. The one safe cut: Manrope — referenced only by globals' `.lux-sans`/`.lux-kicker`; near-duplicate of Plus Jakarta Sans. Manrope load removed, lux classes repointed to the Jakarta stack. Remaining 5 loads are documented legacy deps; the homepage itself now renders in 3 (Cormorant display, Jakarta body, Outfit chrome headings).
- ALL fonts loaded with subsets:["latin"] only — NO latin-ext, so Turkish ğ/ş/İ glyphs fall back. latin-ext added to Outfit, Jakarta, Caveat, Cormorant; Alexandria gains latin-ext alongside arabic+latin.
- layout.js body class `font-[var(--font-inter)]`: no Inter font exists; the name only resolves because globals :root aliases --font-inter to the Jakarta stack. Misleading dead reference — body now points at var(--font-jakarta) directly.
- Italic serif gimmicks: H1 `<em className="italic">Bereketi</em>`, Meze H2 fully italic, Signature closing line italic serif, GuestVoice blockquote italic. All italics removed from display text.
- Missing presentation standards (added, scoped to .luxury-home in globals): text-wrap: balance + line-height 1.15 + letter-spacing -0.025em on h1–h3; text-wrap: pretty on paragraphs; tabular-nums already on prices (Leader) and added to branch ratings/phones; :focus-visible rings (were absent in the luxury layer).
- Chapter titles hand-uppercased in data (DENİZ/HAL/SOFRA) with positive-tracking kicker styling: set as sentence-case serif headings.

## Rule 5 — Copy (em-dashes in visible homepage copy: 8; meta: 2)
- Em-dash (—) instances: hero kicker "ULAŞ BALIKÇILIK — CİHANGİR…", Levrek line "…içi sulu — bütün levrek.", Midye Dolma line "…servis edilir — adet fiyatı.", Signature closing "…yeniden şekillenir — 8 kategoride 81 çeşit.", Manifesto ratings "4.8 — Cihangir" / "4.9 — Maslak 1453", GuestVoice attribution "— Misafir yorumu, Google" (section removed, R6), Colophon "© 2026 Ulaş Balıkçılık — Cihangir & Maslak 1453". Plus layout.js meta description and OG description. ALL removed (limit 1/page; final count in homepage copy: 0). JSON-LD name strings in layout.js left untouched — structured data, not visible copy; changing them risks the SEO work.
- Repetition ("sofra" root ×6 in visible copy): H1 "Soframızda", Signature H2 "Sofranın imzası", closing "sofrada o var", Branches H2 "tek sofra", Journey ch.03 title SOFRA + text "ailenin sofrasına", Manifesto "sofranızda". Cut to two homes: the H1 slogan and the closing line. Others rewritten (Manifesto → "önünüzde olur", Branches H2 → "Cihangir ve Maslak 1453", ch.03 text → "aile masasına").
- "her gece 01.00'de halden" stated twice (Manifesto + HAL chapter). Kept once, in the HAL chapter where it belongs; Manifesto reworded.
- Rule-of-three padding: Journey ch.03 "Izgara, tava ve mezelerle…" rewritten as a single concrete clause.
- "imza" doubled: kicker İMZA LEZZETLER + H2 "Sofranın imzası". H2 becomes "İmza lezzetler", marker carries the numbering.
- Meta description ends "Dijital menümüzü keşfedin." — mild puffery; rewritten with the em-dash fix.

## Rule 6 — Real Proof (1 fabricated quote + 6 wrong prices + 1 wrong count)
- GuestVoice section: quote "Hamsi tavası sanki sabah denizdeydi; çıtır, sıcak ve tertemiz." attributed only to "Misafir yorumu, Google" — unverifiable, reads fabricated. Section replaced with a factual hairline list: alkolsüz aile restoranı, fiyatların menüyle aynı olduğu, rezervasyon telefonları (both branches, tel: links), günlük av notu.
- WRONG PRICES vs the client's own menu PDF — homepage → PDF:
  - Levrek Izgara 600 → 700 ₺
  - Hamsi Tava 500 → 600 ₺
  - Kalamar Tava 500 → 600 ₺
  - Çipura Izgara 600 → 700 ₺
  - Fener Kavurma 850 → 900 ₺
  - Jumbo Karides 990 → 1.100 ₺
  - Correct already: Midye Dolma 20 ₺/adet.
  Prices are hardcoded in LuxuryHome.jsx (SIGNATURE/MORE arrays); menuData.js and src/lib/menu.json do NOT feed the homepage, so fixes land in the component. (Meze list added in the R2 rebuild carries PDF prices: Ahtapot Salatası 600, Lakerda 550 — PDF spells "Lekarda", page keeps standard Turkish "Lakerda", same flag as the mockup run — Çiroz 550, İsli Midye 600, Şakşuka 350, Haydari 300.)
- "8 kategoride 81 çeşit" contradicts the PDF: 84 food items, 9 food categories. Fixed to "9 kategoride 84 çeşit".
- Facts verified correct: Cihangir 0212 434 25 02, Maslak 0212 813 57 57, Instagram @ulasbalik_restaurant (Colophon), ratings 4.8 / 4.9. No "teyit bekliyor" notes in the homepage layer. Photos are the restaurant's real WebP dish photos.
- Note: src/data/ulasConfig.js still carries instagramHandle "@ulasbalik" / instagramUrl …/ulasbalik/ as the primary social and CIHANGIR_CONFIRMED_PHONE_DISPLAY = null with an unresolved 434 25 02 vs 434 23 02 comment. The homepage hardcodes the correct values, so nothing visible changes; flagged for the owner, NOT silently rewritten (config feeds other pages and the phone confirmation is the client's call).

## Rule 7 — Motion
- `Reveal` component + `.lux-reveal` CSS: IntersectionObserver fade-up (opacity + translateY 12px, 800ms) on EVERY section block with stagger delays (i*120, i*100, 150, 200) — the banned repetitive pattern. Component, all usages, and the CSS removed.
- Hero parallax: scroll listener rewriting the hero image transform (translateY + scale 1.08) — decorative scroll-linked motion. Removed; hero image static.
- `.lux-cue`: infinite 3.2s pulsing scroll cue. Animation removed; a static hairline cue remains.
- Kept (functional): lux-link underline sweep, button/link hover colour transitions, photo hover zoom (single purposeful hover, 1.03), modal animations in globals (used by ReservationModal), prefers-reduced-motion block.

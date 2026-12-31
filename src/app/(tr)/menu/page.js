"use client";

import React, { useState, useRef, useEffect } from "react";
import { menuData } from "@/data/menuData";
import FoodCard from "@/components/FoodCard";
import { useAppContext } from "@/context/AppContext";
import SmartFilters from "@/components/SmartFilters";
import { CategoryIcon } from "@/components/BrandIcons";
import { trackViewItemList } from "@/lib/analytics";
import { matchesMenuSearch } from "@/lib/menuSearch";

const featuredDishIds = [
  "levrek_izgara",
  "midye_dolma",
  "hamsili_pilav",
  "cipura_izgara",
  "kalamar_tava",
  "hamsi_tava",
  "fener_kavurma",
  "jumbo_karides",
  "balik_corbasi",
  "kabak_tatlisi",
];

const bestsellerTitles = {
  tr: "En Çok Satanlar",
  en: "Bestsellers",
  ar: "الأكثر مبيعًا",
  fa: "پرفروش‌ترین‌ها",
  ru: "Хиты продаж",
  fr: "Meilleures ventes",
  de: "Bestseller",
  it: "Più venduti",
  es: "Más vendidos",
  zh: "热销菜品",
};

function FeaturedDishesShowcase() {
  const { lang } = useAppContext();
  const featured = featuredDishIds
    .map((id) => {
      for (const category of menuData) {
        const item = category.items?.find((candidate) => candidate.id === id);
        if (item) return { item, categoryId: category.id };
      }
      return null;
    })
    .filter(Boolean);

  if (!featured.length) return null;

  return (
    <section aria-labelledby="menu-bestsellers" className="max-w-5xl mx-auto px-3 sm:px-5 pt-5">
      <h2
        id="menu-bestsellers"
        className="text-lg sm:text-xl font-black text-[#2E3B44] tracking-wide"
        style={{ fontFamily: "var(--font-cairo)" }}
      >
        {bestsellerTitles[lang] || bestsellerTitles.tr}
      </h2>
      <div className="mt-3 flex gap-3.5 overflow-x-auto pb-2 snap-x snap-mandatory no-scrollbar">
        {featured.map(({ item, categoryId }, index) => (
          <div key={item.id} className="w-[248px] sm:w-[272px] shrink-0 snap-start">
            <FoodCard item={item} categoryId={categoryId} isVertical priority={index < 2} />
          </div>
        ))}
      </div>
    </section>
  );
}

/**
 * Unified Category Navigation Bar matching `media_1794142386195_ac1f9251.jpg`
 */
function MenuCategoryBar({ categories, activeCategory, setActiveCategory }) {
  const { menuT } = useAppContext();
  const scrollRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const activeBtn = el.querySelector(`[data-cat="${activeCategory}"]`);
    if (activeBtn) {
      const containerRect = el.getBoundingClientRect();
      const btnRect = activeBtn.getBoundingClientRect();
      const offset =
        btnRect.left - containerRect.left - containerRect.width / 2 + btnRect.width / 2;
      el.scrollBy({ left: offset, behavior: "smooth" });
    }
  }, [activeCategory]);

  return (
    <div className="w-full pt-5 sm:pt-6 pb-1.5">
      <div className="max-w-5xl mx-auto px-3 sm:px-5">
        {/* Single Unified Ivory Bar */}
        <div
          ref={scrollRef}
          className="bg-[#F4F9FB] border border-[#D6EBF5] rounded-2xl p-1 shadow-sm flex items-stretch overflow-x-auto no-scrollbar gap-1"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                data-cat={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative shrink-0 flex flex-col items-center justify-center gap-1 min-w-[74px] sm:min-w-[96px] py-2.5 px-2.5 rounded-xl transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#06384E] text-white shadow-sm"
                    : "bg-transparent text-[#2E3B44] hover:bg-[#E7F3F9]/60"
                }`}
              >
                <CategoryIcon
                  id={cat.id}
                  size={25}
                  className={isActive ? "text-white" : "text-[#2E3B44]"}
                />

                <span
                  className={`text-[11px] sm:text-xs font-extrabold text-center leading-tight whitespace-nowrap ${
                    isActive ? "text-white" : "text-[#2E3B44]"
                  }`}
                  style={{ fontFamily: "var(--font-cairo)" }}
                >
                  {menuT?.categories?.[cat.id] || cat.category.tr || cat.category.en}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState(menuData[0].id);
  const [activeFilter, setActiveFilter] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const { t, lang, menuT, getLivePrice } = useAppContext();
  const menuSectionRef = useRef(null);

  // Restore state from URL hash on first mount
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const rafId = requestAnimationFrame(() => {
      const [catPart, queryPart] = hash.split("?");
      const catId = catPart?.trim();
      if (catId && menuData.find((c) => c.id === catId)) {
        setActiveCategory(catId);
      }
      if (queryPart) {
        const params = new URLSearchParams(queryPart);
        const filter = params.get("filter");
        if (filter) setActiveFilter(filter);
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Persist state to URL hash whenever it changes
  useEffect(() => {
    const hash = activeFilter
      ? `${activeCategory}?filter=${activeFilter}`
      : activeCategory;
    const url = `${window.location.pathname}${window.location.search}#${hash}`;
    window.history.replaceState(null, "", url);
  }, [activeCategory, activeFilter]);

  const scrollToMenu = () => {
    if (!menuSectionRef.current || typeof window === "undefined") return;
    const headerOffset =
      parseInt(
        getComputedStyle(document.documentElement).getPropertyValue("--header-height") || "88",
        10
      ) || 88;
    const rect = menuSectionRef.current.getBoundingClientRect();
    const targetY = window.scrollY + rect.top - headerOffset;
    if (Math.abs(window.scrollY - targetY) > 12) {
      window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
    }
  };

  const handleCategorySelect = (catId) => {
    setActiveCategory(catId);
    scrollToMenu();
  };

  const handleFilterSelect = (filter) => {
    setActiveFilter(filter);
  };

  useEffect(() => {
    const category = menuData.find((c) => c.id === activeCategory);
    if (category && category.items) {
      const itemsToTrack = category.items
        .filter((item) => {
          if (!activeFilter) return true;
          return item.tags?.includes(activeFilter);
        })
        .map((item) => ({
          id: item.id,
          name: menuT?.items?.[item.id]?.name || item.name?.tr || item.id,
          category: activeCategory,
          price: getLivePrice(item) ?? undefined,
        }));
      trackViewItemList(itemsToTrack, activeCategory);
    }
    // Prices/dictionary are read at category-change time on purpose:
    // depending on them would re-fire view_item_list on price refresh.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategory, activeFilter]);

  // One predicate for the rendered list and the result count, with
  // Turkish folding (izgara / IZGARA / ızgara all match) across the
  // Turkish name, English name, localized name/description and the
  // category name. Search still spans every category; without a
  // query only the active category renders, exactly as before.
  const itemMatches = (category, item) => {
    if (activeFilter && !item.tags?.includes(activeFilter)) return false;
    if (!searchQuery.trim()) return true;
    return matchesMenuSearch(searchQuery, [
      item.name?.tr,
      item.name?.en,
      menuT?.items?.[item.id]?.name,
      menuT?.items?.[item.id]?.desc,
      menuT?.categories?.[category.id],
      category.category?.tr,
    ]);
  };
  const resultCount =
    searchQuery.trim() || activeFilter
      ? menuData.reduce(
          (sum, category) =>
            sum +
            (searchQuery.trim() || activeCategory === category.id
              ? category.items.filter((item) => itemMatches(category, item))
                  .length
              : 0),
          0
        )
      : null;

  const menuHeadings = {
    tr: "Menü",
    en: "Menu",
    ar: "قائمة الطعام",
    fa: "منوی غذا",
    ru: "Меню",
    fr: "Menu",
    de: "Speisekarte",
    it: "Menu",
    es: "Menú",
    zh: "菜单",
  };

  return (
    <div className="bg-[#E7F3F9] min-h-screen text-[#2E3B44] font-sans">
      <div className="max-w-5xl mx-auto px-3 sm:px-5 pt-6 sm:pt-8">
        <h1
          className="text-2xl sm:text-3xl font-black text-[#2E3B44] tracking-wide"
          style={{ fontFamily: "var(--font-cairo)" }}
        >
          {menuHeadings[lang] || t?.menu || menuHeadings.tr}
        </h1>
      </div>
      {!searchQuery.trim() && !activeFilter && <FeaturedDishesShowcase />}
      {/* Anchor right above sticky bar */}
      <div ref={menuSectionRef} className="h-0 w-full" />

      {/* ═══════════════════════════════════════════
          STICKY CATEGORY TABS & SMART FILTERS
          Uses dynamic `top: var(--header-height, 88px)` so it docks
          cleanly right under the curved header wave without ever clipping!
          ═══════════════════════════════════════════ */}
      <div
        style={{ top: "var(--header-height, 88px)" }}
        className="sticky z-30 bg-[#E7F3F9]/95 backdrop-blur-md pb-2.5 border-b border-[#D6EBF5]/50 shadow-2xs transition-[top] duration-150"
      >
        <MenuCategoryBar
          categories={menuData}
          activeCategory={activeCategory}
          setActiveCategory={handleCategorySelect}
        />

        {/* Smart Filters Pills */}
        <div className="max-w-5xl mx-auto px-3 sm:px-5 pt-1">
          <SmartFilters
            activeFilter={activeFilter}
            setActiveFilter={handleFilterSelect}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          MENU ITEMS LIST (Single-Column Mobile, 2-Column Desktop)
          ═══════════════════════════════════════════ */}
      {resultCount !== null && (
        <p
          aria-live="polite"
          className="max-w-5xl mx-auto px-3 sm:px-5 pt-3 text-xs font-extrabold text-[#53636E]"
        >
          {(t?.searchResultsCount || "{count}").replace(
            "{count}",
            String(resultCount)
          )}
        </p>
      )}
      <section className="max-w-5xl mx-auto px-3 sm:px-5 py-3.5 pb-32 min-h-[55vh]">
        {menuData.map((category) => {
          if (activeCategory !== category.id && !searchQuery.trim()) return null;

          const filteredItems = category.items.filter((item) =>
            itemMatches(category, item)
          );

          if (searchQuery.trim() && filteredItems.length === 0) return null;

          return (
            <div key={category.id} className="mb-6 last:mb-0 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
                {filteredItems.filter((item) => item && item.id).length > 0 ? (
                  filteredItems
                    .filter((item) => item && item.id)
                    .map((item, index) => (
                      <FoodCard
                        key={item.id}
                        item={item}
                        categoryId={category.id}
                        index={index}
                        priority={index < 2}
                      />
                    ))
                ) : (
                  <div className="col-span-full py-16 text-center bg-[#F4F9FB] rounded-2xl border border-[#D6EBF5]">
                    <p className="text-[#53636E] font-semibold tracking-wide">
                      {t?.noResults ||
                        (lang === "ar"
                          ? "لا توجد أطباق تطابق الفلتر المحدد."
                          : lang === "tr"
                          ? "Seçilen filtreye uygun ürün bulunamadı."
                          : "No dishes match the selected filter.")}
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}

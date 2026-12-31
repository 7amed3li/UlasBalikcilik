"use client";

import React, { useState, useRef, useEffect } from "react";
import { menuData } from "@/data/menuData";
import FoodCard from "@/components/FoodCard";
import Image from "next/image";
import { useAppContext } from "@/context/AppContext";
import dynamic from "next/dynamic";
import SmartFilters from "@/components/SmartFilters";
const DishModal = dynamic(() => import("@/components/DishModal"), { ssr: false });
import { TbChevronRight as CaretRight } from "react-icons/tb";
import { CategoryIcon } from "@/components/BrandIcons";
import { trackViewItemList } from "@/lib/analytics";
import { matchesMenuSearch } from "@/lib/menuSearch";
import OfferBanner from "@/components/OfferBanner";
import ReservationWhatsAppActions from "@/components/ReservationWhatsAppActions";
import ContextualGuideLinks from "@/components/ContextualGuideLinks";

// ─── Ulaş Balıkçılık Signature "GÜNÜN AVI" Showcase ───
const featuredDishes = [
  {
    id: "levrek_izgara",
    menuItemId: "levrek_izgara",
    categoryId: "izgaralar",
    image: null,
  },
  {
    id: "midye_dolma",
    menuItemId: "midye_dolma",
    categoryId: "mezeler",
    image: null,
  },
  {
    id: "hamsili_pilav",
    menuItemId: "hamsili_pilav",
    categoryId: "tavalar",
    image: null,
  },
  {
    id: "cipura_izgara",
    menuItemId: "cipura_izgara",
    categoryId: "izgaralar",
    image: null,
  },
  {
    id: "kalamar_tava",
    menuItemId: "kalamar_tava",
    categoryId: "tavalar",
    image: null,
  },
  {
    id: "hamsi_tava",
    menuItemId: "hamsi_tava",
    categoryId: "tavalar",
    image: null,
  },
  {
    id: "fener_kavurma",
    menuItemId: "fener_kavurma",
    categoryId: "tavalar",
    image: null,
  },
  {
    id: "jumbo_karides",
    menuItemId: "jumbo_karides",
    categoryId: "izgaralar",
    image: null,
  },
  {
    id: "balik_corbasi",
    menuItemId: "balik_corbasi",
    categoryId: "corbalar",
    image: null,
  },
  {
    id: "kabak_tatlisi",
    menuItemId: "kabak_tatlisi",
    categoryId: "tatlilar",
    image: "/images/menu_photos/tatl-lar/tatl-lar__kabak-tatl-s__3535484.webp",
  },
];

function FeaturedDishesShowcase({ onExplore }) {
  const { lang, menuT } = useAppContext();
  const activeLang = lang || "tr";
  const [selectedDish, setSelectedDish] = useState(null);

  const getSectionTitle = () =>
    ({
      tr: "GÜNÜN AVI", en: "CATCH OF THE DAY", ar: "صيد اليوم",
      ru: "УЛОВ ДНЯ", fa: "صید روز", fr: "PÊCHE DU JOUR",
      de: "FANG DES TAGES", it: "PESCATO DEL GIORNO",
      es: "PESCA DEL DÍA", zh: "今日渔获",
    })[activeLang] || "CATCH OF THE DAY";

  const getSubtitle = () =>
    ({
      tr: "Karadeniz'den en taze lezzetler",
      en: "Freshest flavors from the Black Sea",
      ar: "أشهى أطباق البحر الأسود الطازجة",
      ru: "Свежайшие вкусы Чёрного моря",
      fa: "تازه‌ترین طعم‌های دریای سیاه",
      fr: "Les saveurs les plus fraîches de la mer Noire",
      de: "Frische Aromen vom Schwarzen Meer",
      it: "I sapori più freschi del Mar Nero",
      es: "Los sabores más frescos del mar Negro",
      zh: "来自黑海的最新鲜风味",
    })[activeLang] || "Freshest flavors from the Black Sea";

  return (
    <section className="relative w-full overflow-hidden bg-[#F4F9FB] border-b border-[#D6EBF5]/70 pt-6 sm:pt-7 pb-3.5 shadow-2xs">
      <div className="max-w-5xl mx-auto px-3 sm:px-5">
        {/* Header Row: GÜNÜN AVI + Coral Brush Stroke on Left, Subtitle + Chevron on Right */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <h2
              className="text-base sm:text-lg font-black text-[#2E3B44] tracking-wide uppercase"
              style={{ fontFamily: "var(--font-cairo)" }}
            >
              {getSectionTitle()}
            </h2>
            {/* Coral Red Brush Stroke SVG matching reference */}
            <svg
              viewBox="0 0 64 10"
              className="w-12 sm:w-14 h-2.5 text-[#0C96DF] fill-current"
              aria-hidden="true"
            >
              <path d="M2,7 C18,2 42,1 62,5 C45,8 20,9 2,7 Z" />
            </svg>
          </div>

          <button
            type="button"
            onClick={onExplore}
            className="flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[#53636E] hover:text-[#2E3B44] transition-colors cursor-pointer"
          >
            <span>{getSubtitle()}</span>
            <CaretRight size={13} weight="bold" className="text-[#2E3B44]" />
          </button>
        </div>

        {/* Circular Plates Row matching reference */}
        <div className="flex overflow-x-auto gap-3.5 sm:gap-5 no-scrollbar pb-1 px-0.5 snap-x snap-mandatory">
          {featuredDishes.map((dish) => {
            const fullItem = menuData
              .flatMap((c) => c.items || [])
              .find((i) => i.id === dish.menuItemId);
            const itemImage = fullItem?.image || dish.image;
            const translatedName =
              menuT?.items?.[dish.menuItemId]?.name ||
              fullItem?.name?.[activeLang] ||
              fullItem?.name?.tr ||
              "Özel Seçim";
            const translatedDesc =
              menuT?.items?.[dish.menuItemId]?.desc ||
              fullItem?.description?.[activeLang] ||
              fullItem?.description?.tr ||
              "";

            return (
              <button
                type="button"
                key={dish.id}
                className="relative flex flex-col items-center shrink-0 cursor-pointer group w-[80px] sm:w-[92px] snap-center text-center focus:outline-none"
                onClick={() =>
                  setSelectedDish({
                    ...dish,
                    fullItem,
                    translatedName,
                    translatedDesc,
                    itemImage,
                  })
                }
              >
                {/* Ceramic Plate Circle Frame */}
                <div className="relative w-[76px] h-[76px] sm:w-[88px] sm:h-[88px] rounded-full p-1 bg-white border border-[#D6EBF5] shadow-md group-hover:border-[#0C96DF] transition-all">
                  <div className="relative w-full h-full rounded-full overflow-hidden bg-[#06384E] border border-[#E7F3F9] flex flex-col items-center justify-center">
                    {itemImage ? (
                      <Image
                        src={itemImage}
                        alt={translatedName}
                        fill
                        style={{ objectFit: "cover" }}
                        sizes="(max-width: 640px) 76px, 88px"
                        className="transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      /* Ceramic Plate Rim + Coastal Icon Slot */
                      <div className="w-[84%] h-[84%] rounded-full border border-dashed border-[#D6EBF5]/45 flex flex-col items-center justify-center text-[#F4F9FB] group-hover:scale-110 transition-transform">
                        <CategoryIcon
                          id={dish.categoryId}
                          size={28}
                          className="text-[#F4F9FB] drop-shadow-xs"
                        />
                        {/* Lemon slice accent dot */}
                        <span className="w-2.5 h-1.5 rounded-full bg-[#EE7B3F] mt-0.5 opacity-90" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Dish Name Underneath */}
                <span
                  className="text-[11px] sm:text-xs text-center font-extrabold text-[#2E3B44] leading-tight mt-1.5 group-hover:text-[#0C96DF] transition-colors line-clamp-1 w-full"
                  style={{ fontFamily: "var(--font-cairo)" }}
                >
                  {translatedName}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Modal for Featured Dish */}
      {selectedDish && (
        <DishModal
          isOpen={true}
          setIsOpen={() => setSelectedDish(null)}
          item={
            selectedDish.fullItem || {
              id: selectedDish.menuItemId,
              image: selectedDish.itemImage,
            }
          }
          customName={selectedDish.translatedName}
          customDesc={selectedDish.translatedDesc}
          customImage={selectedDish.itemImage}
        />
      )}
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
        <OfferBanner lang={lang} placement="menu" className="mt-4" />
        <ReservationWhatsAppActions lang={lang} className="mt-4" />
      </div>
      {/* ═══════════════════════════════════════════
          GÜNÜN AVI — COMPACT HORIZONTAL STRIP
          ═══════════════════════════════════════════ */}
      <FeaturedDishesShowcase
        onExplore={scrollToMenu}
        onSelectCategory={handleCategorySelect}
      />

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
      <section className="max-w-5xl mx-auto px-3 sm:px-5 py-3.5 pb-14 min-h-[55vh]">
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
      <div className="max-w-5xl mx-auto px-3 sm:px-5 pb-16">
        <ContextualGuideLinks lang={lang} slugs={["fish-menu-and-prices", "whatsapp-fish-order-discount", "alcohol-free-family-fish-restaurant", "how-to-choose-fish-istanbul", "seasonal-fish-istanbul", "fish-restaurant-reservation", "fish-dinner-cost-istanbul", "first-visit-fish-restaurant-istanbul", "turkish-breakfast-maslak-1453"]} />
      </div>
    </div>
  );
}

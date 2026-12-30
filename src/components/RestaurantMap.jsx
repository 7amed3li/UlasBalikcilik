"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  TbMapPin as MapPin,
  TbExternalLink as ExternalLink,
  TbNavigation as Navigation,
} from "react-icons/tb";
import { useAppContext } from "../context/AppContext";
import { ULAS_CONFIG } from "../data/ulasConfig";

// Per-branch display facts for the map box. The embed and the
// open-in-Maps target both come from ULAS_CONFIG so each branch
// points at its own listing.
const BRANCH_MAP_META = {
  cihangir: {
    short: "Cihangir",
    shortAr: "جيهانغير",
    address: "Kuloğlu, Liva Sk. No: 15/A, Beyoğlu",
    tag: "2XMJ+5X Beyoğlu",
  },
  maslak: {
    short: "Maslak 1453",
    shortAr: "مسلك 1453",
    address: "Yeni Ağaoğlu Maslak 1453, Sarıyer",
    tag: "Yeni Ağaoğlu Maslak 1453 • Sarıyer",
  },
};

export default function RestaurantMap({
  heightClass = "h-48 sm:h-56",
  className = "mb-8",
  showDirectionsButton = false,
  branch = "cihangir",
}) {
  const { lang, language, t } = useAppContext();
  const currentLang = lang || language || "tr";
  const [isMapVisible, setIsMapVisible] = useState(false);
  const [iframeFailed, setIframeFailed] = useState(false);
  const mapRef = useRef(null);

  const branchCfg = ULAS_CONFIG.branches[branch] || ULAS_CONFIG.branches.cihangir;
  const meta = BRANCH_MAP_META[branch] || BRANCH_MAP_META.cihangir;
  const googleMapsUrl = branchCfg.googleMapsUrl || branchCfg.mapUrl;
  const primaryEmbedUrl = branchCfg.mapEmbedUrl;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsMapVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "400px",
        threshold: 0,
      }
    );

    if (mapRef.current) {
      observer.observe(mapRef.current);
    }

    const fallbackTimer = setTimeout(() => {
      setIsMapVisible(true);
    }, 2500);

    return () => {
      observer.disconnect();
      clearTimeout(fallbackTimer);
    };
  }, []);

  const handleIframeError = useCallback(() => {
    setIframeFailed(true);
  }, []);

  const labels = {
    tr: {
      openMaps: "Haritalar'da Aç",
      restaurantName: `Ulaş Balıkçılık | ${meta.short}`,
      address: meta.address,
      plusCode: meta.tag,
      getDirections: `${meta.short} Şube Yol Tarifi`,
      loading: "Harita Yükleniyor...",
      tapToOpen: "Haritayı açmak için dokunun",
    },
    en: {
      openMaps: "Open in Maps",
      restaurantName: `Ulaş Balıkçılık | ${meta.short}`,
      address: meta.address,
      plusCode: meta.tag,
      getDirections: `Directions to ${meta.short} Branch`,
      loading: "Loading Map...",
      tapToOpen: "Tap to open map",
    },
    ar: {
      openMaps: "افتح في الخرائط",
      restaurantName: `Ulaş Balıkçılık | ${meta.shortAr}`,
      address: meta.address,
      plusCode: meta.tag,
      getDirections: `الاتجاهات إلى فرع ${meta.shortAr}`,
      loading: "جاري تحميل الخريطة...",
      tapToOpen: "انقر لفتح الخريطة",
    },
    de: {
      openMaps: "In Maps öffnen",
      restaurantName: `Ulaş Balıkçılık | ${meta.short}`,
      address: meta.address,
      plusCode: meta.tag,
      getDirections: `Route zur Filiale ${meta.short}`,
      loading: "Karte wird geladen...",
      tapToOpen: "Zum Öffnen der Karte tippen",
    },
    fr: {
      openMaps: "Ouvrir dans Maps",
      restaurantName: `Ulaş Balıkçılık | ${meta.short}`,
      address: meta.address,
      plusCode: meta.tag,
      getDirections: `Itinéraire vers le restaurant ${meta.short}`,
      loading: "Chargement de la carte...",
      tapToOpen: "Touchez pour ouvrir la carte",
    },
    ru: {
      openMaps: "Открыть в картах",
      restaurantName: `Ulaş Balıkçılık | ${meta.short}`,
      address: meta.address,
      plusCode: meta.tag,
      getDirections: `Маршрут к филиалу ${meta.short}`,
      loading: "Загрузка карты...",
      tapToOpen: "Нажмите, чтобы открыть карту",
    },
    es: {
      openMaps: "Abrir en Maps",
      restaurantName: `Ulaş Balıkçılık | ${meta.short}`,
      address: meta.address,
      plusCode: meta.tag,
      getDirections: `Cómo llegar al local de ${meta.short}`,
      loading: "Cargando el mapa...",
      tapToOpen: "Toca para abrir el mapa",
    },
    it: {
      openMaps: "Apri in Maps",
      restaurantName: `Ulaş Balıkçılık | ${meta.short}`,
      address: meta.address,
      plusCode: meta.tag,
      getDirections: `Indicazioni per la sede ${meta.short}`,
      loading: "Caricamento della mappa...",
      tapToOpen: "Tocca per aprire la mappa",
    },
    fa: {
      openMaps: "باز کردن در نقشه",
      restaurantName: `Ulaş Balıkçılık | ${meta.shortAr}`,
      address: meta.address,
      plusCode: meta.tag,
      getDirections: `مسیر شعبه ${meta.shortAr}`,
      loading: "در حال بارگذاری نقشه...",
      tapToOpen: "برای باز کردن نقشه ضربه بزنید",
    },
    zh: {
      openMaps: "在地图中打开",
      restaurantName: `Ulaş Balıkçılık | ${meta.short}`,
      address: meta.address,
      plusCode: meta.tag,
      getDirections: `前往${meta.short}店的路线`,
      loading: "地图加载中...",
      tapToOpen: "点击打开地图",
    },
  };

  const currentLabels = labels[currentLang] || labels.en;

  return (
    <div className={`w-full ${className}`}>
      <div
        ref={mapRef}
        className={`relative w-full ${heightClass} rounded-2xl bg-[#E7F3F9] overflow-hidden border border-[#D6EBF5] hover:border-[#0C96DF] transition-colors shadow-xs`}
      >
        {!isMapVisible ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-[#0C96DF]">
            <MapPin className="w-8 h-8 mb-2 animate-bounce text-[#0C96DF]" />
            <span className="text-xs uppercase tracking-widest font-bold">
              {currentLabels.loading}
            </span>
          </div>
        ) : !iframeFailed ? (
          <iframe
            src={primaryEmbedUrl}
            loading="eager"
            referrerPolicy="no-referrer-when-downgrade"
            title={`Ulaş Balıkçılık ${meta.short} Konumu`}
            allow="geolocation"
            sandbox="allow-scripts allow-same-origin allow-popups"
            className="w-full h-full border-0 pointer-events-none"
            style={{ minHeight: "192px" }}
            onError={handleIframeError}
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#F4F9FB]">
            <MapPin className="w-10 h-10 mb-2 text-[#0C96DF]" />
            <span className="text-sm font-bold text-[#2E3B44]">{currentLabels.restaurantName}</span>
            <span className="text-xs text-[#53636E] mt-1">{currentLabels.address}</span>
            <span className="text-xs text-[#0C96DF] mt-2 font-bold">{currentLabels.tapToOpen}</span>
          </div>
        )}

        <div className="absolute inset-0 bg-[#06384E]/10 pointer-events-none" />

        {/* Pin Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <div className="flex flex-col items-center -translate-y-4">
            <div className="px-3 py-1.5 rounded-xl bg-[#F4F9FB] border border-[#D6EBF5] shadow-md flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[#0C96DF]" />
              <span className="text-xs font-extrabold text-[#2E3B44] tracking-tight whitespace-nowrap">
                {currentLabels.restaurantName}
              </span>
            </div>

            <div className="relative z-10 w-9 h-9 rounded-full bg-[#0C96DF] shadow-md flex items-center justify-center border-2 border-[#F4F9FB]">
              <MapPin size={18} className="text-white" />
            </div>
          </div>
        </div>

        {/* Top Floating Action: Open in Maps */}
        <div className="absolute top-3 end-3 z-10 pointer-events-none">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F4F9FB] border border-[#D6EBF5] text-[#2E3B44] text-xs font-extrabold shadow-xs">
            <span>{currentLabels.openMaps}</span>
            <ExternalLink size={12} className="text-[#0C96DF]" />
          </div>
        </div>

        {/* Bottom Floating Tag */}
        <div className="absolute bottom-3 start-3 z-10 pointer-events-none">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#F4F9FB] border border-[#D6EBF5] text-[#2E3B44] text-[11px] font-bold shadow-xs">
            <Navigation size={11} className="text-[#0C96DF]" />
            <span>{currentLabels.plusCode}</span>
          </div>
        </div>

        {/* Tap layer: the whole box opens this branch in Google Maps.
            Sits above the iframe so the tap can never be swallowed
            by the embedded map (the old anchor-wrapped iframe lost
            taps on mobile browsers). */}
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 z-20 cursor-pointer"
          aria-label={(t?.aria?.mapLocation || "Google Haritalar: Ulaş Balıkçılık {branch}").replace("{branch}", meta.short)}
        />
      </div>

      {showDirectionsButton && (
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#0C96DF] hover:bg-[#06384E] text-white font-extrabold text-xs uppercase tracking-wider transition-colors shadow-sm"
        >
          <Navigation size={15} />
          <span>{currentLabels.getDirections}</span>
        </a>
      )}
    </div>
  );
}

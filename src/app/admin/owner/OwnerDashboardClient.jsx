"use client";

import { useState, useMemo, useRef, useEffect, Fragment } from "react";
import {
  TbSearch as Search,
  TbDeviceFloppy as Save,
  TbCircleCheck as CheckCircle,
  TbAlertCircle as AlertCircle,
  TbAlertTriangle as AlertTriangle,
  TbLoader2 as Loader,
  TbArrowRight as ArrowRight,
  TbChecks as Checks,
  TbChevronDown as ChevronDown,
  TbChevronUp as ChevronUp,
  TbRefresh as Refresh,
  TbListCheck as ListCheck,
} from "react-icons/tb";
import menuTr from "@/i18n/menu/tr.json";
import { menuData } from "@/data/menuData";

const menuItemNameMap = new Map();
menuData.forEach((cat) => {
  (cat.items || []).forEach((item) => {
    if (item.id && item.name?.tr) {
      menuItemNameMap.set(item.id, item.name.tr);
    }
  });
});

function formatProductName(slug) {
  if (!slug) return "";
  if (menuTr?.items?.[slug]?.name) return menuTr.items[slug].name;
  if (menuItemNameMap.has(slug)) return menuItemNameMap.get(slug);
  return slug
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

const isMissingPrice = (item) =>
  item.price === null || item.price === undefined || item.price === 0;

const needsAttention = (item) => isMissingPrice(item) || item.is_available === false;

// Draft text is what the owner typed. Turkish keyboards often produce a comma
// as the decimal separator, so accept both "450,50" and "450.50".
function parseDraft(text) {
  const trimmed = (text ?? "").trim();
  if (trimmed === "") return { kind: "empty" };
  const value = parseFloat(trimmed.replace(/\s/g, "").replace(",", "."));
  if (Number.isNaN(value) || value <= 0 || value > 1000000) return { kind: "invalid" };
  return { kind: "value", value };
}

function StatusLine({ status, dirty, onRetry }) {
  if (status?.state === "saving") {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0C96DF]">
        <Loader size={14} className="animate-spin" /> Kaydediliyor
      </span>
    );
  }
  if (status?.state === "saved") {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0C96DF]">
        <CheckCircle size={14} /> Kaydedildi
      </span>
    );
  }
  if (status?.state === "error") {
    return (
      <span className="inline-flex flex-wrap items-center gap-2 text-xs font-bold text-[#D15015]">
        <span className="inline-flex items-center gap-1">
          <AlertCircle size={14} /> {status.text || "Kaydedilemedi"}
        </span>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1 underline underline-offset-2 cursor-pointer min-h-[28px] px-1"
          >
            <Refresh size={13} /> Tekrar Dene
          </button>
        )}
      </span>
    );
  }
  if (dirty) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D15015]">
        <AlertTriangle size={14} /> Kaydedilmedi
      </span>
    );
  }
  return null;
}

export default function OwnerDashboardClient({ items }) {
  const displayName = (item) => item.name_tr || formatProductName(item.id);
  const categoryName = (item) => item.categories?.name_tr || item.category_id;

  const [localItems, setLocalItems] = useState(items);
  const [drafts, setDrafts] = useState({});
  const [rowStatus, setRowStatus] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("all");
  const [bulkCategory, setBulkCategory] = useState("");
  const [bulkConfirm, setBulkConfirm] = useState(false);
  const [bulkSaving, setBulkSaving] = useState(false);
  const [savingAll, setSavingAll] = useState(false);
  const [expandedId, setExpandedId] = useState(null);
  const [detailDraft, setDetailDraft] = useState({ name_tr: "", name_en: "", description_tr: "" });
  const [skippedIds, setSkippedIds] = useState(() => new Set());
  const [currentQueueId, setCurrentQueueId] = useState(null);

  const priceRefs = useRef(new Map());
  const queueInputRef = useRef(null);
  const savedTimers = useRef(new Map());
  const initialAttentionCount = useRef(items.filter(needsAttention).length);

  const stats = {
    total: localItems.length,
    missingPrice: localItems.filter(isMissingPrice).length,
    categories: new Set(localItems.map((i) => i.category_id).filter(Boolean)).size,
    available: localItems.filter((i) => i.is_available !== false).length,
  };

  const categories = useMemo(
    () => Array.from(new Set(localItems.map(categoryName).filter(Boolean))),
    [localItems]
  );

  const itemById = useMemo(() => {
    const map = new Map();
    localItems.forEach((item) => map.set(item.id, item));
    return map;
  }, [localItems]);

  const draftValue = (item) => {
    const draft = drafts[item.id];
    if (draft !== undefined) return draft;
    return isMissingPrice(item) ? "" : String(item.price);
  };

  const isDirty = (item) => {
    const draft = drafts[item.id];
    if (draft === undefined) return false;
    const parsed = parseDraft(draft);
    if (isMissingPrice(item)) return parsed.kind !== "empty";
    if (parsed.kind === "empty" || parsed.kind === "invalid") return true;
    return parsed.value !== item.price;
  };

  const dirtyItems = useMemo(
    () => localItems.filter(isDirty),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [localItems, drafts]
  );
  const dirtyCount = dirtyItems.length;

  const attentionItems = useMemo(() => {
    const list = localItems.filter(needsAttention);
    return list.sort((a, b) => {
      const aMissing = isMissingPrice(a) ? 0 : 1;
      const bMissing = isMissingPrice(b) ? 0 : 1;
      if (aMissing !== bMissing) return aMissing - bMissing;
      return categoryName(a).localeCompare(categoryName(b), "tr");
    });
  }, [localItems]);

  const queueItems = useMemo(
    () => attentionItems.filter((item) => !skippedIds.has(item.id)),
    [attentionItems, skippedIds]
  );

  const currentQueueItem =
    queueItems.find((item) => item.id === currentQueueId) || queueItems[0] || null;

  const resolvedCount = Math.max(
    0,
    initialAttentionCount.current - attentionItems.length
  );

  const filteredItems = localItems.filter((item) => {
    const term = searchTerm.trim().toLowerCase();
    const productName = displayName(item).toLowerCase();
    const matchesSearch =
      !term || item.id.toLowerCase().includes(term) || productName.includes(term);
    const matchesCat = categoryFilter === "all" || categoryName(item) === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const setStatus = (id, status) => {
    const existing = savedTimers.current.get(id);
    if (existing) clearTimeout(existing);
    savedTimers.current.delete(id);
    setRowStatus((prev) => ({ ...prev, [id]: status }));
    if (status?.state === "saved") {
      const timer = setTimeout(() => {
        setRowStatus((prev) => {
          if (prev[id]?.state !== "saved") return prev;
          const next = { ...prev };
          delete next[id];
          return next;
        });
      }, 2500);
      savedTimers.current.set(id, timer);
    }
  };

  const clearDraft = (id) => {
    setDrafts((prev) => {
      if (!(id in prev)) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const applySavedPrice = (id, value) => {
    setLocalItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, price: value } : item))
    );
  };

  // Single price save through the existing route (keeps the price history log)
  const savePriceFor = async (item) => {
    if (!isDirty(item)) return true;
    const parsed = parseDraft(drafts[item.id] ?? "");
    if (parsed.kind !== "value") {
      setStatus(item.id, { state: "error", text: "Geçerli bir fiyat girin." });
      return false;
    }
    setStatus(item.id, { state: "saving" });
    try {
      const res = await fetch("/api/admin/update-price", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId: item.id, newPrice: parsed.value }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Fiyat güncellenemedi.");
      applySavedPrice(item.id, parsed.value);
      clearDraft(item.id);
      setStatus(item.id, { state: "saved" });
      return true;
    } catch (err) {
      setStatus(item.id, { state: "error", text: err.message || "Kaydedilemedi." });
      return false;
    }
  };

  // One request for many prices through the bulk route
  const saveManyPrices = async (targets) => {
    const valid = [];
    targets.forEach((item) => {
      const parsed = parseDraft(drafts[item.id] ?? "");
      if (parsed.kind === "value") {
        valid.push({ item, value: parsed.value });
      } else {
        setStatus(item.id, { state: "error", text: "Geçerli bir fiyat girin." });
      }
    });
    if (valid.length === 0) return;
    valid.forEach(({ item }) => setStatus(item.id, { state: "saving" }));
    try {
      const res = await fetch("/api/admin/bulk-prices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: valid.map(({ item, value }) => ({ itemId: item.id, newPrice: value })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Toplu kayıt başarısız.");
      const resultById = new Map((data.results || []).map((r) => [r.itemId, r]));
      valid.forEach(({ item, value }) => {
        const result = resultById.get(item.id);
        if (result?.ok) {
          applySavedPrice(item.id, value);
          clearDraft(item.id);
          setStatus(item.id, { state: "saved" });
        } else {
          setStatus(item.id, {
            state: "error",
            text: result?.error || "Kaydedilemedi.",
          });
        }
      });
    } catch (err) {
      valid.forEach(({ item }) =>
        setStatus(item.id, { state: "error", text: err.message || "Kaydedilemedi." })
      );
    }
  };

  const handleSaveAll = async () => {
    if (dirtyCount === 0 || savingAll) return;
    setSavingAll(true);
    await saveManyPrices(dirtyItems);
    setSavingAll(false);
  };

  const setAvailability = async (item, nextValue) => {
    setLocalItems((prev) =>
      prev.map((entry) =>
        entry.id === item.id ? { ...entry, is_available: nextValue } : entry
      )
    );
    try {
      const res = await fetch("/api/admin/update-item", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId: item.id, is_available: nextValue }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Durum güncellenemedi.");
      setStatus(item.id, { state: "saved" });
      return true;
    } catch (err) {
      setLocalItems((prev) =>
        prev.map((entry) =>
          entry.id === item.id ? { ...entry, is_available: !nextValue } : entry
        )
      );
      setStatus(item.id, { state: "error", text: err.message || "Durum güncellenemedi." });
      return false;
    }
  };

  const handleToggleAvailability = (item) => {
    setAvailability(item, item.is_available === false ? true : false);
  };

  // Queue flow: save the price if one was typed, reopen the item if it was
  // off sale, then the fixed item leaves the queue and the next one slides in.
  const handleQueueSaveNext = async () => {
    const item = currentQueueItem;
    if (!item) return;
    let ok = true;
    if (isDirty(item)) ok = await savePriceFor(item);
    if (ok && item.is_available === false) {
      ok = await setAvailability(item, true);
    }
    if (ok) setCurrentQueueId(null);
  };

  const handleQueueSkip = () => {
    if (!currentQueueItem) return;
    setSkippedIds((prev) => new Set(prev).add(currentQueueItem.id));
    setCurrentQueueId(null);
  };

  const jumpToQueueItem = (item) => {
    setSkippedIds((prev) => {
      const next = new Set(prev);
      next.delete(item.id);
      return next;
    });
    setCurrentQueueId(item.id);
  };

  const openDetails = (item) => {
    if (expandedId === item.id) {
      setExpandedId(null);
      return;
    }
    setExpandedId(item.id);
    setDetailDraft({
      name_tr: item.name_tr || formatProductName(item.id),
      name_en: item.name_en || "",
      description_tr: item.description_tr || menuTr?.items?.[item.id]?.desc || "",
    });
  };

  const saveDetails = async (item) => {
    setStatus(item.id, { state: "saving" });
    try {
      const res = await fetch("/api/admin/update-item", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemId: item.id,
          name_tr: detailDraft.name_tr.trim(),
          name_en: detailDraft.name_en.trim(),
          description_tr: detailDraft.description_tr.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Ürün bilgileri güncellenemedi.");
      setLocalItems((prev) =>
        prev.map((entry) =>
          entry.id === item.id
            ? {
                ...entry,
                name_tr: detailDraft.name_tr.trim(),
                name_en: detailDraft.name_en.trim(),
                description_tr: detailDraft.description_tr.trim(),
              }
            : entry
        )
      );
      setExpandedId(null);
      setStatus(item.id, { state: "saved" });
    } catch (err) {
      setStatus(item.id, { state: "error", text: err.message || "Kaydedilemedi." });
    }
  };

  const handlePriceKeyDown = (event, item, visibleItems) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    (async () => {
      const ok = isDirty(item) ? await savePriceFor(item) : true;
      if (!ok) return;
      const index = visibleItems.findIndex((entry) => entry.id === item.id);
      const next = visibleItems[index + 1];
      if (next) {
        const el = priceRefs.current.get(next.id);
        if (el) {
          el.focus();
          el.select?.();
        }
      }
    })();
  };

  // Warn before leaving the page with unsaved edits
  useEffect(() => {
    if (dirtyCount === 0) return undefined;
    const handler = (event) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirtyCount]);

  // Keep the queue input focused as the owner works through the list
  useEffect(() => {
    if (activeTab === "attention" && currentQueueItem && queueInputRef.current) {
      queueInputRef.current.focus();
      queueInputRef.current.select?.();
    }
  }, [currentQueueItem?.id, activeTab]); // eslint-disable-line react-hooks/exhaustive-deps

  const effectiveBulkCategory = bulkCategory || categories[0] || "";
  const bulkItems = localItems.filter(
    (item) => categoryName(item) === effectiveBulkCategory
  );
  const bulkChanges = bulkItems
    .filter(isDirty)
    .map((item) => ({ item, parsed: parseDraft(drafts[item.id] ?? "") }));

  const handleBulkConfirmSave = async () => {
    setBulkSaving(true);
    await saveManyPrices(bulkChanges.map((entry) => entry.item));
    setBulkSaving(false);
    setBulkConfirm(false);
  };

  const priceInputClass =
    "w-full min-h-[48px] bg-white border-2 rounded-xl px-3 py-2.5 text-base font-bold text-[#2E3B44] focus:outline-none transition-colors";
  const priceBorderClass = (item) => {
    const status = rowStatus[item.id];
    if (status?.state === "error") return "border-[#D15015]";
    if (isDirty(item)) return "border-[#D15015]";
    return "border-[#D6EBF5] focus:border-[#0C96DF]";
  };

  return (
    <div className="space-y-6">
      {/* Dashboard summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#F4F9FB] border border-[#D6EBF5] rounded-2xl p-4 shadow-xs">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#53636E]">Toplam Ürün</p>
          <p className="text-3xl font-black text-[#2E3B44] mt-1">{stats.total}</p>
        </div>
        <button
          type="button"
          onClick={() => setActiveTab("attention")}
          className="bg-[#F4F9FB] border border-[#D6EBF5] rounded-2xl p-4 shadow-xs text-left cursor-pointer hover:border-[#D15015] transition-colors"
        >
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#53636E]">Fiyatı Eksik</p>
          <p className="text-3xl font-black text-[#D15015] mt-1">{stats.missingPrice}</p>
          {stats.missingPrice > 0 && (
            <p className="text-xs font-bold text-[#0C96DF] mt-1">Sırayla düzeltmek için dokunun</p>
          )}
        </button>
        <div className="bg-[#F4F9FB] border border-[#D6EBF5] rounded-2xl p-4 shadow-xs">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#53636E]">Kategori</p>
          <p className="text-3xl font-black text-[#2E3B44] mt-1">{stats.categories}</p>
        </div>
        <div className="bg-[#F4F9FB] border border-[#D6EBF5] rounded-2xl p-4 shadow-xs">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#53636E]">Satışta Olan</p>
          <p className="text-3xl font-black text-[#2E3B44] mt-1">{stats.available}</p>
        </div>
      </div>

      {/* Quick links */}
      <div className="flex flex-wrap gap-2">
        <a
          href="/menu"
          target="_blank"
          rel="noreferrer"
          className="text-xs px-4 py-2 border border-[#0C96DF] rounded-xl text-[#0C96DF] font-extrabold hover:bg-[#0C96DF] hover:text-white transition-colors"
        >
          Canlı Menüyü Aç
        </a>
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="text-xs px-4 py-2 border border-[#0C96DF] rounded-xl text-[#0C96DF] font-extrabold hover:bg-[#0C96DF] hover:text-white transition-colors"
        >
          Siteyi Aç
        </a>
      </div>

      {/* Sticky toolbar: tabs, search, filters and the unsaved changes bar
          stay reachable while the owner scrolls the long item list. */}
      <div className="sticky top-[76px] z-[5] -mx-4 sm:-mx-6 px-4 sm:px-6 py-3 bg-[#E7F3F9] space-y-3">
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`shrink-0 min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-extrabold border transition-colors cursor-pointer ${activeTab === "all"
                ? "bg-[#06384E] text-white border-[#06384E]"
                : "bg-[#F4F9FB] text-[#53636E] border-[#D6EBF5] hover:border-[#0C96DF]"
              }`}
          >
            Tüm Ürünler
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("attention")}
            className={`shrink-0 min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-extrabold border transition-colors cursor-pointer inline-flex items-center gap-2 ${activeTab === "attention"
                ? "bg-[#06384E] text-white border-[#06384E]"
                : "bg-[#F4F9FB] text-[#53636E] border-[#D6EBF5] hover:border-[#0C96DF]"
              }`}
          >
            <ListCheck size={17} /> Dikkat Gerekenler
            {attentionItems.length > 0 && (
              <span className="px-2 py-0.5 rounded-lg bg-[#D15015] text-white text-xs font-black">
                {attentionItems.length}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("bulk")}
            className={`shrink-0 min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-extrabold border transition-colors cursor-pointer ${activeTab === "bulk"
                ? "bg-[#06384E] text-white border-[#06384E]"
                : "bg-[#F4F9FB] text-[#53636E] border-[#D6EBF5] hover:border-[#0C96DF]"
              }`}
          >
            Toplu Fiyat
          </button>
        </div>

        {activeTab === "all" && (
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#53636E]"
                size={18}
              />
              <input
                type="text"
                placeholder="Balık, meze veya ürün ara..."
                className="w-full min-h-[48px] pl-10 pr-4 py-2.5 bg-[#F4F9FB] border border-[#D6EBF5] rounded-xl text-[#2E3B44] focus:outline-none focus:border-[#0C96DF] text-base font-medium"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select
              className="min-h-[48px] bg-[#F4F9FB] border border-[#D6EBF5] rounded-xl px-4 py-2.5 text-[#2E3B44] font-bold text-sm focus:outline-none focus:border-[#0C96DF]"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">Tüm Kategoriler ({localItems.length})</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        )}

        {dirtyCount > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FDF0E7] border border-[#D15015] rounded-xl px-4 py-2.5">
            <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#D15015]">
              <AlertTriangle size={17} />
              {dirtyCount} kaydedilmemiş değişiklik var
            </span>
            <button
              type="button"
              onClick={handleSaveAll}
              disabled={savingAll}
              className="min-h-[44px] px-5 py-2.5 bg-[#0C96DF] hover:bg-[#06384E] disabled:opacity-60 text-white text-sm font-extrabold rounded-xl inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              {savingAll ? <Loader size={16} className="animate-spin" /> : <Checks size={16} />}
              Tümünü Kaydet
            </button>
          </div>
        )}
      </div>

      {activeTab === "attention" && (
        <div className="space-y-4">
          {initialAttentionCount.current === 0 || attentionItems.length === 0 ? (
            <div className="bg-[#F4F9FB] border border-[#D6EBF5] rounded-2xl p-8 text-center shadow-xs">
              <p
                className="text-lg font-black text-[#2E3B44] inline-flex items-center gap-2"
                style={{ fontFamily: "var(--font-cairo)" }}
              >
                <CheckCircle size={22} className="text-[#0C96DF]" /> Eksik fiyat kalmadı
              </p>
              <p className="text-sm font-medium text-[#53636E] mt-2">
                Tüm ürünlerin fiyatı girilmiş ve hepsi satışta.
              </p>
            </div>
          ) : currentQueueItem ? (
            <>
              <div className="bg-[#F4F9FB] border-2 border-[#0C96DF] rounded-2xl p-5 shadow-xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2
                    className="text-lg font-black text-[#2E3B44]"
                    style={{ fontFamily: "var(--font-cairo)" }}
                  >
                    Sırayla Düzelt
                  </h2>
                  <span className="text-sm font-extrabold text-[#53636E]">
                    {resolvedCount + 1} / {initialAttentionCount.current} ürün
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#D6EBF5] overflow-hidden">
                  <div
                    className="h-full bg-[#0C96DF] transition-all"
                    style={{
                      width: `${Math.min(
                        100,
                        (resolvedCount / Math.max(1, initialAttentionCount.current)) * 100
                      )}%`,
                    }}
                  />
                </div>
                <div>
                  <p className="text-xl font-black text-[#2E3B44]">
                    {displayName(currentQueueItem)}
                  </p>
                  <p className="text-sm font-bold text-[#53636E] mt-0.5">
                    {categoryName(currentQueueItem)}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {isMissingPrice(currentQueueItem) && (
                      <span className="text-xs px-2.5 py-1 rounded-lg bg-[#D15015] text-white font-extrabold">
                        Fiyatı eksik
                      </span>
                    )}
                    {currentQueueItem.is_available === false && (
                      <span className="text-xs px-2.5 py-1 rounded-lg bg-[#53636E] text-white font-extrabold">
                        Satış dışı
                      </span>
                    )}
                  </div>
                </div>
                <label className="block">
                  <span className="block text-xs font-extrabold text-[#2E3B44] mb-1.5 uppercase tracking-wider">
                    Fiyat (₺)
                  </span>
                  <input
                    ref={queueInputRef}
                    type="text"
                    inputMode="decimal"
                    enterKeyHint="next"
                    placeholder="Fiyat girin"
                    className={`${priceInputClass} ${priceBorderClass(currentQueueItem)} text-lg`}
                    value={draftValue(currentQueueItem)}
                    onChange={(e) =>
                      setDrafts((prev) => ({ ...prev, [currentQueueItem.id]: e.target.value }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleQueueSaveNext();
                      }
                    }}
                  />
                </label>
                <StatusLine
                  status={rowStatus[currentQueueItem.id]}
                  dirty={isDirty(currentQueueItem)}
                  onRetry={handleQueueSaveNext}
                />
                {currentQueueItem.is_available === false && (
                  <p className="text-sm font-bold text-[#53636E]">
                    Bu ürün satış dışı. Kaydet ve Sonraki, ürünü tekrar satışa açar.
                  </p>
                )}
                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    type="button"
                    onClick={handleQueueSaveNext}
                    disabled={rowStatus[currentQueueItem.id]?.state === "saving"}
                    className="flex-1 min-h-[52px] px-5 py-3 bg-[#0C96DF] hover:bg-[#06384E] disabled:opacity-60 text-white text-base font-extrabold rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    {rowStatus[currentQueueItem.id]?.state === "saving" ? (
                      <Loader size={18} className="animate-spin" />
                    ) : (
                      <Save size={18} />
                    )}
                    Kaydet ve Sonraki <ArrowRight size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={handleQueueSkip}
                    className="min-h-[52px] px-5 py-3 border border-[#D6EBF5] rounded-xl text-[#53636E] text-base font-extrabold hover:bg-white cursor-pointer"
                  >
                    Şimdilik Geç
                  </button>
                </div>
              </div>

              <div className="bg-[#F4F9FB] border border-[#D6EBF5] rounded-2xl overflow-hidden shadow-xs">
                <p className="px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-[#53636E] border-b border-[#D6EBF5]/60">
                  Bekleyen ürünler ({attentionItems.length})
                </p>
                <ul className="divide-y divide-[#D6EBF5]/60">
                  {attentionItems.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => jumpToQueueItem(item)}
                        className={`w-full min-h-[52px] px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer transition-colors ${item.id === currentQueueItem.id
                            ? "bg-[#0C96DF]/10"
                            : "hover:bg-white/60"
                          }`}
                      >
                        <span>
                          <span className="block font-bold text-[#2E3B44]">
                            {displayName(item)}
                          </span>
                          <span className="block text-xs font-bold text-[#53636E]">
                            {categoryName(item)}
                            {skippedIds.has(item.id) ? " · geçildi" : ""}
                          </span>
                        </span>
                        <span className="flex shrink-0 flex-wrap justify-end gap-1.5">
                          {isMissingPrice(item) && (
                            <span className="text-[11px] px-2 py-1 rounded-lg bg-[#D15015] text-white font-extrabold">
                              Fiyatı eksik
                            </span>
                          )}
                          {item.is_available === false && (
                            <span className="text-[11px] px-2 py-1 rounded-lg bg-[#53636E] text-white font-extrabold">
                              Satış dışı
                            </span>
                          )}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ) : (
            <div className="bg-[#F4F9FB] border border-[#D6EBF5] rounded-2xl p-8 text-center shadow-xs space-y-4">
              <p className="text-base font-black text-[#2E3B44]">
                Bu oturumda tüm ürünler geçildi.
              </p>
              <p className="text-sm font-medium text-[#53636E]">
                {attentionItems.length} ürün hâlâ dikkat bekliyor.
              </p>
              <button
                type="button"
                onClick={() => setSkippedIds(new Set())}
                className="min-h-[48px] px-5 py-3 bg-[#0C96DF] hover:bg-[#06384E] text-white text-sm font-extrabold rounded-xl cursor-pointer transition-colors"
              >
                Geçilenleri Baştan Göster
              </button>
            </div>
          )}
        </div>
      )}

      {activeTab === "all" && (
        <div className="bg-[#F4F9FB] rounded-2xl border border-[#D6EBF5] overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse block md:table">
              <thead className="hidden md:table-header-group">
                <tr className="bg-[#06384E] text-white border-b border-[#D6EBF5] text-xs uppercase tracking-wider">
                  <th className="p-4 font-extrabold">Ürün</th>
                  <th className="p-4 font-extrabold">Kategori</th>
                  <th className="p-4 font-extrabold">Fiyat (₺)</th>
                  <th className="p-4 font-extrabold">Durum</th>
                  <th className="p-4 font-extrabold text-right">İşlem</th>
                </tr>
              </thead>
              <tbody className="block md:table-row-group divide-y divide-[#D6EBF5]/60">
                {filteredItems.map((item) => {
                  const status = rowStatus[item.id];
                  const dirty = isDirty(item);
                  return (
                    <Fragment key={item.id}>
                      <tr
                        className={`block md:table-row hover:bg-white/60 transition-colors p-4 md:p-0 mb-2 md:mb-0 ${dirty ? "bg-[#FDF0E7]/60" : ""
                          }`}
                      >
                        <td className="flex justify-between md:table-cell p-2 md:p-4">
                          <span className="md:hidden text-xs font-bold text-[#53636E] uppercase">
                            Ürün
                          </span>
                          <span>
                            <span className="block font-bold text-[#2E3B44]">
                              {displayName(item)}
                            </span>
                            <span className="mt-1 flex flex-wrap gap-1.5">
                              {isMissingPrice(item) && (
                                <span className="text-[11px] px-2 py-0.5 rounded-lg bg-[#D15015] text-white font-extrabold">
                                  Fiyatı eksik
                                </span>
                              )}
                              {dirty && (
                                <span className="text-[11px] px-2 py-0.5 rounded-lg border border-[#D15015] text-[#D15015] font-extrabold">
                                  Kaydedilmedi
                                </span>
                              )}
                            </span>
                          </span>
                        </td>

                        <td className="flex justify-between md:table-cell p-2 md:p-4">
                          <span className="md:hidden text-xs font-bold text-[#53636E] uppercase">
                            Kategori
                          </span>
                          <span className="text-[#53636E] text-sm font-medium">
                            {categoryName(item)}
                          </span>
                        </td>

                        <td className="block md:table-cell p-2 md:p-4">
                          <span className="md:hidden block text-xs font-bold text-[#53636E] uppercase mb-1.5">
                            Fiyat
                          </span>
                          <div className="md:w-40">
                            <input
                              ref={(el) => {
                                if (el) priceRefs.current.set(item.id, el);
                                else priceRefs.current.delete(item.id);
                              }}
                              type="text"
                              inputMode="decimal"
                              enterKeyHint="next"
                              placeholder="Fiyat girin"
                              aria-label={`${displayName(item)} fiyatı`}
                              className={`${priceInputClass} ${priceBorderClass(item)}`}
                              value={draftValue(item)}
                              onChange={(e) =>
                                setDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))
                              }
                              onKeyDown={(e) => handlePriceKeyDown(e, item, filteredItems)}
                            />
                            <div className="mt-1.5 min-h-[18px]">
                              <StatusLine
                                status={status}
                                dirty={dirty}
                                onRetry={() => savePriceFor(item)}
                              />
                            </div>
                          </div>
                        </td>

                        <td className="flex justify-between md:table-cell p-2 md:p-4 items-center">
                          <span className="md:hidden text-xs font-bold text-[#53636E] uppercase">
                            Durum
                          </span>
                          <button
                            type="button"
                            onClick={() => handleToggleAvailability(item)}
                            className={`min-h-[44px] text-xs px-4 py-2.5 rounded-xl font-extrabold border transition-colors cursor-pointer ${item.is_available === false
                                ? "border-[#D6EBF5] text-[#53636E] hover:bg-white"
                                : "border-[#0C96DF] text-[#0C96DF] hover:bg-[#0C96DF] hover:text-white"
                              }`}
                          >
                            {item.is_available === false ? "Satış Dışı" : "Satışta"}
                          </button>
                        </td>

                        <td className="flex justify-end gap-2 md:table-cell p-2 md:p-4 text-right">
                          <div className="flex justify-end gap-2 w-full md:w-auto">
                            {dirty && (
                              <button
                                type="button"
                                onClick={() => savePriceFor(item)}
                                disabled={status?.state === "saving"}
                                className="flex-1 md:flex-none min-h-[44px] text-xs px-4 py-2.5 bg-[#0C96DF] rounded-xl text-white font-extrabold flex items-center justify-center gap-1.5 hover:bg-[#06384E] disabled:opacity-60 cursor-pointer"
                              >
                                {status?.state === "saving" ? (
                                  <Loader size={14} className="animate-spin" />
                                ) : (
                                  <Save size={14} />
                                )}
                                Kaydet
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => openDetails(item)}
                              className="flex-1 md:flex-none min-h-[44px] text-xs px-4 py-2.5 border border-[#0C96DF] rounded-xl text-[#0C96DF] font-extrabold hover:bg-[#0C96DF] hover:text-white transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5"
                            >
                              Detaylar
                              {expandedId === item.id ? (
                                <ChevronUp size={14} />
                              ) : (
                                <ChevronDown size={14} />
                              )}
                            </button>
                          </div>
                        </td>
                      </tr>
                      {expandedId === item.id && (
                        <tr className="block md:table-row bg-white/70">
                          <td colSpan="5" className="block md:table-cell p-4">
                            <div className="grid gap-3 sm:grid-cols-2">
                              <label className="block">
                                <span className="block text-xs font-extrabold text-[#2E3B44] mb-1.5 uppercase tracking-wider">
                                  Ad (Türkçe)
                                </span>
                                <input
                                  type="text"
                                  className="w-full min-h-[48px] bg-white border border-[#D6EBF5] rounded-xl px-3 py-2.5 text-base text-[#2E3B44] font-medium focus:outline-none focus:border-[#0C96DF]"
                                  value={detailDraft.name_tr}
                                  onChange={(e) =>
                                    setDetailDraft((prev) => ({ ...prev, name_tr: e.target.value }))
                                  }
                                />
                              </label>
                              <label className="block">
                                <span className="block text-xs font-extrabold text-[#2E3B44] mb-1.5 uppercase tracking-wider">
                                  Ad (İngilizce)
                                </span>
                                <input
                                  type="text"
                                  className="w-full min-h-[48px] bg-white border border-[#D6EBF5] rounded-xl px-3 py-2.5 text-base text-[#2E3B44] font-medium focus:outline-none focus:border-[#0C96DF]"
                                  value={detailDraft.name_en}
                                  onChange={(e) =>
                                    setDetailDraft((prev) => ({ ...prev, name_en: e.target.value }))
                                  }
                                />
                              </label>
                              <label className="block sm:col-span-2">
                                <span className="block text-xs font-extrabold text-[#2E3B44] mb-1.5 uppercase tracking-wider">
                                  Açıklama (Türkçe)
                                </span>
                                <textarea
                                  rows={2}
                                  className="w-full bg-white border border-[#D6EBF5] rounded-xl px-3 py-2.5 text-base text-[#2E3B44] font-medium focus:outline-none focus:border-[#0C96DF]"
                                  value={detailDraft.description_tr}
                                  onChange={(e) =>
                                    setDetailDraft((prev) => ({
                                      ...prev,
                                      description_tr: e.target.value,
                                    }))
                                  }
                                />
                              </label>
                            </div>
                            <div className="flex flex-wrap items-center gap-3 mt-4">
                              <button
                                type="button"
                                onClick={() => saveDetails(item)}
                                disabled={status?.state === "saving"}
                                className="min-h-[48px] px-5 py-2.5 bg-[#0C96DF] rounded-xl text-white text-sm font-extrabold flex items-center gap-1.5 hover:bg-[#06384E] disabled:opacity-60 cursor-pointer"
                              >
                                {status?.state === "saving" ? (
                                  <Loader size={15} className="animate-spin" />
                                ) : (
                                  <Save size={15} />
                                )}
                                Bilgileri Kaydet
                              </button>
                              <StatusLine status={status} dirty={false} onRetry={null} />
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
                {filteredItems.length === 0 && (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-[#53636E] font-medium">
                      Ürün bulunamadı.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "bulk" && (
        <div className="space-y-4">
          <div className="bg-[#F4F9FB] border border-[#D6EBF5] rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
            <h2
              className="text-lg font-black text-[#2E3B44]"
              style={{ fontFamily: "var(--font-cairo)" }}
            >
              Kategori Seçin
            </h2>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const count = localItems.filter(
                  (item) => categoryName(item) === cat
                ).length;
                const selected = effectiveBulkCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setBulkCategory(cat);
                      setBulkConfirm(false);
                    }}
                    className={`min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-extrabold border transition-colors cursor-pointer ${selected
                        ? "bg-[#06384E] text-white border-[#06384E]"
                        : "bg-white text-[#53636E] border-[#D6EBF5] hover:border-[#0C96DF]"
                      }`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>
            <p className="text-sm font-medium text-[#53636E]">
              Fiyatları ızgarada yazın, sonra tek tuşla hepsini gözden geçirip kaydedin.
            </p>
          </div>

          <div className="bg-[#F4F9FB] border border-[#D6EBF5] rounded-2xl overflow-hidden shadow-xs">
            <ul className="divide-y divide-[#D6EBF5]/60">
              {bulkItems.map((item) => {
                const status = rowStatus[item.id];
                const dirty = isDirty(item);
                return (
                  <li
                    key={item.id}
                    className={`px-4 py-3 flex items-center gap-3 ${dirty ? "bg-[#FDF0E7]/60" : ""}`}
                  >
                    <span className="flex-1 min-w-0">
                      <span className="block font-bold text-[#2E3B44] truncate">
                        {displayName(item)}
                      </span>
                      <span className="block text-xs font-bold text-[#53636E]">
                        {isMissingPrice(item)
                          ? "Şu an fiyatı yok"
                          : `Şu an ${item.price} ₺`}
                        {item.is_available === false ? " · Satış dışı" : ""}
                      </span>
                      <span className="block mt-1 min-h-[18px]">
                        <StatusLine
                          status={status}
                          dirty={dirty}
                          onRetry={() => savePriceFor(item)}
                        />
                      </span>
                    </span>
                    <span className="w-32 sm:w-40 shrink-0">
                      <input
                        type="text"
                        inputMode="decimal"
                        enterKeyHint="next"
                        placeholder="Fiyat girin"
                        aria-label={`${displayName(item)} fiyatı`}
                        className={`${priceInputClass} ${priceBorderClass(item)}`}
                        value={draftValue(item)}
                        onChange={(e) =>
                          setDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))
                        }
                      />
                    </span>
                  </li>
                );
              })}
              {bulkItems.length === 0 && (
                <li className="p-8 text-center text-[#53636E] font-medium">
                  Bu kategoride ürün yok.
                </li>
              )}
            </ul>
          </div>

          {bulkChanges.length > 0 && !bulkConfirm && (
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F4F9FB] border border-[#D6EBF5] rounded-2xl px-4 py-3 shadow-xs">
              <span className="text-sm font-extrabold text-[#2E3B44]">
                Bu kategoride {bulkChanges.length} değişiklik var
              </span>
              <button
                type="button"
                onClick={() => setBulkConfirm(true)}
                className="min-h-[48px] px-5 py-2.5 bg-[#0C96DF] hover:bg-[#06384E] text-white text-sm font-extrabold rounded-xl inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Checks size={16} /> Önizle ve Kaydet
              </button>
            </div>
          )}

          {bulkConfirm && (
            <div className="bg-[#F4F9FB] border-2 border-[#0C96DF] rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
              <h3
                className="text-base font-black text-[#2E3B44]"
                style={{ fontFamily: "var(--font-cairo)" }}
              >
                Değişiklik Özeti
              </h3>
              <ul className="divide-y divide-[#D6EBF5]/60">
                {bulkChanges.map(({ item, parsed }) => (
                  <li
                    key={item.id}
                    className="py-2.5 flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="font-bold text-[#2E3B44]">{displayName(item)}</span>
                    {parsed.kind === "value" ? (
                      <span className="font-extrabold text-[#2E3B44] shrink-0">
                        {isMissingPrice(item) ? "Fiyat yok" : `${item.price} ₺`}
                        {" → "}
                        <span className="text-[#0C96DF]">{parsed.value} ₺</span>
                      </span>
                    ) : (
                      <span className="font-extrabold text-[#D15015] shrink-0 inline-flex items-center gap-1">
                        <AlertTriangle size={14} /> Geçersiz fiyat, kaydedilmeyecek
                      </span>
                    )}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  type="button"
                  onClick={handleBulkConfirmSave}
                  disabled={bulkSaving}
                  className="flex-1 min-h-[52px] px-5 py-3 bg-[#0C96DF] hover:bg-[#06384E] disabled:opacity-60 text-white text-base font-extrabold rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  {bulkSaving ? (
                    <Loader size={18} className="animate-spin" />
                  ) : (
                    <Save size={18} />
                  )}
                  Onayla ve Kaydet (
                  {bulkChanges.filter((entry) => entry.parsed.kind === "value").length})
                </button>
                <button
                  type="button"
                  onClick={() => setBulkConfirm(false)}
                  disabled={bulkSaving}
                  className="min-h-[52px] px-5 py-3 border border-[#D6EBF5] rounded-xl text-[#53636E] text-base font-extrabold hover:bg-white disabled:opacity-60 cursor-pointer"
                >
                  Vazgeç
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

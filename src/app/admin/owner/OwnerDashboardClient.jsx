"use client";

import { useState, Fragment } from "react";
import {
  TbSearch as Search,
  TbDeviceFloppy as Save,
  TbCircleCheck as CheckCircle,
  TbAlertCircle as AlertCircle,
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

export default function OwnerDashboardClient({ items }) {
  const formatProductName = (slug) => {
    if (!slug) return "";
    if (menuTr?.items?.[slug]?.name) return menuTr.items[slug].name;
    if (menuItemNameMap.has(slug)) return menuItemNameMap.get(slug);
    return slug
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  // Prefer the name stored in the database (editable in this panel);
  // fall back to the site i18n files for rows that were never edited.
  const displayName = (item) => item.name_tr || formatProductName(item.id);

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [localItems, setLocalItems] = useState(items);
  const [editingId, setEditingId] = useState(null);
  const [newPrice, setNewPrice] = useState("");
  const [editNameTr, setEditNameTr] = useState("");
  const [editNameEn, setEditNameEn] = useState("");
  const [editDescTr, setEditDescTr] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });

  const stats = {
    total: localItems.length,
    missingPrice: localItems.filter((i) => i.price === null || i.price === undefined || i.price === 0).length,
    categories: new Set(localItems.map((i) => i.category_id).filter(Boolean)).size,
    available: localItems.filter((i) => i.is_available !== false).length,
  };

  const categories = Array.from(
    new Set(items.map((item) => item.categories?.name_tr || item.category_id).filter(Boolean))
  );

  const filteredItems = localItems.filter((item) => {
    const term = searchTerm.trim().toLowerCase();
    const productName = displayName(item).toLowerCase();
    const matchesSearch =
      !term || item.id.toLowerCase().includes(term) || productName.includes(term);
    const catName = item.categories?.name_tr || item.category_id;
    const matchesCat = categoryFilter === "all" || catName === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const handleEdit = (item) => {
    setEditingId(item.id);
    setNewPrice(item.price === null || item.price === undefined ? "" : item.price.toString());
    setEditNameTr(item.name_tr || formatProductName(item.id));
    setEditNameEn(item.name_en || "");
    setEditDescTr(item.description_tr || menuTr?.items?.[item.id]?.desc || "");
    setMessage({ type: "", text: "" });
  };

  const handleSave = async (id) => {
    setMessage({ type: "", text: "" });
    const current = localItems.find((item) => item.id === id);
    const priceText = newPrice.trim();
    const parsedPrice = priceText === "" ? null : parseFloat(priceText);

    if (priceText !== "" && (isNaN(parsedPrice) || parsedPrice <= 0)) {
      setMessage({ type: "error", text: "Lütfen geçerli bir fiyat girin." });
      return;
    }

    try {
      // Price goes through the price route (keeps the price history log)
      if (parsedPrice !== null && parsedPrice !== current?.price) {
        const res = await fetch("/api/admin/update-price", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ itemId: id, newPrice: parsedPrice }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Fiyat güncellenemedi.");
      }

      // Name and description go through the item route
      const detailRes = await fetch("/api/admin/update-item", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemId: id,
          name_tr: editNameTr.trim(),
          name_en: editNameEn.trim(),
          description_tr: editDescTr.trim(),
        }),
      });
      const detailData = await detailRes.json();
      if (!detailRes.ok) throw new Error(detailData.error || "Ürün bilgileri güncellenemedi.");

      setLocalItems(
        localItems.map((item) =>
          item.id === id
            ? {
                ...item,
                price: parsedPrice !== null ? parsedPrice : item.price,
                name_tr: editNameTr.trim(),
                name_en: editNameEn.trim(),
                description_tr: editDescTr.trim(),
              }
            : item
        )
      );
      setEditingId(null);
      setMessage({ type: "success", text: "Ürün başarıyla güncellendi!" });

      setTimeout(() => setMessage({ type: "", text: "" }), 3000);
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    }
  };

  const handleToggleAvailability = async (item) => {
    const nextValue = item.is_available === false ? true : false;
    setLocalItems(
      localItems.map((entry) =>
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
      setMessage({
        type: "success",
        text: nextValue ? "Ürün satışa açıldı." : "Ürün satış dışı bırakıldı.",
      });
      setTimeout(() => setMessage({ type: "", text: "" }), 3000);
    } catch (err) {
      setLocalItems(
        localItems.map((entry) =>
          entry.id === item.id ? { ...entry, is_available: !nextValue } : entry
        )
      );
      setMessage({ type: "error", text: err.message });
    }
  };

  return (
    <div className="space-y-6">
      {/* Dashboard summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#F4F9FB] border border-[#D6EBF5] rounded-2xl p-4 shadow-xs">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#53636E]">Toplam Ürün</p>
          <p className="text-3xl font-black text-[#2E3B44] mt-1">{stats.total}</p>
        </div>
        <div className="bg-[#F4F9FB] border border-[#D6EBF5] rounded-2xl p-4 shadow-xs">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#53636E]">Fiyatı Eksik</p>
          <p className="text-3xl font-black text-[#D15015] mt-1">{stats.missingPrice}</p>
        </div>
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

      {message.text && (
        <div
          className={`p-4 rounded-xl flex items-center gap-3 font-bold text-sm ${message.type === "success"
              ? "bg-[#0C96DF]/15 text-[#0C96DF] border border-[#0C96DF]"
              : "bg-[#0C96DF]/15 text-[#0C96DF] border border-[#0C96DF]"
            }`}
        >
          {message.type === "success" ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
          <span>{message.text}</span>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#53636E]"
            size={18}
          />
          <input
            type="text"
            placeholder="Balık, meze veya ürün ara..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#F4F9FB] border border-[#D6EBF5] rounded-xl text-[#2E3B44] focus:outline-none focus:border-[#0C96DF] text-sm font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select
          className="bg-[#F4F9FB] border border-[#D6EBF5] rounded-xl px-4 py-2.5 text-[#2E3B44] font-bold text-sm focus:outline-none focus:border-[#0C96DF]"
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

      {/* Table */}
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
              {filteredItems.map((item) => (
                <Fragment key={item.id}>
                <tr
                  className="block md:table-row hover:bg-white/60 transition-colors p-4 md:p-0 mb-2 md:mb-0"
                >
                  <td className="flex justify-between md:table-cell p-2 md:p-4">
                    <span className="md:hidden text-xs font-bold text-[#53636E] uppercase">
                      Ürün
                    </span>
                    <span className="font-bold text-[#2E3B44]">
                      {displayName(item)}
                    </span>
                  </td>

                  <td className="flex justify-between md:table-cell p-2 md:p-4">
                    <span className="md:hidden text-xs font-bold text-[#53636E] uppercase">
                      Kategori
                    </span>
                    <span className="text-[#53636E] text-sm font-medium">
                      {item.categories?.name_tr || item.category_id}
                    </span>
                  </td>

                  <td className="flex justify-between md:table-cell p-2 md:p-4 items-center">
                    <span className="md:hidden text-xs font-bold text-[#53636E] uppercase">
                      Fiyat
                    </span>
                    <div>
                      {editingId === item.id ? (
                        <input
                          type="number"
                          className="w-28 bg-white border-2 border-[#0C96DF] rounded-lg px-2.5 py-1 text-[#2E3B44] font-bold focus:outline-none"
                          value={newPrice}
                          onChange={(e) => setNewPrice(e.target.value)}
                          autoFocus
                        />
                      ) : item.price === null || item.price === undefined || item.price === 0 ? (
                        <span className="text-[#D15015] font-black text-sm">Fiyat girilmedi</span>
                      ) : (
                        <span className="text-[#D15015] font-black">{item.price} ₺</span>
                      )}
                    </div>
                  </td>

                  <td className="flex justify-between md:table-cell p-2 md:p-4 items-center">
                    <span className="md:hidden text-xs font-bold text-[#53636E] uppercase">
                      Durum
                    </span>
                    <button
                      onClick={() => handleToggleAvailability(item)}
                      className={`text-xs px-3 py-1.5 rounded-lg font-extrabold border transition-colors cursor-pointer ${item.is_available === false
                          ? "border-[#D6EBF5] text-[#53636E] hover:bg-white"
                          : "border-[#0C96DF] text-[#0C96DF] hover:bg-[#0C96DF] hover:text-white"
                        }`}
                    >
                      {item.is_available === false ? "Satış Dışı" : "Satışta"}
                    </button>
                  </td>

                  <td className="flex justify-end md:table-cell p-2 md:p-4 text-right">
                    {editingId === item.id ? (
                      <div className="flex justify-end gap-2 w-full md:w-auto">
                        <button
                          onClick={() => setEditingId(null)}
                          className="text-xs px-3 py-1.5 border border-[#D6EBF5] rounded-lg text-[#53636E] font-bold hover:bg-white cursor-pointer"
                        >
                          İptal
                        </button>
                        <button
                          onClick={() => handleSave(item.id)}
                          className="text-xs px-3 py-1.5 bg-[#0C96DF] rounded-lg text-white font-bold flex items-center justify-center gap-1 hover:bg-[#06384E] cursor-pointer"
                        >
                          <Save size={14} /> Kaydet
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleEdit(item)}
                        className="w-full md:w-auto text-xs px-4 py-1.5 border border-[#0C96DF] rounded-lg text-[#0C96DF] font-extrabold hover:bg-[#0C96DF] hover:text-white transition-colors cursor-pointer"
                      >
                        Düzenle
                      </button>
                    )}
                  </td>
                </tr>
                {editingId === item.id && (
                  <tr className="block md:table-row bg-white/70">
                    <td colSpan="5" className="block md:table-cell p-4">
                      <div className="grid gap-3 sm:grid-cols-2">
                        <label className="block">
                          <span className="block text-xs font-extrabold text-[#2E3B44] mb-1.5 uppercase tracking-wider">
                            Ad (Türkçe)
                          </span>
                          <input
                            type="text"
                            className="w-full bg-white border border-[#D6EBF5] rounded-xl px-3 py-2 text-sm text-[#2E3B44] font-medium focus:outline-none focus:border-[#0C96DF]"
                            value={editNameTr}
                            onChange={(e) => setEditNameTr(e.target.value)}
                          />
                        </label>
                        <label className="block">
                          <span className="block text-xs font-extrabold text-[#2E3B44] mb-1.5 uppercase tracking-wider">
                            Ad (İngilizce)
                          </span>
                          <input
                            type="text"
                            className="w-full bg-white border border-[#D6EBF5] rounded-xl px-3 py-2 text-sm text-[#2E3B44] font-medium focus:outline-none focus:border-[#0C96DF]"
                            value={editNameEn}
                            onChange={(e) => setEditNameEn(e.target.value)}
                          />
                        </label>
                        <label className="block sm:col-span-2">
                          <span className="block text-xs font-extrabold text-[#2E3B44] mb-1.5 uppercase tracking-wider">
                            Açıklama (Türkçe)
                          </span>
                          <textarea
                            rows={2}
                            className="w-full bg-white border border-[#D6EBF5] rounded-xl px-3 py-2 text-sm text-[#2E3B44] font-medium focus:outline-none focus:border-[#0C96DF]"
                            value={editDescTr}
                            onChange={(e) => setEditDescTr(e.target.value)}
                          />
                        </label>
                      </div>
                    </td>
                  </tr>
                )}
                </Fragment>
              ))}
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
    </div>
  );
}

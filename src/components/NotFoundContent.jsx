"use client";

import React from "react";
import Link from "next/link";
import {
  TbToolsKitchen2 as Utensils,
  TbHome as Home,
  TbPhone as Phone,
  TbMapPin as MapPin,
  TbCompass as Compass,
} from "react-icons/tb";
import { useAppContext } from "@/context/AppContext";

const COPY = {
  tr: { title: "Sayfa Bulunamadı", body: "Ulaş Balıkçılık dijital menüsüne hemen geri dönebilirsiniz.", menu: "Menüyü İncele", home: "Ana Sayfa" },
  en: { title: "Page Not Found", body: "You can return directly to the Ulaş Balıkçılık digital menu.", menu: "View Menu", home: "Home" },
  ar: { title: "الصفحة غير موجودة", body: "يمكنك العودة مباشرة إلى قائمة طعام مطعم أولاش باليك.", menu: "قائمة الطعام", home: "الرئيسية" },
  ru: { title: "Страница не найдена", body: "Вы можете сразу вернуться к цифровому меню Ulaş Balıkçılık.", menu: "Смотреть меню", home: "Главная" },
  fa: { title: "صفحه پیدا نشد", body: "می‌توانید مستقیم به منوی دیجیتال اولاش بالیک برگردید.", menu: "مشاهده منو", home: "خانه" },
  fr: { title: "Page introuvable", body: "Vous pouvez revenir directement au menu numérique d'Ulaş Balıkçılık.", menu: "Voir le menu", home: "Accueil" },
  de: { title: "Seite nicht gefunden", body: "Sie können direkt zur digitalen Speisekarte von Ulaş Balıkçılık zurückkehren.", menu: "Speisekarte ansehen", home: "Startseite" },
  it: { title: "Pagina non trovata", body: "Puoi tornare direttamente al menu digitale di Ulaş Balıkçılık.", menu: "Vedi il menu", home: "Home" },
  es: { title: "Página no encontrada", body: "Puedes volver directamente al menú digital de Ulaş Balıkçılık.", menu: "Ver menú", home: "Inicio" },
  zh: { title: "页面未找到", body: "您可以直接返回 Ulaş Balıkçılık 的电子菜单。", menu: "查看菜单", home: "首页" },
};

export default function NotFoundContent({ initialLang }) {
  const { lang: contextLang } = useAppContext();
  const lang = initialLang || contextLang;
  const isRTL = lang === "ar" || lang === "fa";
  const c = COPY[lang] || COPY.en;
  const prefix = lang === "tr" ? "" : `/${lang}`;

  return (
    <div
      className="min-h-[75vh] flex items-center justify-center px-4 py-16 text-center bg-[#E7F3F9]"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="max-w-lg mx-auto space-y-6 bg-[#F4F9FB] p-8 sm:p-10 rounded-2xl border border-[#D6EBF5] shadow-sm relative overflow-hidden">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E7F3F9] border border-[#D6EBF5] text-[#0C96DF] text-xs font-extrabold tracking-widest uppercase">
          <Compass size={14} />
          <span>404</span>
        </div>

        <div className="space-y-2 pt-1">
          <h1
            className="text-3xl sm:text-4xl font-black text-[#2E3B44]"
            style={{ fontFamily: "var(--font-cairo)" }}
          >
            {c.title}
          </h1>
          <p className="text-xs sm:text-sm text-[#53636E] leading-relaxed font-medium pt-1 max-w-md mx-auto">
            {c.body}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <Link
            href={`${prefix}/menu`}
            className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0C96DF] hover:bg-[#06384E] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-xs"
          >
            <Utensils size={16} />
            <span>{c.menu}</span>
          </Link>

          <Link
            href={prefix || "/"}
            className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-[#E7F3F9] border border-[#D6EBF5] text-[#2E3B44] font-bold text-xs uppercase tracking-wider transition-colors"
          >
            <Home size={16} />
            <span>{c.home}</span>
          </Link>
        </div>

        <div className="pt-4 border-t border-[#D6EBF5]/60 flex items-center justify-center gap-6 text-xs text-[#53636E] font-bold flex-wrap">
          <a
            href="tel:+902128135757"
            className="flex items-center gap-1.5 hover:text-[#0C96DF] transition-colors"
          >
            <Phone size={14} className="text-[#0C96DF]" />
            <span dir="ltr">Maslak: +90 212 813 57 57</span>
          </a>
          <span className="opacity-30">&bull;</span>
          <Link
            href={`${prefix}/contact`}
            className="flex items-center gap-1.5 hover:text-[#0C96DF] transition-colors"
          >
            <MapPin size={14} className="text-[#0C96DF]" />
            <span>Cihangir &amp; Maslak 1453</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

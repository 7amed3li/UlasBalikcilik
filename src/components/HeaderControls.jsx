"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";
import CurrencySwitcher from "./CurrencySwitcher";
import {
  TbMenu2 as List,
  TbHome as House,
  TbBook2 as BookOpen,
  TbInfoCircle as Info,
  TbPhone as Phone,
  TbMapPin as MapPin,
  TbCalendarCheck as CalendarCheck,
} from "react-icons/tb";

// Interactive header island: currency, language and the hamburger menu.
// The header shell itself renders on the server.
export default function HeaderControls({ lang, labels }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const prefix = lang === "tr" ? "" : `/${lang}`;

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const links = [
    { href: prefix || "/", label: labels.home, Icon: House },
    { href: `${prefix}/menu`, label: labels.menu, Icon: BookOpen },
    { href: `${prefix}/about`, label: labels.about, Icon: Info },
    { href: `${prefix}/branches`, label: labels.branches, Icon: MapPin },
    { href: `${prefix}/contact`, label: labels.contact, Icon: Phone },
    { href: `${prefix}/reservation`, label: labels.reservation, Icon: CalendarCheck },
  ];

  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      <CurrencySwitcher />
      <LanguageSwitcher />
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          className={`w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-xl border transition-colors cursor-pointer ${
            isMenuOpen
              ? "bg-white border-white text-[#0773AC]"
              : "bg-white/15 border-white/35 text-white hover:bg-white/25"
          }`}
          aria-label={labels.navigationMenu}
        >
          <List size={20} weight="bold" />
        </button>
        {isMenuOpen && (
          <div className="absolute end-0 mt-2 w-60 rounded-2xl bg-[#F4F9FB] border border-[#D6EBF5] shadow-2xl overflow-hidden z-50 animate-fadeIn text-[#2E3B44]">
            <div className="px-4 py-2.5 bg-[#0773AC] text-white flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-wider uppercase">Ulaş Balıkçılık</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/20 text-white font-semibold">
                Cihangir &amp; Maslak
              </span>
            </div>
            <div className="py-1.5 flex flex-col">
              {links.map(({ href, label, Icon }) => (
                <Link
                  prefetch={false}
                  key={href}
                  href={href}
                  onClick={() => setIsMenuOpen(false)}
                  className="px-4 py-2.5 flex items-center gap-3 text-xs font-bold text-[#2E3B44] hover:bg-[#E7F3F9] transition-colors"
                >
                  <Icon size={18} weight="duotone" className="text-[#0773AC]" />
                  <span style={{ fontFamily: "var(--font-cairo)" }}>{label}</span>
                </Link>
              ))}
              <div className="h-px bg-[#D6EBF5] my-1" />
              <div className="px-4 py-2 text-[11px] text-[#53636E] flex items-start gap-2">
                <MapPin size={15} weight="fill" className="text-[#0773AC] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#2E3B44]">Cihangir &amp; Maslak 1453</div>
                  <div className="text-[10px]">Beyoğlu &amp; Sarıyer / İstanbul</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

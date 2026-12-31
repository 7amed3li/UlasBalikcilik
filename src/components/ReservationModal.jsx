"use client";

import React, { useEffect } from "react";
import { useAppContext } from "@/context/AppContext";
import { TbX as X } from "react-icons/tb";
import ReservationForm from "./ReservationForm";
import { reservationPageCopy } from "../data/reservationPageCopy";

// Modal shell around the shared ReservationForm. The same form powers
// the shareable /reservation page; the modal stays for the footer and
// branch buttons that already open it.
export default function ReservationModal({ isOpen, onClose, initialBranch = "cihangir" }) {
  const { lang, isRtl, t: appT } = useAppContext();

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label={reservationPageCopy(lang).heading}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl bg-[#F4F9FB] border border-[#90C6DF]/30 shadow-xl p-6 sm:p-8 text-[#2E3B44] overflow-hidden max-h-[90vh] overflow-y-auto"
        dir={isRtl ? "rtl" : "ltr"}
      >
        <button
          onClick={onClose}
          className="absolute top-4 end-4 w-9 h-9 rounded-md bg-[#E7F3F9] border border-[#90C6DF]/20 flex items-center justify-center text-[#2E3B44] hover:text-[#0C96DF] transition-colors"
          aria-label={appT?.close || "Kapat"}
        >
          <X size={18} />
        </button>

        <div className="text-center mb-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-md bg-[#0C96DF]/15 border border-[#90C6DF]/30 text-[#0C96DF] text-xs font-bold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0C96DF]"></span>
            <span>{appT?.vipBooking || "VIP & Table Booking"}</span>
          </div>
        </div>

        <ReservationForm
          key={`${lang}-${initialBranch}`}
          lang={lang}
          initialBranch={initialBranch}
          variant="modal"
        />
      </div>
    </div>
  );
}

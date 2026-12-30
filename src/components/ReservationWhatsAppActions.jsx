"use client";

import { reservationCopy, RESERVATION_LANG_LABELS_TR } from "@/data/reservationCopy";
import { buildWhatsAppDirectReservationUrl } from "@/lib/whatsappOrder";
import { trackEvent } from "@/lib/trackingUtils";

const BRANCHES = [
  ["cihangir", "Cihangir"],
  ["maslak", "Maslak 1453"],
];

// Direct branch reservation actions for menu and contact. The message
// carries date, time and party-size placeholders; booking itself has
// no conditions and no form is required.
export default function ReservationWhatsAppActions({ lang = "tr", className = "" }) {
  const copy = reservationCopy(lang);
  return (
    <section className={`rounded-2xl border border-[#25D366]/50 bg-white px-4 py-4 ${className}`}>
      <p className="text-sm font-extrabold leading-relaxed text-[#14532D]">{copy.line}</p>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        {BRANCHES.map(([branchId, branchName]) => (
          <a
            key={branchId}
            href={buildWhatsAppDirectReservationUrl(branchId, RESERVATION_LANG_LABELS_TR[lang])}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("reservation_whatsapp_click", { language: lang, branch: branchId })}
            aria-label={`${copy.whatsappReserve} · ${branchName}`}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-extrabold text-[#06384E] transition-colors hover:bg-[#1DA851] hover:text-white"
          >
            <span>{copy.whatsappReserve}</span>
            <span aria-hidden="true">·</span>
            <span>{branchName}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

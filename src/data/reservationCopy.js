// Reservation copy, single source for every surface that offers a
// table booking (home hero, reservation modal, branches page).
//
// Owner ruling, confirmed by Hamed on 2026-12-23: booking has no
// conditions. The guest messages the branch on WhatsApp and books
// right away; the form stays as a convenience, never a requirement.
// Every language says exactly that, in its own voice.

export const RESERVATION_COPY = {
  tr: {
    line: "Rezervasyon için hiçbir şart yok: WhatsApp'tan yazın, masanızı hemen ayıralım.",
    whatsappReserve: "WhatsApp'tan hemen ayırt",
    heroDivider: "WhatsApp ile rezervasyon · şart yok",
    formOptional: "Formu doldurmak şart değil; dilerseniz doğrudan WhatsApp'tan yazın.",
  },
  en: {
    line: "No conditions to book: just message us on WhatsApp and we will reserve your table right away.",
    whatsappReserve: "Reserve on WhatsApp now",
    heroDivider: "WhatsApp reservation · no conditions",
    formOptional: "The form is optional. Message us directly on WhatsApp if you prefer.",
  },
  ar: {
    line: "الحجز بلا أي شروط: ابعتلنا واتساب واحجز طاولتك على طول.",
    whatsappReserve: "احجز واتساب على طول",
    heroDivider: "حجز واتساب · بلا شروط",
    formOptional: "النموذج اختياري، تقدر تبعت واتساب على طول من غير ما تملاه.",
  },
  ru: {
    line: "Бронирование без условий: просто напишите нам в WhatsApp, и мы сразу забронируем ваш столик.",
    whatsappReserve: "Забронировать в WhatsApp",
    heroDivider: "Бронирование в WhatsApp · без условий",
    formOptional: "Форма необязательна: можно сразу написать в WhatsApp.",
  },
  fa: {
    line: "رزرو بدون هیچ شرطی: فقط در واتس‌اپ پیام بدهید تا میزتان را همان لحظه رزرو کنیم.",
    whatsappReserve: "رزرو فوری در واتس‌اپ",
    heroDivider: "رزرو در واتس‌اپ · بدون شرط",
    formOptional: "فرم اختیاری است؛ می‌توانید مستقیم در واتس‌اپ پیام بدهید.",
  },
  fr: {
    line: "Réserver sans conditions : écrivez-nous sur WhatsApp et nous gardons votre table tout de suite.",
    whatsappReserve: "Réserver sur WhatsApp",
    heroDivider: "Réservation WhatsApp · sans conditions",
    formOptional: "Le formulaire est facultatif : écrivez-nous directement sur WhatsApp.",
  },
  de: {
    line: "Reservieren ohne Bedingungen: Schreiben Sie uns einfach auf WhatsApp, wir halten Ihren Tisch sofort.",
    whatsappReserve: "Jetzt per WhatsApp reservieren",
    heroDivider: "WhatsApp-Reservierung · ohne Bedingungen",
    formOptional: "Das Formular ist freiwillig: Schreiben Sie uns direkt auf WhatsApp.",
  },
  it: {
    line: "Prenotazione senza condizioni: scrivici su WhatsApp e ti teniamo il tavolo subito.",
    whatsappReserve: "Prenota subito su WhatsApp",
    heroDivider: "Prenotazione WhatsApp · senza condizioni",
    formOptional: "Il modulo è facoltativo: scrivici direttamente su WhatsApp.",
  },
  es: {
    line: "Reserva sin condiciones: escríbenos por WhatsApp y te guardamos la mesa al momento.",
    whatsappReserve: "Reservar por WhatsApp",
    heroDivider: "Reserva por WhatsApp · sin condiciones",
    formOptional: "El formulario es opcional: escríbenos directamente por WhatsApp.",
  },
  zh: {
    line: "预订没有任何条件：直接在 WhatsApp 上给我们发消息，我们马上为您留位。",
    whatsappReserve: "立即用 WhatsApp 预订",
    heroDivider: "WhatsApp 预订 · 无任何条件",
    formOptional: "表格可填可不填：也可以直接在 WhatsApp 上联系我们。",
  },
};

// Turkish name of each UI language, appended to the WhatsApp message
// as its last line ("Dil: …"), same convention as the order message.
export const RESERVATION_LANG_LABELS_TR = {
  tr: "Türkçe",
  en: "İngilizce",
  ar: "Arapça",
  ru: "Rusça",
  fa: "Farsça",
  fr: "Fransızca",
  de: "Almanca",
  it: "İtalyanca",
  es: "İspanyolca",
  zh: "Çince",
};

export function reservationCopy(lang) {
  return RESERVATION_COPY[lang] || RESERVATION_COPY.en;
}

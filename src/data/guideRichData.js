// Rich-content data for guide pages: real dishes from the live menu
// (prices resolved at render from the database price map, falling back
// to the menu catalogue), and the Turkish seasonal fish calendar.
// Seasonal facts sourced from Turkish Airlines Blog fish season calendar
// and obilet fish season guide, checked 2026-12-11.

export const GUIDE_DISHES = {
  "best-fish-restaurant-istanbul": ["levrek_izgara", "cipura_izgara", "hamsi_tava", "balik_corbasi", "midye_dolma", "sicak_helva"],
  "cihangir-fish-restaurant": ["hamsi_tava", "levrek_izgara", "balik_corbasi", "ekmek_arasi_hamsi", "midye_dolma", "sicak_helva"],
  "maslak-fish-restaurant": ["cipura_izgara", "levrek_izgara", "serpme_kahvalti_ulas", "balik_corbasi", "midye_dolma", "sicak_helva"],
  "alcohol-free-family-fish-restaurant": ["levrek_izgara", "hamsi_tava", "balik_corbasi", "tereyagli_pilav", "mevsim_salata", "sicak_helva"],
  "seasonal-fish-istanbul": ["hamsi_tava", "istavrit_tava", "sardalya_tava", "levrek_izgara", "cipura_izgara", "balik_corbasi"],
  "fish-menu-and-prices": ["levrek_izgara", "cipura_izgara", "hamsi_tava", "balik_corbasi", "ekmek_arasi_hamsi", "sicak_helva"],
  "fish-restaurant-reservation": ["levrek_deniz_izgara", "cipura_izgara", "hamsi_tava", "balik_corbasi", "midye_dolma", "sicak_helva"],
};

// Month index 0 = January. Fish names stay in Turkish, the names used
// on menus and at fish counters across Türkiye.
export const SEASONAL_CALENDAR = [
  ["Hamsi", "Uskumru", "Lüfer", "Palamut", "İstavrit", "Tekir"],
  ["Kalkan", "Hamsi", "Tekir", "Mezgit", "İzmarit"],
  ["Kalkan", "Levrek", "Mezgit", "Kefal", "İstavrit"],
  ["Kalkan", "Mercan", "Barbun", "Tekir", "Levrek"],
  ["Levrek", "Mezgit", "Barbun", "Tekir", "Mercan", "Dil Balığı"],
  ["Sardalya", "Akya", "Mercan", "Kalamar"],
  ["Sardalya", "Kolyoz", "Trança", "Akya", "İstavrit"],
  ["Sardalya", "Çingene Palamudu", "Kılıç"],
  ["Palamut", "Sardalya", "Kılıç", "Çipura", "Barbun", "Lüfer"],
  ["Palamut", "Lüfer", "Uskumru", "Barbun", "Tekir", "Levrek", "Çipura"],
  ["Lüfer", "Uskumru", "Torik", "Palamut", "Hamsi", "Kefal"],
  ["Hamsi", "Torik", "Uskumru", "Lüfer", "Palamut", "Tekir"],
];

export const GUIDE_RICH_UI = {
  tr: { dishes: "Menüden Öne Çıkanlar ve Güncel Fiyatlar", calendar: "Ay Ay Balık Takvimi", month: "Ay", fish: "Öne Çıkan Balıklar", priceNote: "Fiyatlar canlı menüden alınır, sipariş öncesi menü sayfasından doğrulayın.", fullMenu: "Tüm menüyü gör" },
  en: { dishes: "Menu Highlights with Current Prices", calendar: "Fish Calendar, Month by Month", month: "Month", fish: "Fish in Season", priceNote: "Prices come from the live menu, check the menu page before ordering.", fullMenu: "See the full menu" },
  ar: { dishes: "أبرز أطباق القائمة بأسعارها الحالية", calendar: "تقويم السمك شهراً بشهر", month: "الشهر", fish: "أسماك الموسم", priceNote: "الأسعار من القائمة المباشرة، راجع صفحة القائمة قبل الطلب.", fullMenu: "شاهد القائمة كاملة" },
  ru: { dishes: "Главное из меню с актуальными ценами", calendar: "Рыбный календарь по месяцам", month: "Месяц", fish: "Рыба сезона", priceNote: "Цены берутся из живого меню, проверьте страницу меню перед заказом.", fullMenu: "Смотреть всё меню" },
  fa: { dishes: "منتخب منو با قیمت‌های روز", calendar: "تقویم ماهی ماه به ماه", month: "ماه", fish: "ماهی‌های فصل", priceNote: "قیمت‌ها از منوی زنده گرفته می‌شود، پیش از سفارش صفحه منو را ببینید.", fullMenu: "مشاهده منوی کامل" },
  fr: { dishes: "Les incontournables du menu, prix actuels", calendar: "Calendrier du poisson, mois par mois", month: "Mois", fish: "Poissons de saison", priceNote: "Prix issus du menu en direct, vérifiez la page menu avant de commander.", fullMenu: "Voir tout le menu" },
  de: { dishes: "Highlights der Karte mit aktuellen Preisen", calendar: "Fischkalender Monat für Monat", month: "Monat", fish: "Fisch der Saison", priceNote: "Preise stammen aus der Live-Karte, vor der Bestellung dort prüfen.", fullMenu: "Gesamte Karte ansehen" },
  it: { dishes: "I piatti forti del menu con prezzi attuali", calendar: "Calendario del pesce, mese per mese", month: "Mese", fish: "Pesci di stagione", priceNote: "Prezzi dal menu dal vivo, controlla la pagina menu prima di ordinare.", fullMenu: "Vedi tutto il menu" },
  es: { dishes: "Lo mejor del menú con precios actuales", calendar: "Calendario del pescado, mes a mes", month: "Mes", fish: "Pescados de temporada", priceNote: "Precios del menú en vivo, revisa la página del menú antes de pedir.", fullMenu: "Ver el menú completo" },
  zh: { dishes: "菜单精选与当前价格", calendar: "逐月鱼类日历", month: "月份", fish: "当季鱼类", priceNote: "价格来自实时菜单，下单前请查看菜单页确认。", fullMenu: "查看完整菜单" },
};

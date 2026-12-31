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
  "taksim-beyoglu-fish-restaurant": ["hamsi_tava", "levrek_izgara", "cipura_izgara", "kalamar_tava", "balik_corbasi", "sicak_helva"],
  "whatsapp-fish-order-discount": ["levrek_izgara", "cipura_izgara", "kalamar_tava", "karides_sis", "midye_dolma", "sicak_helva"],
  "how-to-choose-fish-istanbul": ["hamsi_tava", "levrek_izgara", "cipura_izgara", "istavrit_tava", "sardalya_tava", "balik_corbasi"],
  "family-group-fish-dinner-istanbul": ["levrek_izgara", "hamsi_tava", "kalamar_tava", "midye_dolma", "tereyagli_pilav", "sicak_helva"],
  "maslak-lunch-fish-restaurant": ["balik_corbasi", "cipura_izgara", "ekmek_arasi_hamsi", "menu_2", "mevsim_salata", "mercimek_corbasi"],
  "cihangir-fish-dinner": ["levrek_deniz_izgara", "ahtapot_salatasi", "karides_sis", "fener_kavurma", "roka_salata", "kabak_tatlisi"],
  "first-visit-fish-restaurant-istanbul": ["balik_corbasi", "midye_dolma", "hamsi_tava", "levrek_izgara", "kalamar_tava", "sicak_helva"],
  "fish-dinner-cost-istanbul": ["menu_2", "menu_4", "ekmek_arasi_hamsi", "levrek_izgara", "cipura_izgara", "sicak_helva"],
  "turkish-breakfast-maslak-1453": ["serpme_kahvalti_ulas", "kahvalti_tabagi", "menemen", "mihlama", "gozleme", "pisi"],
};

// Common culinary fish names per language, keyed by the Turkish name
// used on menus and at fish counters across Türkiye. Rendered as the
// local name with the Turkish name in parentheses for ordering.
export const FISH_NAMES = {
  "Hamsi": { en: "Anchovy", ar: "أنشوجة", ru: "Анчоус", fa: "آنچوی", fr: "Anchois", de: "Sardelle", it: "Acciuga", es: "Anchoa", zh: "凤尾鱼" },
  "Uskumru": { en: "Atlantic mackerel", ar: "ماكريل أطلسي", ru: "Атлантическая скумбрия", fa: "ماکرل اطلسی", fr: "Maquereau commun", de: "Makrele", it: "Sgombro", es: "Caballa", zh: "大西洋鲭鱼" },
  "Lüfer": { en: "Bluefish", ar: "لوفر", ru: "Луфарь", fa: "ماهی آبی", fr: "Tassergal", de: "Blaubarsch", it: "Pesce serra", es: "Anjova", zh: "蓝鱼" },
  "Palamut": { en: "Atlantic bonito", ar: "بونيتو أطلسي", ru: "Атлантическая пеламида", fa: "بونیتوی اطلسی", fr: "Bonite à dos rayé", de: "Atlantischer Bonito", it: "Palamita", es: "Bonito del Atlántico", zh: "大西洋鲣鱼" },
  "İstavrit": { en: "Horse mackerel", ar: "شخورة", ru: "Ставрида", fa: "ماکرل اسبی", fr: "Chinchard", de: "Stöcker", it: "Sugarello", es: "Jurel", zh: "竹荚鱼" },
  "Tekir": { en: "Striped red mullet", ar: "سلطان إبراهيم مخطط", ru: "Полосатая барабулька", fa: "سلطان‌ابراهیم راه‌راه", fr: "Rouget-barbet rayé", de: "Gestreifte Meerbarbe", it: "Triglia di scoglio", es: "Salmonete de roca", zh: "条纹红鲻鱼" },
  "Kalkan": { en: "Turbot", ar: "سمك الترس", ru: "Тюрбо", fa: "ماهی توربوت", fr: "Turbot", de: "Steinbutt", it: "Rombo chiodato", es: "Rodaballo", zh: "大菱鲆" },
  "Mezgit": { en: "Whiting", ar: "ميرلان", ru: "Мерланг", fa: "ماهی مرلانگ", fr: "Merlan", de: "Wittling", it: "Merlano", es: "Merlán", zh: "牙鳕" },
  "İzmarit": { en: "Picarel", ar: "صير", ru: "Смарида", fa: "پیکارل", fr: "Mendole", de: "Picarel", it: "Menola", es: "Chucla", zh: "小鲷鱼" },
  "Levrek": { en: "Sea bass", ar: "قاروص", ru: "Морской окунь", fa: "سی‌باس", fr: "Bar", de: "Wolfsbarsch", it: "Branzino", es: "Lubina", zh: "海鲈鱼" },
  "Kefal": { en: "Mullet", ar: "بوري", ru: "Кефаль", fa: "کفال", fr: "Mulet", de: "Meeräsche", it: "Cefalo", es: "Mújol", zh: "鲻鱼" },
  "Mercan": { en: "Common pandora", ar: "مرجان", ru: "Пандора", fa: "پاندورا", fr: "Pageot commun", de: "Gemeine Pandora", it: "Pagello fragolino", es: "Breca", zh: "红鲷鱼" },
  "Barbun": { en: "Red mullet", ar: "بربوني", ru: "Барабулька", fa: "سلطان‌ابراهیم", fr: "Rouget-barbet", de: "Rote Meerbarbe", it: "Triglia di fango", es: "Salmonete de fango", zh: "红鲻鱼" },
  "Dil Balığı": { en: "Sole", ar: "سمك موسى", ru: "Морской язык", fa: "ماهی زبان", fr: "Sole", de: "Seezunge", it: "Sogliola", es: "Lenguado", zh: "鳎鱼" },
  "Sardalya": { en: "Sardine", ar: "سردين", ru: "Сардина", fa: "ساردین", fr: "Sardine", de: "Sardine", it: "Sardina", es: "Sardina", zh: "沙丁鱼" },
  "Akya": { en: "Leerfish", ar: "ليش", ru: "Лихия", fa: "لیرفیش", fr: "Liche", de: "Leerfisch", it: "Leccia", es: "Palometón", zh: "利尔鱼" },
  "Kalamar": { en: "Squid", ar: "حبار", ru: "Кальмар", fa: "ماهی مرکب", fr: "Calamar", de: "Kalmar", it: "Calamaro", es: "Calamar", zh: "鱿鱼" },
  "Kolyoz": { en: "Chub mackerel", ar: "إسقمري", ru: "Японская скумбрия", fa: "ماکرل چاب", fr: "Maquereau espagnol", de: "Mittelmeermakrele", it: "Lanzardo", es: "Estornino", zh: "花鲭" },
  "Trança": { en: "Dentex", ar: "دنتي", ru: "Зубан", fa: "دنتکس", fr: "Denté commun", de: "Zahnbrasse", it: "Dentice", es: "Dentón", zh: "牙鲷" },
  "Çingene Palamudu": { en: "Bullet tuna", ar: "تونة رصاصية", ru: "Малый тунец", fa: "تن گلوله‌ای", fr: "Auxide", de: "Thunmakrele", it: "Tombarello", es: "Melva", zh: "子弹金枪鱼" },
  "Kılıç": { en: "Swordfish", ar: "أبو سيف", ru: "Рыба-меч", fa: "نیزه‌ماهی", fr: "Espadon", de: "Schwertfisch", it: "Pesce spada", es: "Pez espada", zh: "剑鱼" },
  "Çipura": { en: "Gilthead sea bream", ar: "دنيس", ru: "Дорадо", fa: "دورادو", fr: "Daurade royale", de: "Goldbrasse", it: "Orata", es: "Dorada", zh: "金头鲷" },
  "Torik": { en: "Large bonito", ar: "بونيتو كبير", ru: "Крупная пеламида", fa: "بونیتوی بزرگ", fr: "Grosse bonite", de: "Großer Bonito", it: "Palamita grande", es: "Bonito grande", zh: "大鲣鱼" },
};

// Month index 0 = January.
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

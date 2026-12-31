// Menu and contact meta descriptions in all 10 locales, single source for
// the Turkish root layouts and the localized pages so they cannot drift.
// Kept at snippet length: the previous menu/contact descriptions ran
// 192 to 248 characters in most locales and were cut off in results,
// losing the branch names and phone numbers at the end.
export const MENU_DESCRIPTIONS = {
  tr: "136 kalem balık menüsü ve fiyatları: hamsi tava, levrek ızgara, kalamar, midye dolma, balık çorbası. Cihangir ve Maslak 1453, WhatsApp siparişi açık.",
  en: "136-item fish menu and prices: fried anchovies, grilled sea bass, calamari, stuffed mussels, fish soup. Cihangir and Maslak 1453, order on WhatsApp.",
  ar: "منيو سمك وأسعار 136 صنفاً: همسي مقلي، قاروص ودنيس مشويان، كالاماري، محار محشي، شوربة سمك وحلاوة ساخنة في جيهانغير ومسلك 1453. اطلب الآن على واتساب.",
  fa: "منوی ماهی و قیمت‌های ۱۳۶ قلم: همسی تابه‌ای، سی‌باس و چوپورای کبابی، کالاماری، صدف شکم‌پر، سوپ ماهی و حلوای داغ در جیهانگیر و مسلک ۱۴۵۳. در واتس‌اپ سفارش دهید.",
  ru: "Меню и цены, 136 позиций: жареная хамса, сибас на гриле, кальмары, фаршированные мидии, рыбный суп. Джихангир и Маслак 1453, заказ в WhatsApp.",
  fr: "Menu et prix, 136 plats : anchois poêlés, bar grillé, calamars, moules farcies, soupe de poisson à Cihangir et Maslak 1453. Commande WhatsApp.",
  de: "Fischkarte und Preise, 136 Positionen: Sardellen, Wolfsbarsch vom Grill, Calamari, gefüllte Muscheln, Fischsuppe. Cihangir und Maslak 1453, WhatsApp.",
  it: "Menu e prezzi, 136 voci: alici fritte, branzino alla griglia, calamari, cozze ripiene, zuppa di pesce a Cihangir e Maslak 1453. Ordini WhatsApp.",
  es: "Menú y precios, 136 platos: boquerones en sartén, lubina a la parrilla, calamares, mejillones rellenos, sopa de pescado. Cihangir y Maslak 1453.",
  zh: "136 道菜海鲜菜单与价格：香煎凤尾鱼、炭烤海鲈鱼和海鲷、炸鱿鱼、酿贻贝、鱼汤与热哈尔瓦。Cihangir 与 Maslak 1453 两家分店，可通过 WhatsApp 下单。",
};

export const CONTACT_DESCRIPTIONS = {
  tr: "Rezervasyon ve WhatsApp siparişi: Cihangir +90 212 434 25 02, Maslak 1453 +90 212 813 57 57. İki şube de her gün 00.00'a kadar açık, adresler sayfada.",
  en: "Book a table or order on WhatsApp: Cihangir +90 212 434 25 02, Maslak 1453 +90 212 813 57 57. Both branches open daily until midnight, addresses inside.",
  ar: "احجز طاولة أو اطلب على واتساب: جيهانغير ‎+90 212 434 25 02، مسلك 1453 ‎+90 212 813 57 57. الفرعان مفتوحان كل يوم حتى منتصف الليل، العنوان داخل الصفحة.",
  fa: "رزرو میز و سفارش واتس‌اپی: جیهانگیر ‎+90 212 434 25 02، مسلک ۱۴۵۳ ‎+90 212 813 57 57. هر دو شعبه هر روز تا نیمه‌شب بازند، نشانی و مسیر داخل صفحه است.",
  ru: "Бронь и заказ в WhatsApp: Джихангир +90 212 434 25 02, Маслак 1453 +90 212 813 57 57. Оба филиала открыты ежедневно до полуночи, адреса на странице.",
  fr: "Réservation et commande WhatsApp : Cihangir +90 212 434 25 02, Maslak 1453 +90 212 813 57 57. Ouvert chaque jour jusqu'à minuit, adresses sur la page.",
  de: "Reservierung und WhatsApp-Bestellung: Cihangir +90 212 434 25 02, Maslak 1453 +90 212 813 57 57. Täglich bis Mitternacht geöffnet, Adressen auf der Seite.",
  it: "Prenota o ordina su WhatsApp: Cihangir +90 212 434 25 02, Maslak 1453 +90 212 813 57 57. Aperti ogni giorno fino a mezzanotte, indirizzi in pagina.",
  es: "Reserva o pide por WhatsApp: Cihangir +90 212 434 25 02, Maslak 1453 +90 212 813 57 57. Abiertos cada día hasta medianoche, direcciones en la página.",
  zh: "订桌或 WhatsApp 订餐：Cihangir +90 212 434 25 02，Maslak 1453 +90 212 813 57 57。两家分店每天营业至午夜，地址与路线见本页。",
};

// About and branches meta, same single-source pattern (cycle 225).
// Previous about/branches descriptions ran 185 to 223 characters in
// most locales and truncated in snippets.
export const ABOUT_DESCRIPTIONS = {
  tr: "Cihangir'de başlayıp Maslak 1453'e büyüyen alkolsüz aile balık restoranı. Şefimiz her gece İstanbul balık halinden günün Karadeniz balığını seçer.",
  en: "Alcohol-free family fish restaurant that began in Cihangir and grew to Maslak 1453. Our chef picks the day's Black Sea catch nightly at Istanbul's fish market.",
  ar: "مطعم أسماك عائلي بدون كحول بدأ في جيهانغير وكبر إلى مسلك 1453. كل ليلة يختار الشيف صيد البحر الأسود الطازج من سوق السمك في إسطنبول للمشويات والمقالي.",
  ru: "Семейный рыбный ресторан без алкоголя: начали в Джихангире, выросли до Маслак 1453. Шеф каждую ночь выбирает черноморский улов на рыбном рынке Стамбула.",
  fa: "رستوران ماهی خانوادگی بدون الکل؛ از جیهانگیر شروع شد و به مسلک ۱۴۵۳ رسید. سرآشپز هر شب صید تازه دریای سیاه را از بازار ماهی استانبول انتخاب می‌کند.",
  fr: "Restaurant de poisson familial sans alcool, né à Cihangir, grandi à Maslak 1453. Notre chef choisit chaque nuit la pêche de la mer Noire au marché d'Istanbul.",
  de: "Alkoholfreies Familien-Fischrestaurant, in Cihangir begonnen, bis Maslak 1453 gewachsen. Unser Koch wählt nachts den Schwarzmeerfang auf Istanbuls Fischmarkt.",
  it: "Ristorante di pesce per famiglie senza alcol, nato a Cihangir, cresciuto a Maslak 1453. Ogni notte lo chef sceglie il pescato del Mar Nero a Istanbul.",
  es: "Restaurante de pescado familiar sin alcohol, nacido en Cihangir y crecido hasta Maslak 1453. Cada noche el chef elige la captura del Mar Negro en Estambul.",
  zh: "一家无酒精家庭海鲜餐厅，从 Cihangir 起步，成长到 Maslak 1453。主厨每晚在伊斯坦布尔鱼市挑选当日黑海渔获。",
};


export const BRANCHES_DESCRIPTIONS = {
  tr: "Cihangir (Beyoğlu, 4.8) ve Maslak 1453 (Sarıyer, 4.9) şubelerimizin adres, saat ve telefonları. İkisi de 00.00'a kadar açık, rezervasyon ve WhatsApp var.",
  en: "Addresses, hours and phones for Cihangir in Beyoğlu (4.8) and Maslak 1453 in Sarıyer (4.9). Both open until midnight, with table booking and WhatsApp ordering.",
  ar: "عناوين وساعات وأرقام فرع جيهانغير في بي أوغلو (4.8) ومسلك 1453 في ساريير (4.9). الفرعان مفتوحان حتى منتصف الليل، مع حجز الطاولات والطلب عبر واتساب.",
  ru: "Адреса, часы и телефоны: Джихангир, Бейоглу (4.8) и Маслак 1453, Сарыер (4.9). Оба филиала открыты до полуночи, бронь столов и заказ через WhatsApp.",
  fa: "نشانی، ساعت کاری و شماره تماس شعبه جیهانگیر در بیوغلو (۴.۸) و مسلک ۱۴۵۳ در سارییر (۴.۹). هر دو شعبه تا نیمه‌شب بازند، با رزرو میز و سفارش واتس‌اپی.",
  fr: "Adresses, horaires et téléphones : Cihangir à Beyoğlu (4,8) et Maslak 1453 à Sarıyer (4,9). Ouvertes jusqu'à minuit, réservation et commande WhatsApp.",
  de: "Adressen, Zeiten und Telefon: Cihangir, Beyoğlu (4,8) und Maslak 1453, Sarıyer (4,9). Beide bis Mitternacht offen, Tischreservierung und WhatsApp-Bestellung.",
  it: "Indirizzi, orari e telefoni: Cihangir a Beyoğlu (4,8) e Maslak 1453 a Sarıyer (4,9). Aperte fino a mezzanotte, prenotazione tavoli e ordini su WhatsApp.",
  es: "Direcciones, horarios y teléfonos: Cihangir en Beyoğlu (4,8) y Maslak 1453 en Sarıyer (4,9). Abiertas hasta medianoche, reserva de mesa y pedidos por WhatsApp.",
  zh: "Cihangir 分店（Beyoğlu，4.8）与 Maslak 1453 分店（Sarıyer，4.9）的地址、营业时间和电话。两家均营业至午夜，可订桌并通过 WhatsApp 订餐。",
};

// Real dining-room photo for social sharing. The logo file is 1540x662
// and was declared as 1024x675; localized pages declared no image at all.
export const OG_IMAGE = {
  url: "/images/ulas-hero-desktop-indoor.webp",
  width: 1376,
  height: 768,
  alt: "Ulaş Balıkçılık, Cihangir ve Maslak 1453 balık restoranı",
};

// Page titles, single source for Turkish layouts and localized pages.
// Menu titles carry the price intent; branches/contact carry the
// reservation intent their pages now start directly on WhatsApp.
export const MENU_TITLES = {
  tr: "Balık Menüsü ve Fiyatları | Ulaş Balıkçılık, Cihangir & Maslak 1453",
  en: "Fish Menu and Prices | Ulaş Balıkçılık, Cihangir & Maslak 1453",
  ar: "منيو السمك والأسعار | أولاش باليك، جيهانغير ومسلك 1453",
  fa: "منوی ماهی و قیمت‌ها | اولاش بالیک، جیهانگیر و مسلک ۱۴۵۳",
  ru: "Рыбное меню и цены | Ulaş Balıkçılık, Джихангир и Маслак 1453",
  fr: "Menu poisson et prix | Ulaş Balıkçılık, Cihangir et Maslak 1453",
  de: "Fischmenü und Preise | Ulaş Balıkçılık, Cihangir und Maslak 1453",
  it: "Menu di pesce e prezzi | Ulaş Balıkçılık, Cihangir e Maslak 1453",
  es: "Menú de pescado y precios | Ulaş Balıkçılık, Cihangir y Maslak 1453",
  zh: "海鲜菜单与价格 | Ulaş Balıkçılık，Cihangir 与 Maslak 1453",
};

export const BRANCHES_TITLES = {
  tr: "Şubeler ve Rezervasyon | Cihangir ve Maslak 1453, Ulaş Balıkçılık",
  en: "Branches and Reservations | Cihangir and Maslak 1453, Ulaş Balıkçılık",
  ar: "الفروع والحجز | جيهانغير ومسلك 1453، أولاش باليك",
  fa: "شعبه‌ها و رزرو | جیهانگیر و مسلک ۱۴۵۳، اولاش بالیک",
  ru: "Филиалы и бронь | Джихангир и Маслак 1453, Ulaş Balıkçılık",
  fr: "Succursales et réservation | Cihangir et Maslak 1453, Ulaş Balıkçılık",
  de: "Filialen und Reservierung | Cihangir und Maslak 1453, Ulaş Balıkçılık",
  it: "Filiali e prenotazioni | Cihangir e Maslak 1453, Ulaş Balıkçılık",
  es: "Sucursales y reservas | Cihangir y Maslak 1453, Ulaş Balıkçılık",
  zh: "分店与订桌 | Cihangir 与 Maslak 1453，Ulaş Balıkçılık",
};

export const CONTACT_TITLES = {
  tr: "İletişim ve Rezervasyon | Ulaş Balıkçılık Cihangir ve Maslak 1453",
  en: "Contact and Reservations | Ulaş Balıkçılık Cihangir and Maslak 1453",
  ar: "التواصل والحجز | أولاش باليك جيهانغير ومسلك 1453",
  fa: "تماس و رزرو | اولاش بالیک جیهانگیر و مسلک ۱۴۵۳",
  ru: "Контакты и бронь | Ulaş Balıkçılık Джихангир и Маслак 1453",
  fr: "Contact et réservations | Ulaş Balıkçılık Cihangir et Maslak 1453",
  de: "Kontakt und Reservierung | Ulaş Balıkçılık Cihangir und Maslak 1453",
  it: "Contatti e prenotazioni | Ulaş Balıkçılık Cihangir e Maslak 1453",
  es: "Contacto y reservas | Ulaş Balıkçılık Cihangir y Maslak 1453",
  zh: "联系与订桌 | Ulaş Balıkçılık Cihangir 与 Maslak 1453",
};

export const ABOUT_TITLES = {
  tr: "Hakkımızda | Alkolsüz Ulaş Balıkçılık, Cihangir'den Maslak 1453'e",
  en: "About Us | Alcohol-Free Ulaş Balıkçılık, Cihangir to Maslak 1453",
  ar: "من نحن | أولاش باليك بدون كحول، من جيهانغير إلى مسلك 1453",
  fa: "درباره ما | اولاش بالیک بدون الکل، از جیهانگیر تا مسلک ۱۴۵۳",
  ru: "О нас | Ulaş Balıkçılık без алкоголя, Джихангир и Маслак 1453",
  fr: "À propos | Ulaş Balıkçılık sans alcool, Cihangir à Maslak 1453",
  de: "Über uns | Alkoholfreies Ulaş Balıkçılık, Cihangir bis Maslak 1453",
  it: "Chi siamo | Ulaş Balıkçılık senza alcol, Cihangir e Maslak 1453",
  es: "Nosotros | Ulaş Balıkçılık sin alcohol, Cihangir y Maslak 1453",
  zh: "关于我们 | 无酒精 Ulaş Balıkçılık，从 Cihangir 到 Maslak 1453",
};

// Reservation and KVKK/privacy meta, same single-source pattern. The
// canonical slugs are /reservation and /kvkk in every language
// (Turkish unprefixed, the rest prefixed); /rezervasyon, /privacy and
// /gizlilik redirect to them in next.config.mjs.
export const RESERVATION_TITLES = {
  tr: "Masa Rezervasyonu | Ulaş Balıkçılık Cihangir ve Maslak 1453",
  en: "Table Reservation | Ulaş Balıkçılık Cihangir and Maslak 1453",
  ar: "حجز طاولة | أولاش باليك جيهانغير ومسلك 1453",
  ru: "Бронирование столика | Ulaş Balıkçılık Джихангир и Маслак 1453",
  fa: "رزرو میز | اولاش بالیک جیهانگیر و مسلک ۱۴۵۳",
  fr: "Réservation de table | Ulaş Balıkçılık Cihangir et Maslak 1453",
  de: "Tischreservierung | Ulaş Balıkçılık Cihangir und Maslak 1453",
  it: "Prenotazione tavolo | Ulaş Balıkçılık Cihangir e Maslak 1453",
  es: "Reserva de mesa | Ulaş Balıkçılık Cihangir y Maslak 1453",
  zh: "餐位预订 | Ulaş Balıkçılık Cihangir 与 Maslak 1453",
};

export const RESERVATION_DESCRIPTIONS = {
  tr: "Cihangir veya Maslak 1453 şubesinde masa ayırtın: şube, tarih, saat ve kişi sayısını seçin, WhatsApp ile gönderin. Şube onay verince masanız ayrılır.",
  en: "Reserve a table at Cihangir or Maslak 1453: pick branch, date, time and party size, send it on WhatsApp. Your table is held once the branch confirms.",
  ar: "احجز طاولة في فرع جيهانغير أو مسلك 1453: اختر الفرع والتاريخ والوقت وعدد الأشخاص وأرسل عبر واتساب. تُحجز الطاولة بعد تأكيد الفرع.",
  ru: "Забронируйте столик в Джихангире или Маслак 1453: филиал, дата, время и число гостей, отправка в WhatsApp. Столик закреплён после подтверждения.",
  fa: "در شعبه جیهانگیر یا مسلک ۱۴۵۳ میز رزرو کنید: شعبه، تاریخ، ساعت و تعداد نفرات را انتخاب و در واتس‌اپ بفرستید. میز پس از تأیید شعبه نگه داشته می‌شود.",
  fr: "Réservez à Cihangir ou Maslak 1453 : succursale, date, heure et convives, envoi sur WhatsApp. La table est gardée après confirmation de la succursale.",
  de: "Tisch in Cihangir oder Maslak 1453 reservieren: Filiale, Datum, Uhrzeit und Gäste wählen, per WhatsApp senden. Gehalten nach Bestätigung der Filiale.",
  it: "Prenota a Cihangir o Maslak 1453: sede, data, ora e ospiti, invio su WhatsApp. Il tavolo è tenuto dopo la conferma della sede.",
  es: "Reserva en Cihangir o Maslak 1453: sucursal, fecha, hora y personas, envío por WhatsApp. La mesa queda guardada tras la confirmación.",
  zh: "预订 Cihangir 或 Maslak 1453 分店餐位：选择分店、日期、时间和人数，通过 WhatsApp 发送。分店确认后为您留位。",
};

export const PRIVACY_TITLES = {
  tr: "KVKK Aydınlatma Metni ve Gizlilik | Ulaş Balıkçılık",
  en: "KVKK Privacy Notice | Ulaş Balıkçılık",
  ar: "إشعار الخصوصية KVKK | أولاش باليك",
  ru: "Уведомление о конфиденциальности KVKK | Ulaş Balıkçılık",
  fa: "اطلاعیه حریم خصوصی KVKK | اولاش بالیک",
  fr: "Avis de confidentialité KVKK | Ulaş Balıkçılık",
  de: "KVKK-Datenschutzhinweis | Ulaş Balıkçılık",
  it: "Informativa privacy KVKK | Ulaş Balıkçılık",
  es: "Aviso de privacidad KVKK | Ulaş Balıkçılık",
  zh: "KVKK 隐私说明 | Ulaş Balıkçılık",
};

export const PRIVACY_DESCRIPTIONS = {
  tr: "Ulaş Balıkçılık KVKK aydınlatma metni: rezervasyon, sipariş, WhatsApp, konum, çerez ve analitik verilerinin nasıl işlendiği ve haklarınız.",
  en: "Ulaş Balıkçılık KVKK privacy notice: how reservation, order, WhatsApp, location, cookie and analytics data are processed, and your rights.",
  ar: "إشعار خصوصية KVKK لمطعم أولاش باليك: كيفية معالجة بيانات الحجز والطلب وواتساب والموقع وملفات تعريف الارتباط والتحليلات وحقوقك.",
  ru: "Уведомление KVKK Ulaş Balıkçılık: как обрабатываются данные брони, заказа, WhatsApp, геолокации, cookie и аналитики, и ваши права.",
  fa: "اطلاعیه حریم خصوصی KVKK اولاش بالیک: نحوه پردازش داده‌های رزرو، سفارش، واتس‌اپ، موقعیت، کوکی و تحلیل و حقوق شما.",
  fr: "Avis KVKK d'Ulaş Balıkçılık : traitement des données de réservation, commande, WhatsApp, position, cookies et mesure d'audience, et vos droits.",
  de: "KVKK-Hinweis von Ulaş Balıkçılık: Verarbeitung von Reservierungs-, Bestell-, WhatsApp-, Standort-, Cookie- und Analysedaten und Ihre Rechte.",
  it: "Informativa KVKK di Ulaş Balıkçılık: trattamento di prenotazioni, ordini, WhatsApp, posizione, cookie e analisi, e i tuoi diritti.",
  es: "Aviso KVKK de Ulaş Balıkçılık: cómo se tratan reservas, pedidos, WhatsApp, ubicación, cookies y analítica, y tus derechos.",
  zh: "Ulaş Balıkçılık KVKK 隐私说明：预订、订餐、WhatsApp、位置、Cookie 与分析数据的处理方式及您的权利。",
};

// One alternates builder for the new core pages so canonical and the
// 11-link hreflang set (10 languages + x-default) cannot drift.
export const PAGE_LOCALES = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"];

export function localizedAlternates(slug, lang) {
  const base = "https://www.ulasbalikcilik.com";
  const languages = { "x-default": `${base}/${slug}` };
  for (const locale of PAGE_LOCALES) {
    languages[locale] = locale === "tr" ? `${base}/${slug}` : `${base}/${locale}/${slug}`;
  }
  return {
    canonical: lang === "tr" ? `${base}/${slug}` : `${base}/${lang}/${slug}`,
    languages,
  };
}

export function localizedPageMetadata({ slug, lang, titles, descriptions }) {
  const title = titles[lang] || titles.en;
  const description = descriptions[lang] || descriptions.en;
  const alternates = localizedAlternates(slug, lang);
  return {
    title,
    description,
    alternates,
    openGraph: {
      title,
      description,
      url: alternates.canonical,
      siteName: "Ulaş Balıkçılık",
      type: "website",
      images: [OG_IMAGE],
    },
  };
}

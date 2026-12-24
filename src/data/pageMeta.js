// Menu and contact meta descriptions in all 10 locales, single source for
// the Turkish root layouts and the localized pages so they cannot drift.
// Kept at snippet length: the previous menu/contact descriptions ran
// 192 to 248 characters in most locales and were cut off in results,
// losing the branch names and phone numbers at the end.
export const MENU_DESCRIPTIONS = {
  tr: "136 kalemlik balık menüsü: hamsi tava, levrek ve çipura ızgara, kalamar, midye dolma, balık çorbası, sıcak helva. Cihangir ve Maslak 1453, WhatsApp siparişi açık.",
  en: "136-item fish menu: pan-fried anchovies, grilled sea bass and bream, calamari, stuffed mussels, fish soup, warm halva. Cihangir and Maslak 1453, order on WhatsApp.",
  ar: "منيو سمك من 136 صنفاً: همسي مقلي، قاروص ودنيس مشويان، كالاماري، محار محشي، شوربة سمك وحلاوة ساخنة في جيهانغير ومسلك 1453. اطلب على واتساب.",
  fa: "منوی ماهی ۱۳۶ قلمی: همسی تابه‌ای، سی‌باس و چوپورای کبابی، کالاماری، صدف شکم‌پر، سوپ ماهی و حلوای داغ در جیهانگیر و مسلک ۱۴۵۳. در واتس‌اپ سفارش دهید.",
  ru: "Меню из 136 позиций: жареная хамса, сибас и дорада на гриле, кальмары, фаршированные мидии, рыбный суп, горячая халва. Джихангир и Маслак 1453, заказ в WhatsApp.",
  fr: "Menu de 136 plats : anchois poêlés, bar et daurade grillés, calamars, moules farcies, soupe de poisson, halva chaud à Cihangir et Maslak 1453. Commande WhatsApp.",
  de: "Fischkarte mit 136 Positionen: Sardellen, Wolfsbarsch und Goldbrasse vom Grill, Calamari, gefüllte Muscheln, Fischsuppe, warmes Halva. Cihangir und Maslak 1453.",
  it: "Menu con 136 voci: alici in padella, branzino e orata alla griglia, calamari, cozze ripiene, zuppa di pesce, halva calda a Cihangir e Maslak 1453. Ordina su WhatsApp.",
  es: "Menú de 136 platos: boquerones en sartén, lubina y dorada a la parrilla, calamares, mejillones rellenos, sopa de pescado, halva caliente. Cihangir y Maslak 1453.",
  zh: "136 道菜海鲜菜单：香煎凤尾鱼、炭烤海鲈鱼和海鲷、炸鱿鱼、酿贻贝、鱼汤与热哈尔瓦。Cihangir 与 Maslak 1453 两家分店，可通过 WhatsApp 下单。",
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

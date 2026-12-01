/**
 * Ulaş Balıkçılık — Online Order Menu Data
 *
 * Source of truth: the client's own menu PDF (received 2026-12-01),
 * extracted in ~/workspace/ulas-balikcilik/menu-items.md — 84 food
 * items in 9 categories with the PDF's prices. Drinks are not part
 * of online ordering in this version.
 *
 * `legacyId` points at the matching dish in the older showcase
 * catalogue (src/data/menuData.js + src/i18n/menu/*.json): it is
 * used ONLY to reuse that dish's existing photo and its already-
 * translated names. Prices here always come from the PDF above —
 * never from the legacy catalogue or the live-prices API (the
 * dash-slug ids in this file cannot collide with either).
 */

export const ORDER_CATEGORIES = [
  { id: "corbalar", name: { tr: "Çorbalar", en: "Soups" } },
  { id: "ekmek-arasi", name: { tr: "Ekmek Arası", en: "Sandwiches" } },
  { id: "pilav", name: { tr: "Pilav", en: "Rice" } },
  { id: "tavalar", name: { tr: "Tavalar", en: "Pans" } },
  { id: "izgaralar", name: { tr: "Izgaralar", en: "Grills" } },
  { id: "mezeler", name: { tr: "Mezeler", en: "Appetizers" } },
  { id: "salatalar", name: { tr: "Salatalar", en: "Salads" } },
  { id: "tatlilar", name: { tr: "Tatlılar", en: "Desserts" } },
  { id: "kahvalti", name: { tr: "Kahvaltı", en: "Breakfast" } },
];

export const ORDER_ITEMS = [
  { id: "balik-corbasi", categoryId: "corbalar", legacyId: "balik_corbasi", name: { tr: "Balık Çorbası", en: "Fish Soup" }, price: 275, portion: "~180 g", image: "/images/ulas_photos/KL38-balik-corbasi.webp" },
  { id: "mercimek-corbasi", categoryId: "corbalar", legacyId: "mercimek_corbasi", name: { tr: "Mercimek Çorbası", en: "Lentil Soup" }, price: 250, image: "/images/ulas_photos/KL39-mercimek-corbasi.webp" },
  { id: "hamsi-ekmek-arasi", categoryId: "ekmek-arasi", legacyId: "ekmek_arasi_hamsi", name: { tr: "Hamsi Ekmek Arası", en: "Anchovy Sandwich" }, price: 350 },
  { id: "uskumru-ekmek-arasi", categoryId: "ekmek-arasi", legacyId: "ekmek_arasi_uskumru", name: { tr: "Uskumru Ekmek Arası", en: "Mackerel Sandwich" }, price: 350, image: "/images/ulas_photos/KL10-ekmek-arasi-uskumru.webp" },
  { id: "tereyagli-pilav", categoryId: "pilav", name: { tr: "Tereyağlı Pilav", en: "Butter Rice" }, price: 350, portion: "~300 g" },
  { id: "hamsi-tava", categoryId: "tavalar", legacyId: "hamsi_tava", name: { tr: "Hamsi Tava", en: "Pan-Fried Black Sea Anchovy (Hamsi Tava)" }, price: 600, portion: "~350 g", image: "/images/ulas_photos/KL20-hamsi-tava.webp" },
  { id: "istavrit-tava", categoryId: "tavalar", legacyId: "istavrit_tava", name: { tr: "İstavrit Tava", en: "Fried Horse Mackerel (İstavrit Tava)" }, price: 600, portion: "~350 g", image: "/images/ulas_photos/KL18-i-stavrit-tava.webp" },
  { id: "sardalya-tava", categoryId: "tavalar", legacyId: "sardalya_tava", name: { tr: "Sardalya Tava", en: "Pan-Fried Sardines (Sardalya Tava)" }, price: 600, portion: "~350 g" },
  { id: "mezgit-tava", categoryId: "tavalar", legacyId: "mezgit_tava", name: { tr: "Mezgit Tava", en: "Pan-Fried Whiting / Haddock (Mezgit Tava)" }, price: 750, portion: "~350 g", image: "/images/ulas_photos/KL09-mezgit-tava.webp" },
  { id: "tekir-tava", categoryId: "tavalar", legacyId: "tekir_tava", name: { tr: "Tekir Tava", en: "Pan-Fried Striped Mullet (Tekir Tava)" }, price: 800, portion: "~350 g", image: "/images/menu_photos/tavada-bal-klar/tavada-bal-klar__tekir-tava__3535432.webp" },
  { id: "barbun-tava", categoryId: "tavalar", legacyId: "barbun_tava", name: { tr: "Barbun Tava", en: "Pan-Fried Red Mullet (Barbun Tava)" }, price: 900, portion: "~350 g", image: "/images/menu_photos/tavada-bal-klar/tavada-bal-klar__barbun-tava__25438005.webp" },
  { id: "alabalik-tava", categoryId: "tavalar", legacyId: "alabalik_tava", name: { tr: "Alabalık Tava", en: "Pan-Fried Trout (Alabalık Tava)" }, price: 600, portion: "~350 g" },
  { id: "dil-sis-tava", categoryId: "tavalar", legacyId: "dil_sis_tava", name: { tr: "Dil Şiş Tava", en: "Sole Fish Skewer Pan (Dil Şiş Tava)" }, price: 600, portion: "~220 g", image: "/images/ulas_photos/KL15-dil-sis-tava.webp" },
  { id: "dil-tava", categoryId: "tavalar", legacyId: "dil_tava", name: { tr: "Dil Tava", en: "Pan-Fried Sole Fish (Dil Tava)" }, price: 600, portion: "~220 g", image: "/images/ulas_photos/KL49-dil-tava.webp" },
  { id: "karides-tava", categoryId: "tavalar", legacyId: "karides_tava", name: { tr: "Karides Tava", en: "Pan-Fried Shrimp (Karides Tava)" }, price: 600, portion: "~130 g", image: "/images/menu_photos/tavada-bal-klar/tavada-bal-klar__karides-tava__3535433.webp" },
  { id: "kalamar-tava", categoryId: "tavalar", legacyId: "kalamar_tava", name: { tr: "Kalamar Tava", en: "Fried Calamari (Kalamar Tava)" }, price: 600, portion: "~200 g", image: "/images/ulas_photos/KL32-kalamar-tava.webp" },
  { id: "palamut-tava", categoryId: "tavalar", legacyId: "palamut_tava", name: { tr: "Palamut Tava", en: "Pan-Fried Bonito (Palamut Tava)" }, price: 750, portion: "~350 g", image: "/images/ulas_photos/KL08-palamut-tava.webp" },
  { id: "balik-kokorec", categoryId: "tavalar", legacyId: "balik_kokorec", name: { tr: "Balık Kokoreç", en: "Fish Kokoreç (Balık Kokoreç)" }, price: 600, portion: "~350 g", image: "/images/ulas_photos/KL37-balik-kokorec.webp" },
  { id: "zargana-tava", categoryId: "tavalar", legacyId: "zargana_tava", name: { tr: "Zargana Tava", en: "Pan-Fried Garfish / Needlefish (Zargana)" }, price: 600, portion: "~300 g", image: "/images/menu_photos/tavada-bal-klar/tavada-bal-klar__zargana-tava__3535427.webp" },
  { id: "balik-koftesi", categoryId: "tavalar", legacyId: "balik_koftesi", name: { tr: "Balık Köftesi", en: "Fish Meatballs (Balık Köftesi)" }, price: 600, portion: "~350 g", image: "/images/ulas_photos/KL28-balik-koftesi.webp" },
  { id: "okyanus-lokumu", categoryId: "tavalar", legacyId: "okyanus_lokumu", name: { tr: "Okyanus Lokumu", en: "Ocean Delight (Okyanus Lokumu)" }, price: 600, portion: "6 adet", image: "/images/ulas_photos/BA04-okyanus-lokumu.webp" },
  { id: "fener-kavurma", categoryId: "tavalar", legacyId: "fener_kavurma", name: { tr: "Fener Kavurma", en: "Sautéed Angler Fish (Fener Kavurma)" }, price: 900, portion: "~350 g", image: "/images/ulas_photos/KL31-fener-kavurma.webp" },
  { id: "levrek-kavurma", categoryId: "tavalar", legacyId: "levrek_kavurma", name: { tr: "Levrek Kavurma", en: "Sautéed Sea Bass (Levrek Kavurma)" }, price: 750, portion: "~350 g", image: "/images/menu_photos/izgara-bal-klar/izgara-bal-klar__levrek-kavurma__3535440.webp" },
  { id: "hamsili-pilav", categoryId: "tavalar", legacyId: "hamsili_pilav", name: { tr: "Hamsili Pilav", en: "Anchovy Rice Pilaf (Hamsili Pilav)" }, price: 700, portion: "~350 g", image: "/images/ulas_photos/BA11-hamsili-pilav.webp" },
  { id: "midye-tava", categoryId: "tavalar", legacyId: "midye_tava", name: { tr: "Midye Tava", en: "Fried Mussels (Midye Tava)" }, price: 500, portion: "16 adet", image: "/images/menu_photos/tavada-bal-klar/tavada-bal-klar__midye-tava-16-adet__78761868.webp" },
  { id: "levrek-izgara", categoryId: "izgaralar", legacyId: "levrek_izgara", name: { tr: "Levrek Izgara", en: "Grilled Sea Bass (Levrek)" }, price: 700, portion: "~380 g", image: "/images/ulas_photos/BA07-levrek-izgara.webp" },
  { id: "cipura-izgara", categoryId: "izgaralar", legacyId: "cipura_izgara", name: { tr: "Çipura Izgara", en: "Grilled Sea Bream (Çipura)" }, price: 700, portion: "~380 g", image: "/images/ulas_photos/KL17-cipura-izgara.webp" },
  { id: "levrek-deniz-izgara", categoryId: "izgaralar", legacyId: "levrek_deniz_izgara", name: { tr: "Levrek Deniz Izgara", en: "Wild Sea Bass Grill (Deniz Levrek)" }, price: 1100, portion: "~700 g", image: "/images/menu_photos/izgara-bal-klar/izgara-bal-klar__izgara-deniz-levregi-700-gr__3535446.webp" },
  { id: "cipura-deniz-izgara", categoryId: "izgaralar", legacyId: "cipura_deniz_izgara", name: { tr: "Çipura Deniz Izgara", en: "Wild Sea Bream Grill (Deniz Çipura)" }, price: 1100, portion: "~700 g", image: "/images/menu_photos/izgara-bal-klar/izgara-bal-klar__izgara-deniz-cipuras-700-gr__3535445.webp" },
  { id: "levrek-sis-izgara", categoryId: "izgaralar", legacyId: "levrek_sis_izgara", name: { tr: "Levrek Şiş Izgara", en: "Sea Bass Skewer (Levrek Şiş)" }, price: 750, portion: "~200 g", image: "/images/menu_photos/izgara-bal-klar/izgara-bal-klar__izgara-levrek-sis__3535451.webp" },
  { id: "somon-dilim-izgara", categoryId: "izgaralar", legacyId: "somon_dilim_izgara", name: { tr: "Somon Dilim Izgara", en: "Grilled Salmon Slice" }, price: 675, portion: "~300 g", image: "/images/ulas_photos/KL12-somon-dilim-izgara.webp" },
  { id: "somon-fileto-izgara", categoryId: "izgaralar", legacyId: "somon_fileto_izgara", name: { tr: "Somon Fileto Izgara", en: "Grilled Salmon Fillet" }, price: 700, portion: "~300 g", image: "/images/ulas_photos/KL07-somon-fileto-izgara.webp" },
  { id: "somon-sis-izgara", categoryId: "izgaralar", legacyId: "somon_sis_izgara", name: { tr: "Somon Şiş Izgara", en: "Grilled Salmon Skewer" }, price: 725, portion: "~300 g", image: "/images/ulas_photos/KL34-somon-sis-izgara.webp" },
  { id: "lufer-izgara", categoryId: "izgaralar", legacyId: "lufer_izgara", name: { tr: "Lüfer Izgara", en: "Grilled Bluefish (Lüfer)" }, price: 1600, portion: "~400 g", image: "/images/ulas_photos/BA02-lufer-izgara.webp" },
  { id: "sari-kanat-izgara", categoryId: "izgaralar", legacyId: "sari_kanat_izgara", name: { tr: "Sarı Kanat Izgara", en: "Grilled Yellowfin Bluefish (Sarıkanat)" }, price: 1200, portion: "~400 g", image: "/images/ulas_photos/KL29-sari-kanat-izgara.webp" },
  { id: "fener-sis-izgara", categoryId: "izgaralar", legacyId: "fener_sis_izgara", name: { tr: "Fener Şiş Izgara", en: "Angler Fish Skewer (Fener Şiş)" }, price: 900, portion: "~200 g", image: "/images/ulas_photos/KL35-fener-sis-izgara.webp" },
  { id: "minekop-izgara", categoryId: "izgaralar", legacyId: "minekop_izgara", name: { tr: "Minekop Izgara", en: "Grilled Umbrina (Minekop)" }, price: 750, portion: "~300 g" },
  { id: "citir-levrek", categoryId: "izgaralar", legacyId: "citir_levrek", name: { tr: "Çıtır Levrek", en: "Crispy Sea Bass (Çıtır Levrek)" }, price: 750, portion: "~200 g", image: "/images/menu_photos/tavada-bal-klar/tavada-bal-klar__c-t-r-levrek__67287747.webp" },
  { id: "palamut-izgara", categoryId: "izgaralar", legacyId: "palamut_izgara", name: { tr: "Palamut Izgara", en: "Grilled Bonito (Palamut)" }, price: 750, image: "/images/ulas_photos/KL14-palamut-izgara.webp" },
  { id: "sardalya-izgara", categoryId: "izgaralar", legacyId: "sardalya_izgara", name: { tr: "Sardalya Izgara", en: "Grilled Sardines (Sardalya)" }, price: 600, portion: "~250 g", image: "/images/ulas_photos/KL26-sardalya-izgara.webp" },
  { id: "uskumru-izgara", categoryId: "izgaralar", legacyId: "uskumru_izgara", name: { tr: "Uskumru Izgara", en: "Grilled Mackerel (Uskumru)" }, price: 600, image: "/images/ulas_photos/KL13-uskumru-izgara.webp" },
  { id: "alabalik-izgara", categoryId: "izgaralar", legacyId: "alabalik_izgara", name: { tr: "Alabalık Izgara", en: "Grilled Trout (Alabalık)" }, price: 600 },
  { id: "jumbo-karides", categoryId: "izgaralar", legacyId: "jumbo_karides", name: { tr: "Jumbo Karides", en: "Grilled Jumbo Shrimp" }, price: 1100, portion: "~180 g", image: "/images/ulas_photos/KL27-jumbo-karides.webp" },
  { id: "havuc-tarator", categoryId: "mezeler", legacyId: "havuc_tarator_ulas", name: { tr: "Havuç Tarator", en: "Carrot Tarator" }, price: 300, portion: "~200 g", image: "/images/ulas_photos/KL01-havuc-tarator.webp" },
  { id: "haydari", categoryId: "mezeler", legacyId: "haydari", name: { tr: "Haydari", en: "Haydari" }, price: 300, portion: "~200 g", image: "/images/menu_photos/salatalar-mezeler/salatalar-mezeler__haydari-200-gr__3535475.webp" },
  { id: "patlican-ezmesi", categoryId: "mezeler", legacyId: "patlican_ezmesi", name: { tr: "Patlıcan Ezmesi", en: "Eggplant Dip (Patlıcan Ezmesi)" }, price: 300, portion: "~200 g", image: "/images/menu_photos/salatalar-mezeler/salatalar-mezeler__patl-can-ezmesi-200-gr__3535477.webp" },
  { id: "saksuka", categoryId: "mezeler", legacyId: "saksuka_ulas", name: { tr: "Şakşuka", en: "Şakşuka" }, price: 350, portion: "~200 g", image: "/images/ulas_photos/KL05-saksuka.webp" },
  { id: "acili-ezme", categoryId: "mezeler", legacyId: "acili_ezme", name: { tr: "Acılı Ezme", en: "Hot Spicy Tomato Dip (Acılı Ezme)" }, price: 300, portion: "~200 g", image: "/images/ulas_photos/KL02-acili-ezme.webp" },
  { id: "arnavut-cigeri", categoryId: "mezeler", legacyId: "arnavut_cigeri", name: { tr: "Arnavut Ciğeri", en: "Albanian-Style Fried Liver (Arnavut Ciğeri)" }, price: 350, portion: "~180 g", image: "/images/ulas_photos/KL51-arnavut-cigeri.webp" },
  { id: "lekarda", categoryId: "mezeler", legacyId: "lekarda", name: { tr: "Lekarda", en: "Lakerda (Cured Bonito)" }, price: 550, portion: "~250 g", image: "/images/ulas_photos/KL47-lakerda.webp" },
  { id: "ciroz", categoryId: "mezeler", legacyId: "ciroz", name: { tr: "Çiroz", en: "Dried Mackerel Salad (Çiroz)" }, price: 550, portion: "~200 g", image: "/images/ulas_photos/KL44-ciroz.webp" },
  { id: "hamsi-soslu", categoryId: "mezeler", legacyId: "hamsi_soslu", name: { tr: "Hamsi Soslu", en: "Marinated Anchovies in Sauce (Hamsi Soslu)" }, price: 400, portion: "~200 g", image: "/images/ulas_photos/KL43-hamsi-soslu.webp" },
  { id: "patates", categoryId: "mezeler", legacyId: "patates_ulas", name: { tr: "Patates", en: "French Fries (Patates)" }, price: 250, portion: "~200 g", image: "/images/ulas_photos/KL41-patates-kizartmasi.webp" },
  { id: "humus", categoryId: "mezeler", legacyId: "humus_ulas", name: { tr: "Humus", en: "Hummus" }, price: 300, portion: "~200 g", image: "/images/ulas_photos/KL06-humus.webp" },
  { id: "midye-dolma", categoryId: "mezeler", legacyId: "midye_dolma", name: { tr: "Midye Dolma", en: "Stuffed Mussels (Midye Dolma)" }, price: 20, portion: "1 adet", image: "/images/ulas_photos/KL30-midye-dolma.webp" },
  { id: "sigara-boregi-meze", categoryId: "mezeler", legacyId: "sigara_boregi_ulas", name: { tr: "Sigara Böreği", en: "Cheese Pastry Rolls (Sigara Böreği)" }, price: 250, portion: "4 adet", image: "/images/ulas_photos/KL42-sigara-boregi.webp" },
  { id: "peynir-dolgulu-kirmizi-biber", categoryId: "mezeler", legacyId: "peynir_dolgulu_kirmizi_biber", name: { tr: "Peynir Dolgulu Kırmızı Biber", en: "Cheese-Filled Red Peppers" }, price: 500, portion: "~200 g", image: "/images/ulas_photos/KL45-peynir-dolgulu-kirmizi-biber.webp" },
  { id: "rus-salatasi", categoryId: "mezeler", legacyId: "rus_salatasi", name: { tr: "Rus Salatası", en: "Russian Salad (Olivier)" }, price: 300, portion: "~200 g", image: "/images/ulas_photos/KL03-rus-salatasi.webp" },
  { id: "isli-midye", categoryId: "mezeler", legacyId: "isli_midye", name: { tr: "İsli Midye", en: "Smoked Mussels (İsli Midye)" }, price: 600, portion: "~200 g", image: "/images/ulas_photos/KL46-i-sli-midye.webp" },
  { id: "mevsim-salata", categoryId: "salatalar", legacyId: "mevsim_salata", name: { tr: "Mevsim Salata", en: "Seasonal Salad (Mevsim Salata)" }, price: 350, image: "/images/ulas_photos/KL11-mevsim-salata.webp" },
  { id: "roka-salata", categoryId: "salatalar", legacyId: "roka_salata", name: { tr: "Roka Salata", en: "Arugula / Rocket Salad (Roka Salata)" }, price: 350 },
  { id: "coban-salata", categoryId: "salatalar", legacyId: "coban_salata_ulas", name: { tr: "Çoban Salata", en: "Shepherd's Salad (Çoban Salata)" }, price: 350, image: "/images/ulas_photos/KL36-coban-salata.webp" },
  { id: "ahtapot-salatasi", categoryId: "salatalar", legacyId: "ahtapot_salatasi", name: { tr: "Ahtapot Salatası", en: "Octopus Salad (Ahtapot Salatası)" }, price: 600, image: "/images/ulas_photos/KL48-ahtapot-salatasi.webp" },
  { id: "deniz-urunleri-salatasi", categoryId: "salatalar", legacyId: "deniz_urunleri_salatasi", name: { tr: "Deniz Ürünleri Salatası", en: "Seafood Salad" }, price: 600, image: "/images/menu_photos/salatalar-mezeler/salatalar-mezeler__deniz-urunleri-salatas__3535481.webp" },
  { id: "irmik-tatlisi", categoryId: "tatlilar", legacyId: "irmik_tatlisi", name: { tr: "İrmik Tatlısı", en: "Semolina Dessert (İrmik Tatlısı)" }, price: 200, portion: "~200 g" },
  { id: "kabak-tatlisi", categoryId: "tatlilar", legacyId: "kabak_tatlisi", name: { tr: "Kabak Tatlısı", en: "Pumpkin Dessert (Kabak Tatlısı)" }, price: 250, portion: "~200 g", image: "/images/menu_photos/tatl-lar/tatl-lar__kabak-tatl-s__3535484.webp" },
  { id: "sicak-helva", categoryId: "tatlilar", legacyId: "sicak_helva", name: { tr: "Sıcak Helva", en: "Hot Baked Halva (Sıcak Helva)" }, price: 250, portion: "~200 g" },
  { id: "dondurmali-irmik-tatlisi", categoryId: "tatlilar", name: { tr: "Dondurmalı İrmik Tatlısı", en: "Semolina Dessert with Ice Cream" }, price: 250, portion: "~200 g" },
  { id: "serpme-kahvalti", categoryId: "kahvalti", name: { tr: "Serpme Kahvaltı", en: "Turkish Breakfast Spread" }, price: 1750, image: "/images/ulas_photos/KA01-serpme-kahvalti.webp" },
  { id: "kahvalti-tabagi", categoryId: "kahvalti", name: { tr: "Kahvaltı Tabağı", en: "Breakfast Plate" }, price: 750 },
  { id: "menemen", categoryId: "kahvalti", name: { tr: "Menemen", en: "Menemen" }, price: 300 },
  { id: "omlet", categoryId: "kahvalti", name: { tr: "Omlet", en: "Omelette" }, price: 300 },
  { id: "pisi", categoryId: "kahvalti", name: { tr: "Pişi", en: "Pişi (Fried Dough)" }, price: 250 },
  { id: "sigara-boregi-kahvalti", categoryId: "kahvalti", legacyId: "sigara_boregi_ulas", name: { tr: "Sigara Böreği", en: "Cheese Pastry Rolls (Sigara Böreği)" }, price: 250, image: "/images/ulas_photos/KL42-sigara-boregi.webp" },
  { id: "gozleme", categoryId: "kahvalti", name: { tr: "Gözleme", en: "Gözleme (Stuffed Flatbread)" }, price: 300 },
  { id: "patates-tava", categoryId: "kahvalti", legacyId: "patates_ulas", name: { tr: "Patates Tava", en: "Fried Potatoes" }, price: 250, image: "/images/ulas_photos/KL41-patates-kizartmasi.webp" },
  { id: "hellim-peynir", categoryId: "kahvalti", name: { tr: "Hellim Peynir", en: "Grilled Halloumi" }, price: 300 },
  { id: "mihlama", categoryId: "kahvalti", name: { tr: "Mıhlama", en: "Mıhlama (Cornmeal Cheese)" }, price: 400 },
  { id: "peynir-tabagi", categoryId: "kahvalti", name: { tr: "Peynir Tabağı", en: "Cheese Plate" }, price: 350 },
  { id: "haslanmis-yumurta", categoryId: "kahvalti", name: { tr: "Haşlanmış Yumurta", en: "Boiled Egg" }, price: 50 },
  { id: "sucuklu-yumurta", categoryId: "kahvalti", name: { tr: "Sucuklu Yumurta", en: "Eggs with Sucuk" }, price: 300 },
  { id: "kavurmali-yumurta", categoryId: "kahvalti", name: { tr: "Kavurmalı Yumurta", en: "Eggs with Kavurma" }, price: 300 },
  { id: "peynirli-yumurta", categoryId: "kahvalti", name: { tr: "Peynirli Yumurta", en: "Eggs with Cheese" }, price: 300 },
  { id: "sogus-tabagi", categoryId: "kahvalti", name: { tr: "Söğüş Tabağı", en: "Söğüş Plate (Fresh Vegetables)" }, price: 150, image: "/images/ulas_photos/KA06-kahvalti-sogus-tabagi.webp" },
];

export const ORDER_ITEMS_BY_ID = Object.fromEntries(ORDER_ITEMS.map((i) => [i.id, i]));

/** Localized display name for an order item: the legacy catalogue's
 *  translated name when the dish exists there, else the item's own
 *  en/tr name (the site's standard fallback chain). */
export function getOrderItemName(item, lang, menuTranslationsForLang, menuTranslationsEn) {
  if (!item) return "";
  if (item.legacyId) {
    const localized = menuTranslationsForLang?.items?.[item.legacyId]?.name;
    if (localized) return localized;
    const enName = menuTranslationsEn?.items?.[item.legacyId]?.name;
    if (enName) return enName;
  }
  return item.name[lang] || item.name.en || item.name.tr;
}

/** Localized category name with the same fallback chain. */
export function getOrderCategoryName(category, lang) {
  return category.name[lang] || category.name.en || category.name.tr;
}

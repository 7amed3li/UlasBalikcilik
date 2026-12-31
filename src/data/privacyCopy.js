// KVKK aydınlatma metni / privacy notice copy in all ten languages.
//
// The Turkish text is the operative text. Every other language is a
// translation of it and says so (turkishPrevails); where a translation
// and the Turkish text differ, the Turkish text governs.
//
// Content is limited to published facts and the site's actual data
// flows, checked against the code on 2026-12-31:
// - Reservation and order forms build a WhatsApp message on the
//   visitor's device; nothing is posted to a site database. The
//   message carries only the fields the visitor filled, plus the
//   browsing language. No phone field: it arrives from the visitor's
//   own WhatsApp. Order form: name, address, note, cash/card-at-door
//   preference; no card number is collected and there is no online
//   payment on the site.
// - Location is opt-in (browser permission): "use my location" sends
//   coordinates to OpenStreetMap Nominatim for reverse geocoding;
//   "add my location" appends a Google Maps link to the order message.
// - localStorage: language, currency, cart, chosen branch, payment
//   preference, exchange rates, offer dismissal. Name/address/note
//   are stored ONLY with the explicit "remember my address" opt-in,
//   for 90 days (src/lib/addressStorage.js).
//   sessionStorage: offer shown flag, UTM parameters when captured.
// - DeferredAnalytics loads Google Tag Manager (GTM-5F97RSDR) after
//   first interaction, Google Analytics only when NEXT_PUBLIC_GA4_ID
//   is configured, and the Vercel Analytics script. trackEvent sends
//   event name, language, branch, dish name, page path, UTM values
//   and a timestamp to the dataLayer or gtag.
// - Footer map embeds Google Maps when scrolled near; Instagram,
//   Yandex and Google Maps links leave the site only when tapped.
// - Admin panel (authorized users only) signs in through Supabase
//   Auth with email and password and a session cookie. Visitor
//   reservations and orders are never stored there.
// - There is no chat widget or chat API on the site, so no chat flow
//   is described here.
// No legal trade name, KEP address or business email is published on
// the site, so none is invented here: the notice names the business
// as published (Ulaş Balıkçılık) with both branch addresses and
// phone numbers from ulasConfig, rendered by PrivacyPage.
export const PRIVACY_UPDATED = "2026-12-31";

export const PRIVACY_COPY = {
  tr: {
    title: "KVKK Aydınlatma Metni ve Gizlilik",
    intro: "Bu metin, ulasbalikcilik.com sitesini kullanırken, WhatsApp üzerinden rezervasyon veya sipariş verirken ve şubelerimizle iletişim kurarken kişisel verilerinizin nasıl işlendiğini açıklar.",
    updatedLabel: "Son güncelleme",
    controllerHeading: "Veri sorumlusu ve iletişim",
    controllerIntro: "Bu sitede Ulaş Balıkçılık adıyla hizmet veren işletme, bu metinde anlatılan işlemler bakımından veri sorumlusudur. Bize aşağıdaki şube adres ve telefonlarından ulaşabilirsiniz.",
    turkishPrevails: "",
    turkishLinkLabel: "",
    formNotice: "Bilgileriniz, göndermeyi seçtiğiniz WhatsApp mesajıyla şubeye iletilir; bu sitenin veritabanına kaydedilmez. Ayrıntı için",
    formNoticeLink: "KVKK / Gizlilik metni",
    footerLabel: "KVKK / Gizlilik",
    sections: [
      {
        h: "Hangi veriler, hangi amaçla işlenir?",
        p: [
          "Rezervasyon: seçtiğiniz şube ve yazarsanız adınız, tarih, saat, kişi sayısı ve notunuz. Amaç, masa talebinizi almak, uygunluğu kontrol etmek ve size WhatsApp veya telefonla dönüş yapmaktır. Alanlar isteğe bağlıdır. Ayrıca telefon numarası istemeyiz; mesaj kendi WhatsApp hesabınızdan gönderildiği için numaranız mesajla birlikte şubeye ulaşır.",
          "Sipariş: sepetiniz, seçtiğiniz şube, adınız, adresiniz, sipariş notunuz ve kapıda nakit ya da kartla ödeme tercihiniz. Amaç, siparişi hazırlamak, teslim etmek ve tutarı hesaplamaktır. Sitede kart numarası almayız; sitede çevrimiçi ödeme yapılmaz.",
          "İletişim: telefon veya WhatsApp ile yazdığınızda numaranız ve mesajınız, talebinizi yanıtlamak için işlenir.",
          "Konum: yalnızca siz konum seçeneğini açar ve tarayıcınız izin verirse konumunuz alınır. Adres alanını doldurmak veya sipariş mesajına harita bağlantısı eklemek için kullanılır.",
        ],
      },
      {
        h: "Toplama yöntemi ve hukuki sebep",
        p: [
          "Veriler; site formlarından, WhatsApp ve telefon iletişiminden, izin verdiğiniz konum bilgisinden ve site kullanımı sırasında oluşan teknik kayıtlardan elektronik ortamda toplanır.",
          "Rezervasyon ve sipariş verileri, sözleşmenin kurulması ve ifası için gerekli olması sebebiyle; güvenlik ve teknik kayıtlar, meşru menfaat ve hukuki yükümlülük sebebiyle; konum bilgisi, sizin başlattığınız işlem ve verdiğiniz izinle; ziyaret ölçümü, siteyi iyileştirmeye yönelik meşru menfaat sebebiyle işlenir.",
        ],
      },
      {
        h: "Veriler kimlere aktarılır?",
        p: [
          "Mesajı göndermeyi seçtiğinizde bilgileriniz WhatsApp (Meta) üzerinden seçtiğiniz şubeye iletilir; WhatsApp'ın kendi gizlilik şartları da geçerlidir.",
          "Site barındırma ve ziyaret ölçümü için Vercel, etiket yönetimi ve yapılandırıldığında analitik için Google (Tag Manager ve Analytics), gömülü harita ve yol tarifi için Google Haritalar kullanılır. Instagram, Yandex veya Google Haritalar bağlantısına tıkladığınızda ilgili siteye geçersiniz ve o sitenin şartları geçerli olur.",
          "Konumunuzu adrese çevirmek için koordinatlarınız OpenStreetMap Nominatim hizmetine gönderilir. Yetkili yönetim paneli kullanıcılarının giriş bilgileri Supabase üzerinden doğrulanır; ziyaretçi rezervasyon ve siparişleri bu panele kaydedilmez.",
          "WhatsApp, Google, Vercel, Supabase ve Nominatim gibi hizmetler verileri yurt dışında işleyebilir. Bu hizmetleri kullanmayı seçtiğinizde aktarım, hizmetin çalışması için gerekli ölçüde gerçekleşir.",
        ],
      },
      {
        h: "Cihazınızda saklananlar: çerez ve yerel depolama",
        p: [
          "Site; dil ve para birimi tercihiniz, sepetiniz, seçtiğiniz şube, ödeme tercihiniz, kur bilgisi ve indirim penceresi tercihiniz gibi bilgileri tarayıcınızın yerel depolamasında tutar. Adınız, adresiniz ve sipariş notunuz yalnızca adresi hatırlama seçeneğini işaretlerseniz bu cihazda 90 gün saklanır; işaretlemezseniz saklanmaz. Oturum depolamasında indirim penceresinin gösterildiği bilgisi ve varsa kampanya (UTM) bilgisi tutulabilir.",
          "Analitik ve harita hizmetleri kendi çerezlerini kullanabilir. Yetkili yönetim paneline girişte oturum çerezi kullanılır. Tarayıcı ayarlarından bu sitenin verilerini silerek yerel kayıtları kaldırabilirsiniz; sildiğinizde sepetiniz ve kayıtlı adresiniz de silinir.",
        ],
      },
      {
        h: "Saklama",
        p: [
          "Rezervasyon ve sipariş formları bu sitenin veritabanına kaydedilmez. Bilgiler, göndermeyi seçtiğiniz WhatsApp mesajında ve cihazınızın yerel depolamasında kalır. Şube, rezervasyon veya siparişin takibi için WhatsApp görüşmesini saklayabilir; silme talebinizi şubeye iletebilirsiniz.",
          "Teknik güvenlik kayıtları, güvenlik ve hata ayıklama için gerekli süre boyunca tutulur.",
        ],
      },
      {
        h: "Haklarınız",
        p: [
          "KVKK'nın 11. maddesi uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini isteme, şartları oluşmuşsa silinmesini veya yok edilmesini isteme, düzeltme ve silme işlemlerinin aktarıldığı üçüncü kişilere bildirilmesini isteme, otomatik sistemlerle analiz sonucu aleyhinize bir sonuç çıkmasına itiraz etme ve zarara uğramanız hâlinde zararın giderilmesini talep etme haklarına sahipsiniz.",
          "Taleplerinizi yukarıdaki şube telefonlarından, WhatsApp üzerinden veya şubeye gelerek iletebilirsiniz. Talebinizi doğrulamak için kimliğinizi teyit edecek bilgi isteyebiliriz.",
        ],
      },
      {
        h: "Diğer hususlar",
        p: [
          "Not alanlarına sağlık bilgisi gibi gerekli olmayan hassas verilerinizi yazmayın. Rezervasyon ve sipariş için gerekli olandan fazlasını paylaşmanız gerekmez.",
          "Bu metin değişirse güncel hâli bu sayfada yayımlanır.",
        ],
      },
    ],
  },
  en: {
    title: "KVKK Privacy Notice",
    intro: "This notice explains how your personal data is processed when you use ulasbalikcilik.com, book a table or order on WhatsApp, and contact our branches.",
    updatedLabel: "Last updated",
    controllerHeading: "Data controller and contact",
    controllerIntro: "The business operating on this site under the name Ulaş Balıkçılık is the data controller for the processing described in this notice. You can reach us at the branch addresses and phone numbers below.",
    turkishPrevails: "This is a translation. The Turkish text is the operative text; if this translation and the Turkish text differ, the Turkish text prevails.",
    turkishLinkLabel: "Read the Turkish text",
    formNotice: "Your details reach the branch in the WhatsApp message you choose to send; they are not stored in this site's database. Details in the",
    formNoticeLink: "KVKK / Privacy notice",
    footerLabel: "KVKK / Privacy",
    sections: [
      {
        h: "What data is processed, and why?",
        p: [
          "Reservations: the branch you choose and, if you write them, your name, date, time, party size and note. The purpose is to take your table request, check availability and reply on WhatsApp or by phone. The fields are optional. We do not ask for a phone number separately; because the message is sent from your own WhatsApp account, your number reaches the branch with the message.",
          "Orders: your basket, the branch you choose, your name, address, order note and your cash or card at the door preference. The purpose is to prepare and deliver the order and calculate the amount. We do not collect card numbers on this site, and there is no online payment on the site.",
          "Contact: when you call or write on WhatsApp, your number and message are processed to answer your request.",
          "Location: your location is taken only if you switch the location option on and your browser gives permission. It is used to fill the address field or add a map link to the order message.",
        ],
      },
      {
        h: "How data is collected and the legal basis",
        p: [
          "Data is collected electronically from site forms, WhatsApp and phone contact, the location you permit, and technical records created while using the site.",
          "Reservation and order data is processed because it is necessary to set up and perform the contract; security and technical records on the basis of legitimate interest and legal obligation; location through the action you start and the permission you give; visit measurement on the basis of our legitimate interest in improving the site.",
        ],
      },
      {
        h: "Who is data shared with?",
        p: [
          "When you choose to send the message, your details are delivered through WhatsApp (Meta) to the branch you chose; WhatsApp's own privacy terms also apply.",
          "Vercel is used for site hosting and visit measurement, Google (Tag Manager and Analytics, when configured) for tag management and analytics, and Google Maps for the embedded map and directions. When you tap an Instagram, Yandex or Google Maps link you move to that site and its terms apply.",
          "To turn your location into an address, your coordinates are sent to the OpenStreetMap Nominatim service. Sign-in details of authorized admin panel users are verified through Supabase; visitor reservations and orders are not stored in that panel.",
          "Services such as WhatsApp, Google, Vercel, Supabase and Nominatim may process data outside Türkiye. When you choose to use these services, the transfer happens to the extent needed for the service to work.",
        ],
      },
      {
        h: "Stored on your device: cookies and local storage",
        p: [
          "The site keeps your language and currency choice, basket, chosen branch, payment preference, exchange rate data and your offer popup choice in your browser's local storage. Your name, address and order note are kept on this device for 90 days only if you tick the remember-address option; otherwise they are not stored. Session storage may hold the fact that the offer popup was shown and, where present, campaign (UTM) values.",
          "Analytics and map services may use their own cookies. Signing in to the authorized admin panel uses a session cookie. You can remove the local records by clearing this site's data in your browser settings; doing so also deletes your basket and saved address.",
        ],
      },
      {
        h: "Retention",
        p: [
          "Reservation and order forms are not stored in this site's database. The details stay in the WhatsApp message you choose to send and in your device's local storage. The branch may keep the WhatsApp conversation to follow up the reservation or order; you can ask the branch to delete it.",
          "Technical security records are kept for as long as needed for security and troubleshooting.",
        ],
      },
      {
        h: "Your rights",
        p: [
          "Under Article 11 of the KVKK you have the right to learn whether your personal data is processed, request information if it is, learn the purpose of processing and whether it is used in line with that purpose, know the third parties in Türkiye or abroad to whom it is transferred, ask for correction if it is incomplete or wrong, ask for deletion or destruction where the conditions are met, ask for correction and deletion to be notified to the third parties it was transferred to, object to an unfavourable result from analysis by automated systems, and claim compensation if you suffer damage.",
          "You can send requests through the branch phone numbers above, on WhatsApp, or in person at a branch. We may ask for information to verify your identity.",
        ],
      },
      {
        h: "Other points",
        p: [
          "Do not write sensitive data you do not need to share, such as health information, in the note fields. You never need to share more than the reservation or order requires.",
          "If this notice changes, the current version is published on this page.",
        ],
      },
    ],
  },
  ar: {
    title: "إشعار الخصوصية KVKK",
    intro: "يوضح هذا الإشعار كيفية معالجة بياناتك الشخصية عند استخدام موقع ulasbalikcilik.com، وحجز طاولة أو الطلب عبر واتساب، والتواصل مع فروعنا.",
    updatedLabel: "آخر تحديث",
    controllerHeading: "المسؤول عن البيانات والتواصل",
    controllerIntro: "المنشأة التي تعمل في هذا الموقع باسم Ulaş Balıkçılık هي المسؤولة عن البيانات في المعالجات الموصوفة في هذا الإشعار. يمكنك الوصول إلينا عبر عناوين الفروع وأرقام الهواتف أدناه.",
    turkishPrevails: "هذه ترجمة. النص التركي هو النص المعتمد؛ وإذا اختلفت هذه الترجمة عن النص التركي، يسود النص التركي.",
    turkishLinkLabel: "اقرأ النص التركي",
    formNotice: "تصل بياناتك إلى الفرع في رسالة واتساب التي تختار إرسالها؛ ولا تُحفظ في قاعدة بيانات هذا الموقع. التفاصيل في",
    formNoticeLink: "إشعار KVKK / الخصوصية",
    footerLabel: "KVKK / الخصوصية",
    sections: [
      {
        h: "ما البيانات التي تُعالج ولماذا؟",
        p: [
          "الحجز: الفرع الذي تختاره، وإذا كتبتها، اسمك والتاريخ والوقت وعدد الأشخاص وملاحظتك. الغرض هو استلام طلب الطاولة والتحقق من التوفر والرد عبر واتساب أو الهاتف. الحقول اختيارية. لا نطلب رقم هاتف بشكل منفصل؛ لأن الرسالة تُرسل من حساب واتساب الخاص بك، يصل رقمك إلى الفرع مع الرسالة.",
          "الطلب: سلتك والفرع الذي تختاره واسمك وعنوانك وملاحظة الطلب وتفضيلك الدفع نقداً أو بالبطاقة عند الباب. الغرض هو تحضير الطلب وتوصيله وحساب المبلغ. لا نجمع أرقام البطاقات في هذا الموقع، ولا يوجد دفع إلكتروني في الموقع.",
          "التواصل: عندما تتصل أو تكتب عبر واتساب، يُعالج رقمك ورسالتك للرد على طلبك.",
          "الموقع: لا يؤخذ موقعك إلا إذا فعّلت خيار الموقع وسمح متصفحك بذلك. ويُستخدم لملء حقل العنوان أو إضافة رابط خريطة إلى رسالة الطلب.",
        ],
      },
      {
        h: "طريقة الجمع والأساس القانوني",
        p: [
          "تُجمع البيانات إلكترونياً من نماذج الموقع، والتواصل عبر واتساب والهاتف، والموقع الذي تسمح به، والسجلات التقنية الناتجة عن استخدام الموقع.",
          "تُعالج بيانات الحجز والطلب لأنها ضرورية لإنشاء العقد وتنفيذه؛ وسجلات الأمن والسجلات التقنية على أساس المصلحة المشروعة والالتزام القانوني؛ والموقع عبر الإجراء الذي تبدأه والإذن الذي تمنحه؛ وقياس الزيارات على أساس مصلحتنا المشروعة في تحسين الموقع.",
        ],
      },
      {
        h: "مع من تُشارك البيانات؟",
        p: [
          "عندما تختار إرسال الرسالة، تصل بياناتك عبر واتساب (Meta) إلى الفرع الذي اخترته؛ وتنطبق أيضاً شروط خصوصية واتساب.",
          "يُستخدم Vercel لاستضافة الموقع وقياس الزيارات، وGoogle (Tag Manager وAnalytics عند إعداده) لإدارة العلامات والتحليلات، وخرائط Google للخريطة المضمّنة والاتجاهات. وعند الضغط على رابط Instagram أو Yandex أو خرائط Google تنتقل إلى ذلك الموقع وتنطبق شروطه.",
          "لتحويل موقعك إلى عنوان، تُرسل إحداثياتك إلى خدمة OpenStreetMap Nominatim. ويُتحقق من بيانات دخول مستخدمي لوحة الإدارة المخوّلين عبر Supabase؛ ولا تُحفظ حجوزات الزوار وطلباتهم في تلك اللوحة.",
          "قد تعالج خدمات مثل واتساب وGoogle وVercel وSupabase وNominatim البيانات خارج تركيا. وعند اختيارك استخدام هذه الخدمات، يتم النقل بالقدر اللازم لعمل الخدمة.",
        ],
      },
      {
        h: "ما يُحفظ على جهازك: ملفات تعريف الارتباط والتخزين المحلي",
        p: [
          "يحفظ الموقع اختيارك للغة والعملة، وسلتك، والفرع المختار، وتفضيل الدفع، وبيانات أسعار الصرف، واختيارك بشأن نافذة العرض في التخزين المحلي لمتصفحك. ولا يُحفظ اسمك وعنوانك وملاحظة الطلب على هذا الجهاز لمدة 90 يوماً إلا إذا فعّلت خيار تذكّر العنوان؛ وإلا فلا يُحفظ. وقد يحفظ تخزين الجلسة معلومة عرض نافذة العرض وقيم الحملة (UTM) إن وجدت.",
          "قد تستخدم خدمات التحليلات والخرائط ملفات تعريف الارتباط الخاصة بها. ويستخدم الدخول إلى لوحة الإدارة المخوّلة ملف تعريف ارتباط للجلسة. يمكنك إزالة السجلات المحلية بمسح بيانات هذا الموقع من إعدادات المتصفح؛ وبذلك تُحذف أيضاً سلتك وعنوانك المحفوظ.",
        ],
      },
      {
        h: "الاحتفاظ",
        p: [
          "لا تُحفظ نماذج الحجز والطلب في قاعدة بيانات هذا الموقع. تبقى البيانات في رسالة واتساب التي تختار إرسالها وفي التخزين المحلي لجهازك. وقد يحتفظ الفرع بمحادثة واتساب لمتابعة الحجز أو الطلب؛ ويمكنك أن تطلب من الفرع حذفها.",
          "تُحفظ سجلات الأمن التقنية للمدة اللازمة للأمن واستكشاف الأخطاء.",
        ],
      },
      {
        h: "حقوقك",
        p: [
          "بموجب المادة 11 من قانون KVKK، لك الحق في معرفة ما إذا كانت بياناتك الشخصية تُعالج، وطلب معلومات إن كانت تُعالج، ومعرفة غرض المعالجة وما إذا كانت تُستخدم وفقاً له، ومعرفة الأطراف الثالثة داخل تركيا أو خارجها التي نُقلت إليها، وطلب التصحيح إن كانت ناقصة أو خاطئة، وطلب الحذف أو الإتلاف عند توفر الشروط، وطلب إبلاغ التصحيح والحذف إلى الأطراف الثالثة التي نُقلت إليها، والاعتراض على نتيجة سلبية من التحليل بالأنظمة الآلية، والمطالبة بالتعويض إذا لحق بك ضرر.",
          "يمكنك إرسال الطلبات عبر أرقام هواتف الفروع أعلاه، أو عبر واتساب، أو شخصياً في أحد الفروع. وقد نطلب معلومات للتحقق من هويتك.",
        ],
      },
      {
        h: "نقاط أخرى",
        p: [
          "لا تكتب في حقول الملاحظات بيانات حساسة لا تحتاج إلى مشاركتها، مثل المعلومات الصحية. لا تحتاج أبداً إلى مشاركة أكثر مما يتطلبه الحجز أو الطلب.",
          "إذا تغيّر هذا الإشعار، تُنشر النسخة الحالية في هذه الصفحة.",
        ],
      },
    ],
  },
  ru: {
    title: "Уведомление о конфиденциальности KVKK",
    intro: "Это уведомление объясняет, как обрабатываются ваши персональные данные при использовании сайта ulasbalikcilik.com, бронировании столика или заказе в WhatsApp и обращении в наши филиалы.",
    updatedLabel: "Последнее обновление",
    controllerHeading: "Оператор данных и контакты",
    controllerIntro: "Предприятие, работающее на этом сайте под названием Ulaş Balıkçılık, является оператором данных для обработки, описанной в этом уведомлении. Связаться с нами можно по адресам и телефонам филиалов ниже.",
    turkishPrevails: "Это перевод. Действующим является турецкий текст; если этот перевод и турецкий текст различаются, преобладает турецкий текст.",
    turkishLinkLabel: "Читать турецкий текст",
    formNotice: "Ваши данные попадут в филиал в сообщении WhatsApp, которое вы решите отправить; в базе данных этого сайта они не хранятся. Подробности в",
    formNoticeLink: "уведомлении KVKK / о конфиденциальности",
    footerLabel: "KVKK / Конфиденциальность",
    sections: [
      {
        h: "Какие данные обрабатываются и зачем?",
        p: [
          "Бронирование: выбранный филиал и, если вы их укажете, ваше имя, дата, время, число гостей и примечание. Цель: принять запрос на столик, проверить наличие и ответить в WhatsApp или по телефону. Поля необязательны. Отдельно номер телефона мы не запрашиваем; сообщение отправляется с вашего аккаунта WhatsApp, поэтому ваш номер поступает в филиал вместе с сообщением.",
          "Заказ: ваша корзина, выбранный филиал, имя, адрес, примечание к заказу и предпочтение оплаты наличными или картой у двери. Цель: приготовить и доставить заказ и рассчитать сумму. Номера карт на этом сайте мы не собираем, онлайн-оплаты на сайте нет.",
          "Обращения: когда вы звоните или пишете в WhatsApp, ваш номер и сообщение обрабатываются, чтобы ответить на ваш запрос.",
          "Геолокация: ваше местоположение берётся только если вы включите опцию геолокации и браузер даст разрешение. Оно используется, чтобы заполнить поле адреса или добавить ссылку на карту в сообщение заказа.",
        ],
      },
      {
        h: "Способ сбора и правовое основание",
        p: [
          "Данные собираются в электронном виде из форм сайта, обращений в WhatsApp и по телефону, разрешённой вами геолокации и технических записей, возникающих при использовании сайта.",
          "Данные бронирования и заказа обрабатываются, поскольку это необходимо для заключения и исполнения договора; записи безопасности и технические записи на основании законного интереса и правовой обязанности; геолокация через действие, которое вы начинаете, и разрешение, которое вы даёте; измерение посещений на основании нашего законного интереса в улучшении сайта.",
        ],
      },
      {
        h: "Кому передаются данные?",
        p: [
          "Когда вы решаете отправить сообщение, ваши данные доставляются через WhatsApp (Meta) в выбранный вами филиал; также действуют собственные условия конфиденциальности WhatsApp.",
          "Vercel используется для размещения сайта и измерения посещений, Google (Tag Manager и Analytics, когда настроен) для управления тегами и аналитики, а Google Maps для встроенной карты и маршрутов. Когда вы нажимаете ссылку Instagram, Yandex или Google Maps, вы переходите на тот сайт и действуют его условия.",
          "Чтобы превратить ваше местоположение в адрес, ваши координаты отправляются в службу OpenStreetMap Nominatim. Данные входа авторизованных пользователей панели управления проверяются через Supabase; бронирования и заказы посетителей в этой панели не хранятся.",
          "Такие службы, как WhatsApp, Google, Vercel, Supabase и Nominatim, могут обрабатывать данные за пределами Турции. Когда вы выбираете использование этих служб, передача происходит в объёме, необходимом для работы службы.",
        ],
      },
      {
        h: "Хранение на вашем устройстве: cookie и локальное хранилище",
        p: [
          "Сайт хранит в локальном хранилище браузера ваш выбор языка и валюты, корзину, выбранный филиал, предпочтение оплаты, данные о курсах валют и ваш выбор по всплывающему окну предложения. Ваши имя, адрес и примечание к заказу хранятся на этом устройстве 90 дней только если вы отметите опцию запоминания адреса; иначе они не хранятся. В хранилище сессии может храниться факт показа всплывающего окна и, при наличии, значения кампании (UTM).",
          "Службы аналитики и карт могут использовать собственные cookie. Вход в авторизованную панель управления использует сессионный cookie. Вы можете удалить локальные записи, очистив данные этого сайта в настройках браузера; при этом также удалятся ваша корзина и сохранённый адрес.",
        ],
      },
      {
        h: "Срок хранения",
        p: [
          "Формы бронирования и заказа не хранятся в базе данных этого сайта. Данные остаются в сообщении WhatsApp, которое вы решите отправить, и в локальном хранилище вашего устройства. Филиал может хранить переписку WhatsApp для сопровождения бронирования или заказа; вы можете попросить филиал удалить её.",
          "Технические записи безопасности хранятся столько, сколько нужно для безопасности и устранения неполадок.",
        ],
      },
      {
        h: "Ваши права",
        p: [
          "Согласно статье 11 KVKK вы вправе узнать, обрабатываются ли ваши персональные данные, запросить информацию, если обрабатываются, узнать цель обработки и используется ли она в соответствии с этой целью, знать третьих лиц в Турции или за рубежом, которым они переданы, просить исправления, если они неполны или неверны, просить удаления или уничтожения при наличии условий, просить уведомления об исправлении и удалении третьих лиц, которым они были переданы, возражать против неблагоприятного результата анализа автоматизированными системами и требовать возмещения, если вы понесли ущерб.",
          "Запросы можно отправлять по телефонам филиалов выше, в WhatsApp или лично в филиале. Мы можем запросить информацию для проверки вашей личности.",
        ],
      },
      {
        h: "Прочее",
        p: [
          "Не пишите в полях примечаний чувствительные данные, которыми не нужно делиться, например сведения о здоровье. Вам никогда не нужно делиться большим, чем требует бронирование или заказ.",
          "Если это уведомление изменится, текущая версия публикуется на этой странице.",
        ],
      },
    ],
  },
  fa: {
    title: "اطلاعیه حریم خصوصی KVKK",
    intro: "این اطلاعیه توضیح می‌دهد هنگام استفاده از سایت ulasbalikcilik.com، رزرو میز یا سفارش در واتس‌اپ و تماس با شعبه‌های ما، داده‌های شخصی شما چگونه پردازش می‌شود.",
    updatedLabel: "آخرین به‌روزرسانی",
    controllerHeading: "مسئول داده و تماس",
    controllerIntro: "کسب‌وکاری که در این سایت با نام Ulaş Balıkçılık فعالیت می‌کند، مسئول داده برای پردازش‌های شرح‌داده‌شده در این اطلاعیه است. می‌توانید از طریق نشانی و شماره تلفن شعبه‌های زیر با ما تماس بگیرید.",
    turkishPrevails: "این یک ترجمه است. متن ترکی متن معتبر است؛ اگر این ترجمه و متن ترکی تفاوت داشته باشند، متن ترکی ملاک است.",
    turkishLinkLabel: "متن ترکی را بخوانید",
    formNotice: "اطلاعات شما در پیام واتس‌اپی که انتخاب می‌کنید بفرستید به شعبه می‌رسد؛ در پایگاه داده این سایت ذخیره نمی‌شود. جزئیات در",
    formNoticeLink: "اطلاعیه KVKK / حریم خصوصی",
    footerLabel: "KVKK / حریم خصوصی",
    sections: [
      {
        h: "چه داده‌هایی و چرا پردازش می‌شود؟",
        p: [
          "رزرو: شعبه‌ای که انتخاب می‌کنید و اگر بنویسید، نام، تاریخ، ساعت، تعداد نفرات و یادداشت شما. هدف، دریافت درخواست میز، بررسی موجود بودن و پاسخ در واتس‌اپ یا تلفن است. فیلدها اختیاری است. شماره تلفن را جداگانه نمی‌خواهیم؛ چون پیام از حساب واتس‌اپ خودتان فرستاده می‌شود، شماره شما همراه پیام به شعبه می‌رسد.",
          "سفارش: سبد شما، شعبه انتخابی، نام، نشانی، یادداشت سفارش و ترجیح پرداخت نقدی یا کارتی دم در. هدف، آماده‌سازی و تحویل سفارش و محاسبه مبلغ است. در این سایت شماره کارت نمی‌گیریم و پرداخت آنلاین در سایت وجود ندارد.",
          "تماس: وقتی تماس می‌گیرید یا در واتس‌اپ می‌نویسید، شماره و پیام شما برای پاسخ به درخواستتان پردازش می‌شود.",
          "موقعیت: موقعیت شما فقط وقتی گرفته می‌شود که گزینه موقعیت را روشن کنید و مرورگر اجازه دهد. برای پر کردن فیلد نشانی یا افزودن پیوند نقشه به پیام سفارش استفاده می‌شود.",
        ],
      },
      {
        h: "روش جمع‌آوری و مبنای قانونی",
        p: [
          "داده‌ها به‌صورت الکترونیکی از فرم‌های سایت، تماس واتس‌اپ و تلفن، موقعیتی که اجازه می‌دهید و سوابق فنی ایجادشده هنگام استفاده از سایت جمع‌آوری می‌شود.",
          "داده‌های رزرو و سفارش چون برای ایجاد و اجرای قرارداد لازم است پردازش می‌شود؛ سوابق امنیتی و فنی بر مبنای منفعت مشروع و تعهد قانونی؛ موقعیت از طریق اقدامی که شما آغاز می‌کنید و اجازه‌ای که می‌دهید؛ و سنجش بازدید بر مبنای منفعت مشروع ما در بهبود سایت.",
        ],
      },
      {
        h: "داده‌ها با چه کسانی به اشتراک گذاشته می‌شود؟",
        p: [
          "وقتی انتخاب می‌کنید پیام را بفرستید، اطلاعات شما از طریق واتس‌اپ (Meta) به شعبه انتخابی می‌رسد؛ شرایط حریم خصوصی خود واتس‌اپ نیز اعمال می‌شود.",
          "از Vercel برای میزبانی سایت و سنجش بازدید، از Google (Tag Manager و Analytics در صورت پیکربندی) برای مدیریت برچسب و تحلیل، و از Google Maps برای نقشه جاسازی‌شده و مسیریابی استفاده می‌شود. وقتی روی پیوند Instagram یا Yandex یا Google Maps ضربه می‌زنید به آن سایت می‌روید و شرایط آن اعمال می‌شود.",
          "برای تبدیل موقعیت شما به نشانی، مختصات شما به سرویس OpenStreetMap Nominatim فرستاده می‌شود. اطلاعات ورود کاربران مجاز پنل مدیریت از طریق Supabase بررسی می‌شود؛ رزرو و سفارش بازدیدکنندگان در آن پنل ذخیره نمی‌شود.",
          "سرویس‌هایی مانند واتس‌اپ، Google، Vercel، Supabase و Nominatim ممکن است داده‌ها را خارج از ترکیه پردازش کنند. وقتی استفاده از این سرویس‌ها را انتخاب می‌کنید، انتقال به اندازه لازم برای کار سرویس انجام می‌شود.",
        ],
      },
      {
        h: "ذخیره روی دستگاه شما: کوکی و ذخیره‌سازی محلی",
        p: [
          "سایت انتخاب زبان و ارز، سبد، شعبه انتخابی، ترجیح پرداخت، داده نرخ ارز و انتخاب شما درباره پنجره پیشنهاد را در ذخیره‌سازی محلی مرورگر نگه می‌دارد. نام، نشانی و یادداشت سفارش شما فقط اگر گزینه به‌خاطر سپردن نشانی را فعال کنید ۹۰ روز روی این دستگاه نگه داشته می‌شود؛ در غیر این صورت ذخیره نمی‌شود. در ذخیره‌سازی نشست ممکن است نمایش پنجره پیشنهاد و در صورت وجود، مقادیر کمپین (UTM) نگه داشته شود.",
          "سرویس‌های تحلیل و نقشه ممکن است از کوکی‌های خودشان استفاده کنند. ورود به پنل مدیریت مجاز از کوکی نشست استفاده می‌کند. می‌توانید با پاک کردن داده‌های این سایت در تنظیمات مرورگر، سوابق محلی را حذف کنید؛ با این کار سبد و نشانی ذخیره‌شده شما هم حذف می‌شود.",
        ],
      },
      {
        h: "نگهداری",
        p: [
          "فرم‌های رزرو و سفارش در پایگاه داده این سایت ذخیره نمی‌شود. اطلاعات در پیام واتس‌اپی که انتخاب می‌کنید بفرستید و در ذخیره‌سازی محلی دستگاه شما می‌ماند. شعبه ممکن است گفت‌وگوی واتس‌اپ را برای پیگیری رزرو یا سفارش نگه دارد؛ می‌توانید از شعبه بخواهید آن را حذف کند.",
          "سوابق امنیتی فنی به اندازه لازم برای امنیت و رفع اشکال نگه داشته می‌شود.",
        ],
      },
      {
        h: "حقوق شما",
        p: [
          "طبق ماده ۱۱ KVKK حق دارید بدانید داده‌های شخصی شما پردازش می‌شود یا نه، اگر پردازش می‌شود اطلاعات بخواهید، هدف پردازش و استفاده مطابق آن هدف را بدانید، اشخاص ثالث داخل یا خارج ترکیه را که داده به آن‌ها منتقل شده بشناسید، اگر ناقص یا نادرست است اصلاح بخواهید، در صورت وجود شرایط حذف یا نابودی بخواهید، بخواهید اصلاح و حذف به اشخاص ثالث منتقل‌شده اطلاع داده شود، به نتیجه نامطلوب تحلیل با سامانه‌های خودکار اعتراض کنید و اگر زیان دیده‌اید جبران بخواهید.",
          "می‌توانید درخواست‌ها را از طریق شماره تلفن شعبه‌های بالا، واتس‌اپ یا حضوری در شعبه بفرستید. ممکن است برای تأیید هویت شما اطلاعاتی بخواهیم.",
        ],
      },
      {
        h: "نکات دیگر",
        p: [
          "در فیلدهای یادداشت داده‌های حساسی را که لازم نیست به اشتراک بگذارید، مانند اطلاعات سلامت، ننویسید. هرگز لازم نیست بیش از آنچه رزرو یا سفارش نیاز دارد به اشتراک بگذارید.",
          "اگر این اطلاعیه تغییر کند، نسخه جاری در این صفحه منتشر می‌شود.",
        ],
      },
    ],
  },
  fr: {
    title: "Avis de confidentialité KVKK",
    intro: "Cet avis explique comment vos données personnelles sont traitées lorsque vous utilisez ulasbalikcilik.com, réservez une table ou commandez sur WhatsApp, et contactez nos succursales.",
    updatedLabel: "Dernière mise à jour",
    controllerHeading: "Responsable du traitement et contact",
    controllerIntro: "L'entreprise qui exerce sur ce site sous le nom Ulaş Balıkçılık est responsable du traitement décrit dans cet avis. Vous pouvez nous joindre aux adresses et numéros de téléphone des succursales ci-dessous.",
    turkishPrevails: "Ceci est une traduction. Le texte turc fait foi ; en cas de différence entre cette traduction et le texte turc, le texte turc prévaut.",
    turkishLinkLabel: "Lire le texte turc",
    formNotice: "Vos informations parviennent à la succursale dans le message WhatsApp que vous choisissez d'envoyer ; elles ne sont pas stockées dans la base de données de ce site. Détails dans l'",
    formNoticeLink: "avis KVKK / confidentialité",
    footerLabel: "KVKK / Confidentialité",
    sections: [
      {
        h: "Quelles données sont traitées, et pourquoi ?",
        p: [
          "Réservations : la succursale choisie et, si vous les écrivez, votre nom, la date, l'heure, le nombre de convives et votre note. Le but est de recevoir votre demande de table, vérifier la disponibilité et répondre sur WhatsApp ou par téléphone. Les champs sont facultatifs. Nous ne demandons pas de numéro de téléphone séparément ; le message étant envoyé depuis votre propre compte WhatsApp, votre numéro parvient à la succursale avec le message.",
          "Commandes : votre panier, la succursale choisie, votre nom, adresse, note de commande et votre préférence espèces ou carte à la porte. Le but est de préparer et livrer la commande et calculer le montant. Nous ne collectons pas de numéros de carte sur ce site et il n'y a pas de paiement en ligne sur le site.",
          "Contact : lorsque vous appelez ou écrivez sur WhatsApp, votre numéro et votre message sont traités pour répondre à votre demande.",
          "Position : votre position n'est prise que si vous activez l'option de position et que votre navigateur donne l'autorisation. Elle sert à remplir le champ d'adresse ou à ajouter un lien de carte au message de commande.",
        ],
      },
      {
        h: "Mode de collecte et base légale",
        p: [
          "Les données sont collectées par voie électronique depuis les formulaires du site, les contacts WhatsApp et téléphoniques, la position que vous autorisez et les enregistrements techniques créés lors de l'utilisation du site.",
          "Les données de réservation et de commande sont traitées parce qu'elles sont nécessaires à la conclusion et à l'exécution du contrat ; les enregistrements de sécurité et techniques sur la base de l'intérêt légitime et de l'obligation légale ; la position par l'action que vous lancez et l'autorisation que vous donnez ; la mesure d'audience sur la base de notre intérêt légitime à améliorer le site.",
        ],
      },
      {
        h: "Avec qui les données sont-elles partagées ?",
        p: [
          "Lorsque vous choisissez d'envoyer le message, vos informations sont transmises par WhatsApp (Meta) à la succursale choisie ; les conditions de confidentialité propres à WhatsApp s'appliquent aussi.",
          "Vercel est utilisé pour l'hébergement du site et la mesure d'audience, Google (Tag Manager et Analytics, lorsqu'ils sont configurés) pour la gestion des balises et l'analyse, et Google Maps pour la carte intégrée et les itinéraires. Lorsque vous touchez un lien Instagram, Yandex ou Google Maps, vous passez sur ce site et ses conditions s'appliquent.",
          "Pour transformer votre position en adresse, vos coordonnées sont envoyées au service OpenStreetMap Nominatim. Les identifiants des utilisateurs autorisés du panneau d'administration sont vérifiés via Supabase ; les réservations et commandes des visiteurs ne sont pas stockées dans ce panneau.",
          "Des services comme WhatsApp, Google, Vercel, Supabase et Nominatim peuvent traiter des données en dehors de la Türkiye. Lorsque vous choisissez d'utiliser ces services, le transfert a lieu dans la mesure nécessaire au fonctionnement du service.",
        ],
      },
      {
        h: "Stocké sur votre appareil : cookies et stockage local",
        p: [
          "Le site conserve dans le stockage local de votre navigateur votre choix de langue et de devise, votre panier, la succursale choisie, votre préférence de paiement, les taux de change et votre choix concernant la fenêtre d'offre. Votre nom, adresse et note de commande ne sont gardés sur cet appareil pendant 90 jours que si vous cochez l'option de mémorisation de l'adresse ; sinon ils ne sont pas stockés. Le stockage de session peut conserver le fait que la fenêtre d'offre a été affichée et, le cas échéant, les valeurs de campagne (UTM).",
          "Les services d'analyse et de carte peuvent utiliser leurs propres cookies. La connexion au panneau d'administration autorisé utilise un cookie de session. Vous pouvez supprimer les enregistrements locaux en effaçant les données de ce site dans les réglages de votre navigateur ; cela supprime aussi votre panier et votre adresse enregistrée.",
        ],
      },
      {
        h: "Conservation",
        p: [
          "Les formulaires de réservation et de commande ne sont pas stockés dans la base de données de ce site. Les informations restent dans le message WhatsApp que vous choisissez d'envoyer et dans le stockage local de votre appareil. La succursale peut conserver la conversation WhatsApp pour suivre la réservation ou la commande ; vous pouvez lui demander de la supprimer.",
          "Les enregistrements techniques de sécurité sont conservés le temps nécessaire à la sécurité et au dépannage.",
        ],
      },
      {
        h: "Vos droits",
        p: [
          "Selon l'article 11 de la KVKK, vous avez le droit de savoir si vos données personnelles sont traitées, de demander des informations si elles le sont, de connaître le but du traitement et si elles sont utilisées conformément à ce but, de connaître les tiers en Türkiye ou à l'étranger auxquels elles sont transférées, de demander leur correction si elles sont incomplètes ou fausses, de demander leur suppression ou destruction lorsque les conditions sont réunies, de demander que la correction et la suppression soient notifiées aux tiers auxquels elles ont été transférées, de vous opposer à un résultat défavorable d'une analyse par des systèmes automatisés et de demander réparation si vous subissez un dommage.",
          "Vous pouvez envoyer vos demandes aux numéros de téléphone des succursales ci-dessus, sur WhatsApp ou en personne dans une succursale. Nous pouvons demander des informations pour vérifier votre identité.",
        ],
      },
      {
        h: "Autres points",
        p: [
          "N'écrivez pas dans les champs de note de données sensibles que vous n'avez pas besoin de partager, comme des informations de santé. Vous n'avez jamais à partager plus que ce que la réservation ou la commande exige.",
          "Si cet avis change, la version en vigueur est publiée sur cette page.",
        ],
      },
    ],
  },
  de: {
    title: "KVKK-Datenschutzhinweis",
    intro: "Dieser Hinweis erklärt, wie Ihre personenbezogenen Daten verarbeitet werden, wenn Sie ulasbalikcilik.com nutzen, einen Tisch reservieren oder per WhatsApp bestellen und unsere Filialen kontaktieren.",
    updatedLabel: "Zuletzt aktualisiert",
    controllerHeading: "Verantwortlicher und Kontakt",
    controllerIntro: "Das Unternehmen, das auf dieser Website unter dem Namen Ulaş Balıkçılık tätig ist, ist Verantwortlicher für die in diesem Hinweis beschriebene Verarbeitung. Sie erreichen uns unter den untenstehenden Filialadressen und Telefonnummern.",
    turkishPrevails: "Dies ist eine Übersetzung. Der türkische Text ist der maßgebliche Text; bei Abweichungen zwischen dieser Übersetzung und dem türkischen Text geht der türkische Text vor.",
    turkishLinkLabel: "Türkischen Text lesen",
    formNotice: "Ihre Angaben erreichen die Filiale in der WhatsApp-Nachricht, die Sie zu senden wählen; sie werden nicht in der Datenbank dieser Website gespeichert. Einzelheiten im",
    formNoticeLink: "KVKK- / Datenschutzhinweis",
    footerLabel: "KVKK / Datenschutz",
    sections: [
      {
        h: "Welche Daten werden verarbeitet, und warum?",
        p: [
          "Reservierungen: die gewählte Filiale und, wenn Sie sie eintragen, Ihr Name, Datum, Uhrzeit, Gästeanzahl und Ihre Notiz. Zweck ist, Ihre Tischanfrage entgegenzunehmen, die Verfügbarkeit zu prüfen und per WhatsApp oder Telefon zu antworten. Die Felder sind freiwillig. Eine Telefonnummer fragen wir nicht gesondert ab; da die Nachricht von Ihrem eigenen WhatsApp-Konto gesendet wird, erreicht Ihre Nummer die Filiale mit der Nachricht.",
          "Bestellungen: Ihr Korb, die gewählte Filiale, Ihr Name, Ihre Adresse, Bestellnotiz und Ihre Vorliebe Bar oder Karte an der Tür. Zweck ist, die Bestellung zuzubereiten, zu liefern und den Betrag zu berechnen. Kartennummern erheben wir auf dieser Website nicht, und es gibt keine Online-Zahlung auf der Website.",
          "Kontakt: Wenn Sie anrufen oder per WhatsApp schreiben, werden Ihre Nummer und Ihre Nachricht verarbeitet, um Ihre Anfrage zu beantworten.",
          "Standort: Ihr Standort wird nur genommen, wenn Sie die Standortoption einschalten und Ihr Browser die Erlaubnis gibt. Er dient dazu, das Adressfeld zu füllen oder einen Kartenlink zur Bestellnachricht hinzuzufügen.",
        ],
      },
      {
        h: "Erhebungsweise und Rechtsgrundlage",
        p: [
          "Daten werden elektronisch aus Website-Formularen, WhatsApp- und Telefonkontakten, dem von Ihnen erlaubten Standort und technischen Aufzeichnungen bei der Nutzung der Website erhoben.",
          "Reservierungs- und Bestelldaten werden verarbeitet, weil sie für Abschluss und Erfüllung des Vertrags nötig sind; Sicherheits- und technische Aufzeichnungen auf Grundlage berechtigten Interesses und rechtlicher Pflicht; der Standort durch die von Ihnen gestartete Aktion und Ihre Erlaubnis; die Besuchsmessung auf Grundlage unseres berechtigten Interesses, die Website zu verbessern.",
        ],
      },
      {
        h: "Mit wem werden Daten geteilt?",
        p: [
          "Wenn Sie die Nachricht zu senden wählen, werden Ihre Angaben über WhatsApp (Meta) an die gewählte Filiale übermittelt; auch die eigenen Datenschutzbedingungen von WhatsApp gelten.",
          "Vercel wird für Website-Hosting und Besuchsmessung genutzt, Google (Tag Manager und Analytics, wenn konfiguriert) für Tag-Verwaltung und Analyse und Google Maps für die eingebettete Karte und Wegbeschreibungen. Wenn Sie einen Instagram-, Yandex- oder Google-Maps-Link antippen, wechseln Sie zu jener Website und deren Bedingungen gelten.",
          "Um Ihren Standort in eine Adresse zu verwandeln, werden Ihre Koordinaten an den Dienst OpenStreetMap Nominatim gesendet. Anmeldedaten autorisierter Nutzer des Verwaltungsbereichs werden über Supabase geprüft; Reservierungen und Bestellungen von Besuchern werden dort nicht gespeichert.",
          "Dienste wie WhatsApp, Google, Vercel, Supabase und Nominatim können Daten außerhalb der Türkei verarbeiten. Wenn Sie diese Dienste zu nutzen wählen, erfolgt die Übermittlung im für den Betrieb des Dienstes nötigen Umfang.",
        ],
      },
      {
        h: "Auf Ihrem Gerät gespeichert: Cookies und lokaler Speicher",
        p: [
          "Die Website behält Ihre Sprach- und Währungswahl, Ihren Korb, die gewählte Filiale, Ihre Zahlungsvorliebe, Wechselkursdaten und Ihre Wahl zum Angebotsfenster im lokalen Speicher Ihres Browsers. Ihr Name, Ihre Adresse und Bestellnotiz werden nur dann 90 Tage auf diesem Gerät behalten, wenn Sie die Option zum Merken der Adresse ankreuzen; sonst werden sie nicht gespeichert. Der Sitzungsspeicher kann festhalten, dass das Angebotsfenster gezeigt wurde, und gegebenenfalls Kampagnenwerte (UTM).",
          "Analyse- und Kartendienste können eigene Cookies nutzen. Die Anmeldung im autorisierten Verwaltungsbereich nutzt ein Sitzungs-Cookie. Sie können die lokalen Aufzeichnungen entfernen, indem Sie die Daten dieser Website in den Browser-Einstellungen löschen; dabei werden auch Ihr Korb und Ihre gespeicherte Adresse gelöscht.",
        ],
      },
      {
        h: "Aufbewahrung",
        p: [
          "Reservierungs- und Bestellformulare werden nicht in der Datenbank dieser Website gespeichert. Die Angaben bleiben in der WhatsApp-Nachricht, die Sie zu senden wählen, und im lokalen Speicher Ihres Geräts. Die Filiale kann die WhatsApp-Unterhaltung zur Nachverfolgung der Reservierung oder Bestellung aufbewahren; Sie können die Filiale um Löschung bitten.",
          "Technische Sicherheitsaufzeichnungen werden so lange aufbewahrt, wie es für Sicherheit und Fehlerbehebung nötig ist.",
        ],
      },
      {
        h: "Ihre Rechte",
        p: [
          "Nach Artikel 11 der KVKK haben Sie das Recht zu erfahren, ob Ihre personenbezogenen Daten verarbeitet werden, Auskunft zu verlangen, wenn sie es werden, den Zweck der Verarbeitung zu erfahren und ob sie diesem Zweck entsprechend genutzt werden, die Dritten in der Türkei oder im Ausland zu kennen, an die sie übermittelt werden, Berichtigung zu verlangen, wenn sie unvollständig oder falsch sind, Löschung oder Vernichtung zu verlangen, wenn die Bedingungen erfüllt sind, zu verlangen, dass Berichtigung und Löschung den Dritten mitgeteilt werden, an die sie übermittelt wurden, einem ungünstigen Ergebnis einer Analyse durch automatisierte Systeme zu widersprechen und Ersatz zu verlangen, wenn Sie Schaden erleiden.",
          "Anfragen können Sie über die obenstehenden Filialtelefonnummern, per WhatsApp oder persönlich in einer Filiale senden. Wir können Informationen zur Prüfung Ihrer Identität verlangen.",
        ],
      },
      {
        h: "Sonstiges",
        p: [
          "Schreiben Sie keine sensiblen Daten, die Sie nicht teilen müssen, etwa Gesundheitsinformationen, in die Notizfelder. Sie müssen nie mehr teilen, als Reservierung oder Bestellung erfordert.",
          "Ändert sich dieser Hinweis, wird die aktuelle Fassung auf dieser Seite veröffentlicht.",
        ],
      },
    ],
  },
  it: {
    title: "Informativa privacy KVKK",
    intro: "Questa informativa spiega come i tuoi dati personali sono trattati quando usi ulasbalikcilik.com, prenoti un tavolo o ordini su WhatsApp e contatti le nostre sedi.",
    updatedLabel: "Ultimo aggiornamento",
    controllerHeading: "Titolare del trattamento e contatti",
    controllerIntro: "L'attività che opera su questo sito con il nome Ulaş Balıkçılık è titolare del trattamento descritto in questa informativa. Puoi raggiungerci agli indirizzi e numeri di telefono delle sedi qui sotto.",
    turkishPrevails: "Questa è una traduzione. Il testo turco è il testo operativo; se questa traduzione e il testo turco differiscono, prevale il testo turco.",
    turkishLinkLabel: "Leggi il testo turco",
    formNotice: "I tuoi dati arrivano alla sede nel messaggio WhatsApp che scegli di inviare; non sono conservati nel database di questo sito. Dettagli nell'",
    formNoticeLink: "informativa KVKK / privacy",
    footerLabel: "KVKK / Privacy",
    sections: [
      {
        h: "Quali dati sono trattati, e perché?",
        p: [
          "Prenotazioni: la sede scelta e, se li scrivi, nome, data, ora, numero di ospiti e nota. Lo scopo è ricevere la richiesta del tavolo, verificare la disponibilità e rispondere su WhatsApp o per telefono. I campi sono facoltativi. Non chiediamo un numero di telefono a parte; poiché il messaggio è inviato dal tuo account WhatsApp, il tuo numero arriva alla sede con il messaggio.",
          "Ordini: il carrello, la sede scelta, nome, indirizzo, nota dell'ordine e preferenza contanti o carta alla porta. Lo scopo è preparare e consegnare l'ordine e calcolare l'importo. Su questo sito non raccogliamo numeri di carta e non c'è pagamento online sul sito.",
          "Contatti: quando chiami o scrivi su WhatsApp, numero e messaggio sono trattati per rispondere alla tua richiesta.",
          "Posizione: la tua posizione è presa solo se attivi l'opzione posizione e il browser dà il permesso. Serve a compilare il campo indirizzo o ad aggiungere un link alla mappa nel messaggio dell'ordine.",
        ],
      },
      {
        h: "Modo di raccolta e base giuridica",
        p: [
          "I dati sono raccolti in via elettronica dai moduli del sito, dai contatti WhatsApp e telefonici, dalla posizione che permetti e dai registri tecnici creati durante l'uso del sito.",
          "I dati di prenotazione e ordine sono trattati perché necessari per concludere ed eseguire il contratto; i registri di sicurezza e tecnici sulla base dell'interesse legittimo e dell'obbligo legale; la posizione tramite l'azione che avvii e il permesso che dai; la misurazione delle visite sulla base del nostro interesse legittimo a migliorare il sito.",
        ],
      },
      {
        h: "Con chi sono condivisi i dati?",
        p: [
          "Quando scegli di inviare il messaggio, i tuoi dati sono recapitati tramite WhatsApp (Meta) alla sede scelta; valgono anche le condizioni privacy di WhatsApp.",
          "Vercel è usato per hosting del sito e misurazione delle visite, Google (Tag Manager e Analytics, quando configurati) per gestione tag e analisi, e Google Maps per mappa incorporata e indicazioni. Quando tocchi un link Instagram, Yandex o Google Maps passi a quel sito e valgono le sue condizioni.",
          "Per trasformare la posizione in indirizzo, le tue coordinate sono inviate al servizio OpenStreetMap Nominatim. Le credenziali degli utenti autorizzati del pannello di amministrazione sono verificate tramite Supabase; prenotazioni e ordini dei visitatori non sono conservati in quel pannello.",
          "Servizi come WhatsApp, Google, Vercel, Supabase e Nominatim possono trattare dati fuori dalla Turchia. Quando scegli di usare questi servizi, il trasferimento avviene nella misura necessaria al funzionamento del servizio.",
        ],
      },
      {
        h: "Conservato sul tuo dispositivo: cookie e archiviazione locale",
        p: [
          "Il sito conserva nell'archiviazione locale del browser la scelta di lingua e valuta, il carrello, la sede scelta, la preferenza di pagamento, i dati sui tassi di cambio e la scelta sulla finestra dell'offerta. Nome, indirizzo e nota dell'ordine sono tenuti su questo dispositivo per 90 giorni solo se selezioni l'opzione per ricordare l'indirizzo; altrimenti non sono conservati. L'archiviazione di sessione può conservare il fatto che la finestra dell'offerta è stata mostrata e, se presenti, i valori di campagna (UTM).",
          "I servizi di analisi e mappa possono usare cookie propri. L'accesso al pannello di amministrazione autorizzato usa un cookie di sessione. Puoi rimuovere i registri locali cancellando i dati di questo sito nelle impostazioni del browser; così si cancellano anche carrello e indirizzo salvato.",
        ],
      },
      {
        h: "Conservazione",
        p: [
          "I moduli di prenotazione e ordine non sono conservati nel database di questo sito. I dati restano nel messaggio WhatsApp che scegli di inviare e nell'archiviazione locale del tuo dispositivo. La sede può conservare la conversazione WhatsApp per seguire prenotazione o ordine; puoi chiederle di cancellarla.",
          "I registri tecnici di sicurezza sono conservati per il tempo necessario a sicurezza e risoluzione dei problemi.",
        ],
      },
      {
        h: "I tuoi diritti",
        p: [
          "Secondo l'articolo 11 della KVKK hai diritto di sapere se i tuoi dati personali sono trattati, chiedere informazioni se lo sono, conoscere lo scopo del trattamento e se sono usati in linea con tale scopo, conoscere i terzi in Turchia o all'estero a cui sono trasferiti, chiedere la correzione se incompleti o errati, chiedere cancellazione o distruzione quando ricorrono le condizioni, chiedere che correzione e cancellazione siano notificate ai terzi a cui sono stati trasferiti, opporti a un risultato sfavorevole dell'analisi con sistemi automatizzati e chiedere un risarcimento se subisci un danno.",
          "Puoi inviare richieste ai numeri di telefono delle sedi qui sopra, su WhatsApp o di persona in una sede. Possiamo chiedere informazioni per verificare la tua identità.",
        ],
      },
      {
        h: "Altri punti",
        p: [
          "Non scrivere nei campi nota dati sensibili che non devi condividere, come informazioni sulla salute. Non devi mai condividere più di quanto prenotazione o ordine richiede.",
          "Se questa informativa cambia, la versione vigente è pubblicata su questa pagina.",
        ],
      },
    ],
  },
  es: {
    title: "Aviso de privacidad KVKK",
    intro: "Este aviso explica cómo se tratan tus datos personales cuando usas ulasbalikcilik.com, reservas una mesa o pides por WhatsApp y contactas con nuestras sucursales.",
    updatedLabel: "Última actualización",
    controllerHeading: "Responsable del tratamiento y contacto",
    controllerIntro: "El negocio que opera en este sitio con el nombre Ulaş Balıkçılık es responsable del tratamiento descrito en este aviso. Puedes contactarnos en las direcciones y teléfonos de las sucursales siguientes.",
    turkishPrevails: "Esto es una traducción. El texto turco es el texto operativo; si esta traducción y el texto turco difieren, prevalece el texto turco.",
    turkishLinkLabel: "Leer el texto turco",
    formNotice: "Tus datos llegan a la sucursal en el mensaje de WhatsApp que eliges enviar; no se guardan en la base de datos de este sitio. Detalles en el",
    formNoticeLink: "aviso KVKK / de privacidad",
    footerLabel: "KVKK / Privacidad",
    sections: [
      {
        h: "¿Qué datos se tratan y por qué?",
        p: [
          "Reservas: la sucursal elegida y, si los escribes, tu nombre, fecha, hora, número de personas y nota. La finalidad es recibir tu solicitud de mesa, comprobar disponibilidad y responder por WhatsApp o teléfono. Los campos son opcionales. No pedimos un número de teléfono por separado; como el mensaje se envía desde tu propia cuenta de WhatsApp, tu número llega a la sucursal con el mensaje.",
          "Pedidos: tu cesta, la sucursal elegida, tu nombre, dirección, nota del pedido y tu preferencia de efectivo o tarjeta en la puerta. La finalidad es preparar y entregar el pedido y calcular el importe. No recogemos números de tarjeta en este sitio y no hay pago en línea en el sitio.",
          "Contacto: cuando llamas o escribes por WhatsApp, tu número y tu mensaje se tratan para responder a tu solicitud.",
          "Ubicación: tu ubicación solo se toma si activas la opción de ubicación y tu navegador da permiso. Se usa para rellenar el campo de dirección o añadir un enlace de mapa al mensaje del pedido.",
        ],
      },
      {
        h: "Modo de recogida y base jurídica",
        p: [
          "Los datos se recogen por vía electrónica desde formularios del sitio, contactos por WhatsApp y teléfono, la ubicación que permites y los registros técnicos creados al usar el sitio.",
          "Los datos de reserva y pedido se tratan porque son necesarios para celebrar y ejecutar el contrato; los registros de seguridad y técnicos sobre la base del interés legítimo y la obligación legal; la ubicación mediante la acción que inicias y el permiso que das; la medición de visitas sobre la base de nuestro interés legítimo en mejorar el sitio.",
        ],
      },
      {
        h: "¿Con quién se comparten los datos?",
        p: [
          "Cuando eliges enviar el mensaje, tus datos se entregan mediante WhatsApp (Meta) a la sucursal elegida; también se aplican las condiciones de privacidad de WhatsApp.",
          "Vercel se usa para alojamiento del sitio y medición de visitas, Google (Tag Manager y Analytics, cuando están configurados) para gestión de etiquetas y analítica, y Google Maps para el mapa incrustado y las indicaciones. Cuando tocas un enlace de Instagram, Yandex o Google Maps pasas a ese sitio y se aplican sus condiciones.",
          "Para convertir tu ubicación en dirección, tus coordenadas se envían al servicio OpenStreetMap Nominatim. Los datos de acceso de usuarios autorizados del panel de administración se verifican mediante Supabase; las reservas y pedidos de visitantes no se guardan en ese panel.",
          "Servicios como WhatsApp, Google, Vercel, Supabase y Nominatim pueden tratar datos fuera de Turquía. Cuando eliges usar estos servicios, la transferencia ocurre en la medida necesaria para que el servicio funcione.",
        ],
      },
      {
        h: "Guardado en tu dispositivo: cookies y almacenamiento local",
        p: [
          "El sitio guarda en el almacenamiento local de tu navegador tu elección de idioma y moneda, tu cesta, la sucursal elegida, tu preferencia de pago, datos de tipos de cambio y tu elección sobre la ventana de oferta. Tu nombre, dirección y nota del pedido se guardan en este dispositivo durante 90 días solo si marcas la opción de recordar la dirección; en caso contrario no se guardan. El almacenamiento de sesión puede guardar que la ventana de oferta se mostró y, si existen, valores de campaña (UTM).",
          "Los servicios de analítica y mapas pueden usar sus propias cookies. El acceso al panel de administración autorizado usa una cookie de sesión. Puedes eliminar los registros locales borrando los datos de este sitio en los ajustes de tu navegador; así también se borran tu cesta y dirección guardada.",
        ],
      },
      {
        h: "Conservación",
        p: [
          "Los formularios de reserva y pedido no se guardan en la base de datos de este sitio. Los datos quedan en el mensaje de WhatsApp que eliges enviar y en el almacenamiento local de tu dispositivo. La sucursal puede guardar la conversación de WhatsApp para seguir la reserva o el pedido; puedes pedirle que la borre.",
          "Los registros técnicos de seguridad se guardan el tiempo necesario para seguridad y resolución de problemas.",
        ],
      },
      {
        h: "Tus derechos",
        p: [
          "Según el artículo 11 de la KVKK tienes derecho a saber si tus datos personales se tratan, pedir información si se tratan, conocer la finalidad del tratamiento y si se usan conforme a esa finalidad, conocer los terceros en Turquía o en el extranjero a los que se transfieren, pedir corrección si están incompletos o son incorrectos, pedir supresión o destrucción cuando se cumplan las condiciones, pedir que la corrección y supresión se notifiquen a los terceros a los que se transfirieron, oponerte a un resultado desfavorable del análisis con sistemas automatizados y reclamar indemnización si sufres daño.",
          "Puedes enviar solicitudes a los teléfonos de las sucursales anteriores, por WhatsApp o en persona en una sucursal. Podemos pedir información para verificar tu identidad.",
        ],
      },
      {
        h: "Otros puntos",
        p: [
          "No escribas en los campos de nota datos sensibles que no necesitas compartir, como información de salud. Nunca necesitas compartir más de lo que la reserva o el pedido requiere.",
          "Si este aviso cambia, la versión vigente se publica en esta página.",
        ],
      },
    ],
  },
  zh: {
    title: "KVKK 隐私说明",
    intro: "本说明解释您使用 ulasbalikcilik.com、通过 WhatsApp 预订餐位或订餐以及联系我们分店时，您的个人数据如何被处理。",
    updatedLabel: "最后更新",
    controllerHeading: "数据控制者与联系方式",
    controllerIntro: "在本网站以 Ulaş Balıkçılık 名称经营的商家是本说明所述处理的数据控制者。您可以通过以下分店地址和电话联系我们。",
    turkishPrevails: "这是译文。土耳其语文本为正式文本；如本译文与土耳其语文本有差异，以土耳其语文本为准。",
    turkishLinkLabel: "阅读土耳其语文本",
    formNotice: "您的信息会通过您选择发送的 WhatsApp 消息到达分店；不会存入本网站数据库。详情见",
    formNoticeLink: "KVKK / 隐私说明",
    footerLabel: "KVKK / 隐私",
    sections: [
      {
        h: "处理哪些数据，为什么？",
        p: [
          "预订：您选择的分店，以及您填写的姓名、日期、时间、用餐人数和备注。目的是接收您的订桌请求、确认是否有位，并通过 WhatsApp 或电话回复。所有字段均为选填。我们不单独索要电话号码；由于消息从您自己的 WhatsApp 账户发送，您的号码会随消息到达分店。",
          "订餐：您的购物车、选择的分店、姓名、地址、订单备注以及到付现金或刷卡偏好。目的是准备和配送订单并计算金额。我们不在本网站收集卡号，网站也没有在线支付。",
          "联系：当您打电话或在 WhatsApp 留言时，您的号码和消息会被处理以回复您的请求。",
          "位置：只有当您开启位置选项且浏览器给予许可时，才会获取您的位置。用于填写地址字段或在订单消息中添加地图链接。",
        ],
      },
      {
        h: "收集方式与法律依据",
        p: [
          "数据通过网站表单、WhatsApp 和电话联系、您许可的位置以及使用网站时产生的技术记录以电子方式收集。",
          "预订和订餐数据因订立和履行合同所必需而处理；安全和技术记录基于合法利益和法律义务；位置通过您主动操作和给予的许可处理；访问量测量基于我们改进网站的合法利益。",
        ],
      },
      {
        h: "数据与谁共享？",
        p: [
          "当您选择发送消息时，您的信息通过 WhatsApp (Meta) 送达所选分店；WhatsApp 自身的隐私条款也适用。",
          "Vercel 用于网站托管和访问量测量，Google（Tag Manager 和配置时的 Analytics）用于标签管理和分析，Google Maps 用于嵌入地图和路线。当您点击 Instagram、Yandex 或 Google Maps 链接时，您将进入该网站并适用其条款。",
          "为将您的位置转换为地址，您的坐标会发送至 OpenStreetMap Nominatim 服务。授权管理面板用户的登录信息通过 Supabase 验证；访客预订和订单不会存入该面板。",
          "WhatsApp、Google、Vercel、Supabase 和 Nominatim 等服务可能在土耳其境外处理数据。当您选择使用这些服务时，传输在服务运行所必需的范围内发生。",
        ],
      },
      {
        h: "存储在您的设备上：Cookie 与本地存储",
        p: [
          "网站将您的语言和货币选择、购物车、所选分店、付款偏好、汇率数据以及优惠弹窗选择保存在浏览器本地存储中。您的姓名、地址和订单备注仅当您勾选记住地址选项时才在此设备上保留 90 天；否则不会存储。会话存储可能保存优惠弹窗已显示的信息以及如有的活动 (UTM) 值。",
          "分析和地图服务可能使用其自己的 Cookie。登录授权管理面板使用会话 Cookie。您可以在浏览器设置中清除本网站数据以删除本地记录；这样也会删除您的购物车和已保存地址。",
        ],
      },
      {
        h: "保留",
        p: [
          "预订和订餐表单不会存入本网站数据库。信息保留在您选择发送的 WhatsApp 消息和您设备的本地存储中。分店可能保留 WhatsApp 对话以跟进预订或订单；您可以要求分店删除。",
          "技术安全记录保留至安全和故障排查所需的时间。",
        ],
      },
      {
        h: "您的权利",
        p: [
          "根据 KVKK 第 11 条，您有权了解您的个人数据是否被处理，如被处理可索取信息，了解处理目的及是否按该目的使用，了解数据在土耳其境内或境外传输给哪些第三方，如数据不完整或错误可要求更正，在条件满足时要求删除或销毁，要求将更正和删除通知已传输的第三方，反对自动系统分析产生的不利结果，并在遭受损害时要求赔偿。",
          "您可以通过上述分店电话、WhatsApp 或亲自到分店提出请求。我们可能要求提供信息以核实您的身份。",
        ],
      },
      {
        h: "其他事项",
        p: [
          "请勿在备注字段填写无需分享的敏感数据，如健康信息。您无需分享超出预订或订餐所需的内容。",
          "如本说明变更，现行版本将发布在本页。",
        ],
      },
    ],
  },
};

export function privacyCopy(lang) {
  return PRIVACY_COPY[lang] || PRIVACY_COPY.en;
}

/*
 * Texts of the service page «Your app on Google Play and Microsoft Store»
 * (/app-publishing, src/pages/AppPublishing.tsx), added 2026-12-18 at
 * Alexander's request: we build and publish apps for other companies and
 * private clients, under the client's own developer account, with the main
 * focus on Google Play.
 *
 * Phase 1 SEO languages only (src/i18n/phasedSeo.ts PHASE1_LANGS); the route
 * list is in src/App.tsx and scripts/generate-seo-pages.mjs (appPublishingPages).
 *
 * Facts here must stay true. Our own proof: NICS Trading Ecosystem is live on
 * Google Play (com.aibyteconsult.trading, 17.12.2026) and three of our apps are
 * on Microsoft Store (MS_STORE_APPS in src/i18n/windowsApp.ts). Prices were set
 * 18.12.2026 after a market check: freelance marketplace gigs that only wrap a
 * site start around 30-300 USD, agencies quote 3,000-8,000 USD for a basic
 * conversion and 8,000-20,000 USD with accounts and payments.
 */
// Type-only import: scripts/generate-seo-pages.mjs loads this file with plain Node.
import type { Phase1Lang } from "./phasedSeo";

export const APP_PUBLISHING_BASE = "/app-publishing";
export const GOOGLE_PLAY_PROOF_URL = "https://play.google.com/store/apps/details?id=com.aibyteconsult.trading";

/** Package prices in EUR; the same numbers go into the home page card and schema. */
export const APP_PACKAGE_PRICES = { start: 490, stores: 890, native: 2400 } as const;
export const APP_SUPPORT_PRICE = 49;

export interface AppPackage {
  id: keyof typeof APP_PACKAGE_PRICES;
  name: string;
  /** Shown before the price, e.g. "from" for the native package. */
  pricePrefix?: string;
  term: string;
  desc: string;
  items: string[];
  popular?: boolean;
}

export interface AppPublishingTexts {
  seoTitle: string;
  seoDescription: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaQuote: string;
  ctaProof: string;
  proofLine: string;
  forWhomTitle: string;
  forWhom: { title: string; desc: string }[];
  packagesTitle: string;
  packagesSubtitle: string;
  popularLabel: string;
  packages: AppPackage[];
  priceNote: string;
  expressTitle: string;
  expressText: string;
  supportTitle: string;
  supportText: string;
  perMonth: string;
  stepsTitle: string;
  steps: { title: string; time: string; desc: string }[];
  faqTitle: string;
  faq: { q: string; a: string }[];
  finalTitle: string;
  finalText: string;
}

const en: AppPublishingTexts = {
  seoTitle: "Publish Your App on Google Play & Microsoft Store | AI Byte Consult",
  seoDescription:
    "We turn your website or web app into an Android app and publish it on Google Play (and Microsoft Store) under your own account. From €490, 10 working days including 3 days of testing. Express option available.",
  badge: "Service · Google Play · Microsoft Store",
  title: "Your app on Google Play, published under your company",
  subtitle:
    "We turn your website, online shop or web service into a real Android app, prepare the store listing and publish it in your own Google Play developer account. Microsoft Store for Windows on request. You own the app, the account and the keys.",
  ctaQuote: "Request a quote",
  ctaProof: "Our app on Google Play",
  proofLine: "We publish our own products the same way: NICS Trading Ecosystem is live on Google Play, and three of our apps are on Microsoft Store.",
  forWhomTitle: "Who it is for",
  forWhom: [
    { title: "Companies with a website", desc: "Shops, restaurants, clinics, agencies, schools: your customers find you in Google Play and keep your icon on their phone." },
    { title: "Web services and startups", desc: "You already have a web app. We package it for the stores, connect push notifications and in-app payments, and handle the review." },
    { title: "Private clients and authors", desc: "A personal project, a portfolio, a course or a community: published under your name in your own developer account." },
  ],
  packagesTitle: "Packages and prices",
  packagesSubtitle: "Fixed price and fixed timeline after a short brief. Testing is included in every package.",
  popularLabel: "Most chosen",
  packages: [
    {
      id: "start",
      name: "Google Play Start",
      term: "10 working days",
      desc: "Your existing website or web app as an Android app on Google Play.",
      items: [
        "Android app (.aab) signed with your key, Google Play App Signing set up",
        "Store listing: icon, feature graphic, screenshots, description in one language",
        "Data safety form, content rating, privacy policy and account deletion check",
        "3 working days of testing on real Android phones and a tablet",
        "Submission and support through the Google review",
        "Hand-over: source project, keys and instructions stay with you",
      ],
    },
    {
      id: "stores",
      name: "Google Play + Microsoft Store",
      term: "15 working days",
      desc: "One app in both stores: Android phones and Windows 10/11 computers.",
      popular: true,
      items: [
        "Everything in Google Play Start",
        "Windows app (MSIX) published in your Microsoft Partner Center account",
        "Listings in both stores in two languages",
        "4 working days of testing on Android and Windows",
        "Store review support for both stores",
      ],
    },
    {
      id: "native",
      name: "Native app",
      pricePrefix: "from",
      term: "4–6 weeks",
      desc: "A full app with its own files inside, not just a website in a frame.",
      items: [
        "App files bundled inside, works with a weak or no connection",
        "Push notifications (Firebase)",
        "In-app purchases and subscriptions via Google Play Billing, checked on the server",
        "Sign-in, biometric unlock, home screen widget on request",
        "5 working days of testing plus store review",
        "Microsoft Store version on request",
      ],
    },
  ],
  priceNote:
    "Prices in EUR. Store fees are paid by you directly to the store: Google Play charges a one-time 25 USD for a developer account; Microsoft Store fees follow Microsoft's current terms. Review time is set by the stores and usually takes from one to several days.",
  expressTitle: "Express launch",
  expressText:
    "Need it sooner? Google Play Start and Google Play + Microsoft Store can be delivered in 5 working days for +50% of the package price. Testing is shortened, never skipped.",
  supportTitle: "Support after launch",
  supportText:
    "Updates of the app and the listing, the yearly Android target version update that Google requires, policy changes and new screenshots.",
  perMonth: "/ month",
  stepsTitle: "How we work",
  steps: [
    { title: "Brief and quote", time: "Day 1", desc: "A short call or chat: what the app should do, which stores, which languages. You get a fixed price and dates." },
    { title: "Accounts", time: "Days 1–2", desc: "You create the developer account in your company's name (we guide you through the verification) and invite us." },
    { title: "Build", time: "Days 2–4", desc: "We build and sign the app, prepare icons, screenshots and texts for the listing." },
    { title: "Testing", time: "Days 5–7", desc: "Three working days on real devices: screens, links, sign-in, payments, offline behaviour, different Android versions." },
    { title: "Submission and launch", time: "Days 8–10", desc: "We fill in the store forms, submit the app and stay with it through the review until it is live." },
  ],
  faqTitle: "Questions",
  faq: [
    { q: "Whose account is the app published in?", a: "Yours. The app is published in your own Google Play (and Microsoft) developer account, so it carries your company name and stays yours. We work with the access you give us and hand over the keys and the project at the end." },
    { q: "I don't have a developer account yet. Is that a problem?", a: "No. We guide you through creating it. Since November 2023 a new personal Google Play account must run a closed test with 12 testers for 14 days before going public; an organisation account (it needs a free D-U-N-S number) skips this. We help with either path and organise the closed test if needed." },
    { q: "Why does testing take several days?", a: "Google and Microsoft reject apps that crash, show broken links or miss required forms. We test on real phones, a tablet and Windows, so the app passes review the first time and your customers see a finished product." },
    { q: "Can the app take payments?", a: "Yes. Digital goods and subscriptions inside an Android app go through Google Play Billing; we connect it and check every purchase on the server. Physical goods and services can keep your current payment provider." },
    { q: "What does the review take?", a: "It is set by the stores, usually from one to several days. It is not part of our working days, and we answer any questions from the reviewers for you." },
  ],
  finalTitle: "Tell us about your app",
  finalText: "Send a link to your website or a short description. You get a fixed price and launch date within one working day.",
};

const ru: AppPublishingTexts = {
  seoTitle: "Публикация приложения в Google Play и Microsoft Store | AI Byte Consult",
  seoDescription:
    "Превращаем ваш сайт или веб-сервис в Android-приложение и публикуем в Google Play (и Microsoft Store) на вашем аккаунте. От 490 €, 10 рабочих дней с тестированием 3 дня. Есть экспресс-вариант.",
  badge: "Услуга · Google Play · Microsoft Store",
  title: "Ваше приложение в Google Play от имени вашей компании",
  subtitle:
    "Превращаем ваш сайт, интернет-магазин или веб-сервис в настоящее Android-приложение, готовим страницу в магазине и публикуем на вашем собственном аккаунте разработчика Google Play. Microsoft Store для Windows по запросу. Приложение, аккаунт и ключи остаются вашими.",
  ctaQuote: "Рассчитать стоимость",
  ctaProof: "Наше приложение в Google Play",
  proofLine: "Свои продукты мы публикуем так же: NICS Trading Ecosystem работает в Google Play, а три наших приложения есть в Microsoft Store.",
  forWhomTitle: "Для кого",
  forWhom: [
    { title: "Компании с сайтом", desc: "Магазины, рестораны, клиники, агентства, школы: клиенты находят вас в Google Play, и ваша иконка остаётся у них на телефоне." },
    { title: "Веб-сервисы и стартапы", desc: "У вас уже есть веб-приложение. Мы упакуем его для магазинов, подключим push-уведомления и оплату внутри приложения и проведём через проверку." },
    { title: "Частные лица и авторы", desc: "Личный проект, портфолио, курс или сообщество: публикуем под вашим именем на вашем аккаунте разработчика." },
  ],
  packagesTitle: "Пакеты и цены",
  packagesSubtitle: "Фиксированная цена и сроки после короткого брифа. Тестирование входит в каждый пакет.",
  popularLabel: "Выбирают чаще",
  packages: [
    {
      id: "start",
      name: "Google Play Старт",
      term: "10 рабочих дней",
      desc: "Ваш сайт или веб-приложение как Android-приложение в Google Play.",
      items: [
        "Android-приложение (.aab), подписанное вашим ключом, настроен Google Play App Signing",
        "Страница в магазине: иконка, баннер, скриншоты, описание на одном языке",
        "Форма безопасности данных, возрастной рейтинг, проверка политики конфиденциальности и удаления аккаунта",
        "3 рабочих дня тестирования на реальных Android-телефонах и планшете",
        "Отправка на проверку и сопровождение до публикации",
        "Передача: проект, ключи и инструкция остаются у вас",
      ],
    },
    {
      id: "stores",
      name: "Google Play + Microsoft Store",
      term: "15 рабочих дней",
      desc: "Одно приложение в двух магазинах: телефоны на Android и компьютеры на Windows 10/11.",
      popular: true,
      items: [
        "Всё из пакета Google Play Старт",
        "Приложение для Windows (MSIX) в вашем аккаунте Microsoft Partner Center",
        "Страницы в обоих магазинах на двух языках",
        "4 рабочих дня тестирования на Android и Windows",
        "Сопровождение проверки в обоих магазинах",
      ],
    },
    {
      id: "native",
      name: "Нативное приложение",
      pricePrefix: "от",
      term: "4–6 недель",
      desc: "Полноценное приложение со своими файлами внутри, а не сайт в рамке.",
      items: [
        "Файлы приложения внутри, работает при слабой связи и без неё",
        "Push-уведомления (Firebase)",
        "Покупки и подписки через Google Play Billing с проверкой на сервере",
        "Вход, разблокировка отпечатком, виджет на главном экране по запросу",
        "5 рабочих дней тестирования плюс проверка магазина",
        "Версия для Microsoft Store по запросу",
      ],
    },
  ],
  priceNote:
    "Цены в евро. Сборы магазинов вы оплачиваете напрямую: Google Play берёт разово 25 USD за аккаунт разработчика, условия Microsoft Store по текущим правилам Microsoft. Срок проверки задают магазины, обычно от одного до нескольких дней.",
  expressTitle: "Экспресс-запуск",
  expressText:
    "Нужно быстрее? Пакеты Google Play Старт и Google Play + Microsoft Store можно сделать за 5 рабочих дней, доплата +50 % к цене пакета. Тестирование сокращается, но не отменяется.",
  supportTitle: "Поддержка после запуска",
  supportText:
    "Обновления приложения и страницы в магазине, ежегодное обновление целевой версии Android, которого требует Google, изменения правил и новые скриншоты.",
  perMonth: "/ мес.",
  stepsTitle: "Как мы работаем",
  steps: [
    { title: "Бриф и расчёт", time: "День 1", desc: "Короткий звонок или переписка: что должно делать приложение, какие магазины и языки. Вы получаете фиксированную цену и даты." },
    { title: "Аккаунты", time: "Дни 1–2", desc: "Вы создаёте аккаунт разработчика на свою компанию (мы проводим через проверку) и даёте нам доступ." },
    { title: "Сборка", time: "Дни 2–4", desc: "Собираем и подписываем приложение, готовим иконки, скриншоты и тексты для магазина." },
    { title: "Тестирование", time: "Дни 5–7", desc: "Три рабочих дня на реальных устройствах: экраны, ссылки, вход, оплата, работа без сети, разные версии Android." },
    { title: "Публикация и запуск", time: "Дни 8–10", desc: "Заполняем формы магазина, отправляем приложение и сопровождаем проверку до публикации." },
  ],
  faqTitle: "Вопросы",
  faq: [
    { q: "На чьём аккаунте публикуется приложение?", a: "На вашем. Приложение выходит в вашем собственном аккаунте разработчика Google Play (и Microsoft), с названием вашей компании, и остаётся вашим. Мы работаем по доступу, который вы даёте, а в конце передаём ключи и проект." },
    { q: "У меня ещё нет аккаунта разработчика. Это проблема?", a: "Нет, мы проведём через его создание. С ноября 2023 года новый личный аккаунт Google Play должен пройти закрытое тестирование с 12 тестировщиками в течение 14 дней перед публикацией; аккаунт организации (нужен бесплатный номер D-U-N-S) этого не требует. Поможем с любым вариантом и при необходимости организуем закрытый тест." },
    { q: "Зачем тестирование на несколько дней?", a: "Google и Microsoft отклоняют приложения, которые падают, ведут на битые ссылки или без обязательных форм. Мы проверяем на реальных телефонах, планшете и Windows, чтобы приложение прошло проверку с первого раза, а ваши клиенты увидели готовый продукт." },
    { q: "Можно ли принимать оплату в приложении?", a: "Да. Цифровые товары и подписки внутри Android-приложения идут через Google Play Billing: мы подключаем его и проверяем каждую покупку на сервере. Физические товары и услуги можно оставить на вашей текущей платёжной системе." },
    { q: "Сколько длится проверка магазина?", a: "Её срок задают магазины, обычно от одного до нескольких дней. В наши рабочие дни она не входит, а на вопросы проверяющих мы отвечаем за вас." },
  ],
  finalTitle: "Расскажите о вашем приложении",
  finalText: "Пришлите ссылку на сайт или короткое описание. Фиксированную цену и дату запуска вы получите в течение одного рабочего дня.",
};

const bg: AppPublishingTexts = {
  seoTitle: "Публикуване на приложение в Google Play и Microsoft Store | AI Byte Consult",
  seoDescription:
    "Превръщаме вашия сайт или уеб услуга в Android приложение и го публикуваме в Google Play (и Microsoft Store) във вашия акаунт. От 490 €, 10 работни дни с 3 дни тестване. Има експресен вариант.",
  badge: "Услуга · Google Play · Microsoft Store",
  title: "Вашето приложение в Google Play от името на вашата фирма",
  subtitle:
    "Превръщаме вашия сайт, онлайн магазин или уеб услуга в истинско Android приложение, подготвяме страницата в магазина и го публикуваме във вашия собствен акаунт за разработчици в Google Play. Microsoft Store за Windows при заявка. Приложението, акаунтът и ключовете остават ваши.",
  ctaQuote: "Поискайте оферта",
  ctaProof: "Нашето приложение в Google Play",
  proofLine: "Публикуваме собствените си продукти по същия начин: NICS Trading Ecosystem е в Google Play, а три наши приложения са в Microsoft Store.",
  forWhomTitle: "За кого е",
  forWhom: [
    { title: "Фирми със сайт", desc: "Магазини, ресторанти, клиники, агенции, школи: клиентите ви намират в Google Play и иконата ви остава на телефона им." },
    { title: "Уеб услуги и стартъпи", desc: "Вече имате уеб приложение. Опаковаме го за магазините, свързваме push известия и плащания в приложението и минаваме прегледа." },
    { title: "Частни лица и автори", desc: "Личен проект, портфолио, курс или общност: публикуваме под вашето име във вашия акаунт за разработчици." },
  ],
  packagesTitle: "Пакети и цени",
  packagesSubtitle: "Фиксирана цена и срок след кратък бриф. Тестването е включено във всеки пакет.",
  popularLabel: "Най-избиран",
  packages: [
    {
      id: "start",
      name: "Google Play Старт",
      term: "10 работни дни",
      desc: "Вашият сайт или уеб приложение като Android приложение в Google Play.",
      items: [
        "Android приложение (.aab), подписано с вашия ключ, настроен Google Play App Signing",
        "Страница в магазина: икона, банер, екранни снимки, описание на един език",
        "Формуляр за безопасност на данните, възрастов рейтинг, проверка на политиката за поверителност и изтриването на акаунт",
        "3 работни дни тестване на реални Android телефони и таблет",
        "Изпращане за преглед и съдействие до публикуването",
        "Предаване: проектът, ключовете и инструкциите остават при вас",
      ],
    },
    {
      id: "stores",
      name: "Google Play + Microsoft Store",
      term: "15 работни дни",
      desc: "Едно приложение в два магазина: Android телефони и компютри с Windows 10/11.",
      popular: true,
      items: [
        "Всичко от пакета Google Play Старт",
        "Приложение за Windows (MSIX) във вашия акаунт в Microsoft Partner Center",
        "Страници в двата магазина на два езика",
        "4 работни дни тестване на Android и Windows",
        "Съдействие при прегледа в двата магазина",
      ],
    },
    {
      id: "native",
      name: "Нативно приложение",
      pricePrefix: "от",
      term: "4–6 седмици",
      desc: "Пълноценно приложение със собствени файлове, а не сайт в рамка.",
      items: [
        "Файловете са вътре в приложението, работи и при слаба връзка или без нея",
        "Push известия (Firebase)",
        "Покупки и абонаменти чрез Google Play Billing с проверка на сървъра",
        "Вход, отключване с пръстов отпечатък, уиджет на началния екран при заявка",
        "5 работни дни тестване плюс прегледа на магазина",
        "Версия за Microsoft Store при заявка",
      ],
    },
  ],
  priceNote:
    "Цени в евро. Таксите на магазините плащате директно: Google Play взима еднократно 25 USD за акаунт за разработчици, условията на Microsoft Store са по текущите правила на Microsoft. Срокът на прегледа се определя от магазините, обикновено от един до няколко дни.",
  expressTitle: "Експресно стартиране",
  expressText:
    "Нужно ви е по-бързо? Пакетите Google Play Старт и Google Play + Microsoft Store могат да бъдат готови за 5 работни дни срещу +50 % от цената. Тестването се съкращава, но не се пропуска.",
  supportTitle: "Поддръжка след стартиране",
  supportText:
    "Обновления на приложението и страницата в магазина, ежегодното обновяване на целевата версия на Android, което Google изисква, промени в правилата и нови екранни снимки.",
  perMonth: "/ месец",
  stepsTitle: "Как работим",
  steps: [
    { title: "Бриф и оферта", time: "Ден 1", desc: "Кратък разговор или чат: какво трябва да прави приложението, в кои магазини и на кои езици. Получавате фиксирана цена и дати." },
    { title: "Акаунти", time: "Дни 1–2", desc: "Създавате акаунт за разработчици на името на фирмата си (водим ви през проверката) и ни давате достъп." },
    { title: "Изграждане", time: "Дни 2–4", desc: "Изграждаме и подписваме приложението, подготвяме икони, екранни снимки и текстове за магазина." },
    { title: "Тестване", time: "Дни 5–7", desc: "Три работни дни на реални устройства: екрани, връзки, вход, плащания, работа без мрежа, различни версии на Android." },
    { title: "Публикуване и старт", time: "Дни 8–10", desc: "Попълваме формулярите на магазина, изпращаме приложението и съдействаме при прегледа до публикуването." },
  ],
  faqTitle: "Въпроси",
  faq: [
    { q: "В чий акаунт се публикува приложението?", a: "Във вашия. Приложението излиза във вашия собствен акаунт за разработчици в Google Play (и Microsoft), с името на вашата фирма, и остава ваше. Работим с достъпа, който ни давате, а накрая предаваме ключовете и проекта." },
    { q: "Още нямам акаунт за разработчици. Проблем ли е?", a: "Не, водим ви през създаването му. От ноември 2023 г. нов личен акаунт в Google Play трябва да мине затворено тестване с 12 тестери за 14 дни преди публикуване; акаунт на организация (нужен е безплатен номер D-U-N-S) не изисква това. Помагаме и с двата варианта и при нужда организираме затворения тест." },
    { q: "Защо тестването отнема няколко дни?", a: "Google и Microsoft отхвърлят приложения, които се сриват, водят към счупени връзки или нямат задължителните формуляри. Тестваме на реални телефони, таблет и Windows, за да мине приложението прегледа от първия път, а клиентите ви да видят завършен продукт." },
    { q: "Може ли приложението да приема плащания?", a: "Да. Дигиталните стоки и абонаментите в Android приложение минават през Google Play Billing: свързваме го и проверяваме всяка покупка на сървъра. Физическите стоки и услуги могат да останат при сегашния ви доставчик на плащания." },
    { q: "Колко трае прегледът на магазина?", a: "Срокът се определя от магазините, обикновено от един до няколко дни. Той не влиза в нашите работни дни, а на въпросите на проверяващите отговаряме ние." },
  ],
  finalTitle: "Разкажете ни за приложението си",
  finalText: "Изпратете връзка към сайта си или кратко описание. Ще получите фиксирана цена и дата на стартиране до един работен ден.",
};

const de: AppPublishingTexts = {
  seoTitle: "App im Google Play Store & Microsoft Store veröffentlichen | AI Byte Consult",
  seoDescription:
    "Wir machen aus Ihrer Website oder Web-App eine Android-App und veröffentlichen sie bei Google Play (und im Microsoft Store) in Ihrem eigenen Konto. Ab 490 €, 10 Arbeitstage inklusive 3 Testtagen. Express möglich.",
  badge: "Service · Google Play · Microsoft Store",
  title: "Ihre App bei Google Play, veröffentlicht unter Ihrem Unternehmen",
  subtitle:
    "Wir machen aus Ihrer Website, Ihrem Onlineshop oder Webdienst eine echte Android-App, erstellen den Store-Eintrag und veröffentlichen sie in Ihrem eigenen Google-Play-Entwicklerkonto. Microsoft Store für Windows auf Wunsch. App, Konto und Schlüssel gehören Ihnen.",
  ctaQuote: "Angebot anfragen",
  ctaProof: "Unsere App bei Google Play",
  proofLine: "Unsere eigenen Produkte veröffentlichen wir genauso: NICS Trading Ecosystem ist bei Google Play verfügbar, drei unserer Apps sind im Microsoft Store.",
  forWhomTitle: "Für wen",
  forWhom: [
    { title: "Unternehmen mit Website", desc: "Shops, Restaurants, Praxen, Agenturen, Schulen: Ihre Kunden finden Sie bei Google Play und behalten Ihr Icon auf dem Handy." },
    { title: "Webdienste und Startups", desc: "Sie haben bereits eine Web-App. Wir bereiten sie für die Stores vor, binden Push-Benachrichtigungen und In-App-Zahlungen an und begleiten die Prüfung." },
    { title: "Privatpersonen und Autoren", desc: "Ein eigenes Projekt, Portfolio, Kurs oder eine Community: veröffentlicht unter Ihrem Namen in Ihrem eigenen Entwicklerkonto." },
  ],
  packagesTitle: "Pakete und Preise",
  packagesSubtitle: "Festpreis und fester Termin nach einem kurzen Briefing. Tests sind in jedem Paket enthalten.",
  popularLabel: "Am häufigsten gewählt",
  packages: [
    {
      id: "start",
      name: "Google Play Start",
      term: "10 Arbeitstage",
      desc: "Ihre bestehende Website oder Web-App als Android-App bei Google Play.",
      items: [
        "Android-App (.aab), mit Ihrem Schlüssel signiert, Google Play App Signing eingerichtet",
        "Store-Eintrag: Icon, Feature-Grafik, Screenshots, Beschreibung in einer Sprache",
        "Datensicherheitsformular, Altersfreigabe, Prüfung von Datenschutzerklärung und Kontolöschung",
        "3 Arbeitstage Tests auf echten Android-Smartphones und einem Tablet",
        "Einreichung und Begleitung bis zur Freigabe durch Google",
        "Übergabe: Projekt, Schlüssel und Anleitung bleiben bei Ihnen",
      ],
    },
    {
      id: "stores",
      name: "Google Play + Microsoft Store",
      term: "15 Arbeitstage",
      desc: "Eine App in beiden Stores: Android-Smartphones und Windows-10/11-Computer.",
      popular: true,
      items: [
        "Alles aus Google Play Start",
        "Windows-App (MSIX) in Ihrem Microsoft-Partner-Center-Konto",
        "Store-Einträge in beiden Stores in zwei Sprachen",
        "4 Arbeitstage Tests auf Android und Windows",
        "Begleitung der Prüfung in beiden Stores",
      ],
    },
    {
      id: "native",
      name: "Native App",
      pricePrefix: "ab",
      term: "4–6 Wochen",
      desc: "Eine vollwertige App mit eigenen Dateien, nicht nur eine Website im Rahmen.",
      items: [
        "App-Dateien sind enthalten, funktioniert auch bei schwacher oder ohne Verbindung",
        "Push-Benachrichtigungen (Firebase)",
        "In-App-Käufe und Abos über Google Play Billing, serverseitig geprüft",
        "Anmeldung, Fingerabdruck-Entsperrung, Startbildschirm-Widget auf Wunsch",
        "5 Arbeitstage Tests plus Store-Prüfung",
        "Version für den Microsoft Store auf Wunsch",
      ],
    },
  ],
  priceNote:
    "Preise in Euro. Store-Gebühren zahlen Sie direkt an den Store: Google Play berechnet einmalig 25 USD für ein Entwicklerkonto; für den Microsoft Store gelten die aktuellen Bedingungen von Microsoft. Die Prüfzeit legen die Stores fest, meist ein bis einige Tage.",
  expressTitle: "Express-Start",
  expressText:
    "Es eilt? Google Play Start und Google Play + Microsoft Store liefern wir in 5 Arbeitstagen gegen +50 % des Paketpreises. Die Tests werden verkürzt, aber nie ausgelassen.",
  supportTitle: "Betreuung nach dem Start",
  supportText:
    "Updates der App und des Store-Eintrags, das jährliche Update der Android-Zielversion, das Google verlangt, Richtlinienänderungen und neue Screenshots.",
  perMonth: "/ Monat",
  stepsTitle: "So arbeiten wir",
  steps: [
    { title: "Briefing und Angebot", time: "Tag 1", desc: "Ein kurzes Gespräch oder Chat: was die App können soll, welche Stores, welche Sprachen. Sie erhalten Festpreis und Termine." },
    { title: "Konten", time: "Tag 1–2", desc: "Sie legen das Entwicklerkonto auf Ihr Unternehmen an (wir führen Sie durch die Verifizierung) und laden uns ein." },
    { title: "Umsetzung", time: "Tag 2–4", desc: "Wir bauen und signieren die App und erstellen Icons, Screenshots und Texte für den Store." },
    { title: "Tests", time: "Tag 5–7", desc: "Drei Arbeitstage auf echten Geräten: Screens, Links, Anmeldung, Zahlungen, Offline-Verhalten, verschiedene Android-Versionen." },
    { title: "Einreichung und Start", time: "Tag 8–10", desc: "Wir füllen die Store-Formulare aus, reichen die App ein und begleiten die Prüfung bis zur Veröffentlichung." },
  ],
  faqTitle: "Fragen",
  faq: [
    { q: "In wessen Konto wird die App veröffentlicht?", a: "In Ihrem. Die App erscheint in Ihrem eigenen Google-Play- (und Microsoft-) Entwicklerkonto unter Ihrem Firmennamen und bleibt Ihr Eigentum. Wir arbeiten mit dem Zugang, den Sie uns geben, und übergeben am Ende Schlüssel und Projekt." },
    { q: "Ich habe noch kein Entwicklerkonto. Ist das ein Problem?", a: "Nein, wir führen Sie durch die Einrichtung. Seit November 2023 muss ein neues privates Google-Play-Konto vor der Veröffentlichung einen geschlossenen Test mit 12 Testern über 14 Tage durchführen; ein Organisationskonto (dafür braucht es eine kostenlose D-U-N-S-Nummer) nicht. Wir helfen bei beiden Wegen und organisieren bei Bedarf den geschlossenen Test." },
    { q: "Warum dauern die Tests mehrere Tage?", a: "Google und Microsoft lehnen Apps ab, die abstürzen, defekte Links zeigen oder Pflichtangaben fehlen lassen. Wir testen auf echten Smartphones, einem Tablet und unter Windows, damit die App die Prüfung beim ersten Mal besteht." },
    { q: "Kann die App Zahlungen annehmen?", a: "Ja. Digitale Güter und Abos in einer Android-App laufen über Google Play Billing; wir binden es an und prüfen jeden Kauf auf dem Server. Physische Waren und Dienstleistungen können bei Ihrem bisherigen Zahlungsanbieter bleiben." },
    { q: "Wie lange dauert die Store-Prüfung?", a: "Das legen die Stores fest, meist ein bis einige Tage. Sie zählt nicht zu unseren Arbeitstagen, und Rückfragen der Prüfer beantworten wir für Sie." },
  ],
  finalTitle: "Erzählen Sie uns von Ihrer App",
  finalText: "Senden Sie einen Link zu Ihrer Website oder eine kurze Beschreibung. Festpreis und Starttermin erhalten Sie innerhalb eines Arbeitstages.",
};

const es: AppPublishingTexts = {
  seoTitle: "Publica tu app en Google Play y Microsoft Store | AI Byte Consult",
  seoDescription:
    "Convertimos tu web o aplicación web en una app Android y la publicamos en Google Play (y Microsoft Store) en tu propia cuenta. Desde 490 €, 10 días laborables con 3 días de pruebas. Opción exprés disponible.",
  badge: "Servicio · Google Play · Microsoft Store",
  title: "Tu app en Google Play, publicada a nombre de tu empresa",
  subtitle:
    "Convertimos tu web, tienda online o servicio web en una app Android real, preparamos la ficha de la tienda y la publicamos en tu propia cuenta de desarrollador de Google Play. Microsoft Store para Windows bajo petición. La app, la cuenta y las claves son tuyas.",
  ctaQuote: "Pedir presupuesto",
  ctaProof: "Nuestra app en Google Play",
  proofLine: "Publicamos nuestros propios productos igual: NICS Trading Ecosystem está en Google Play y tres de nuestras apps están en Microsoft Store.",
  forWhomTitle: "Para quién",
  forWhom: [
    { title: "Empresas con web", desc: "Tiendas, restaurantes, clínicas, agencias, academias: tus clientes te encuentran en Google Play y mantienen tu icono en el móvil." },
    { title: "Servicios web y startups", desc: "Ya tienes una aplicación web. La preparamos para las tiendas, conectamos notificaciones push y pagos dentro de la app y pasamos la revisión." },
    { title: "Particulares y autores", desc: "Un proyecto personal, un portafolio, un curso o una comunidad: publicado a tu nombre en tu propia cuenta de desarrollador." },
  ],
  packagesTitle: "Paquetes y precios",
  packagesSubtitle: "Precio y plazo cerrados tras un breve briefing. Las pruebas van incluidas en cada paquete.",
  popularLabel: "El más elegido",
  packages: [
    {
      id: "start",
      name: "Google Play Inicio",
      term: "10 días laborables",
      desc: "Tu web o aplicación web actual como app Android en Google Play.",
      items: [
        "App Android (.aab) firmada con tu clave, Google Play App Signing configurado",
        "Ficha de la tienda: icono, gráfico destacado, capturas y descripción en un idioma",
        "Formulario de seguridad de datos, clasificación de contenido, revisión de la política de privacidad y del borrado de cuenta",
        "3 días laborables de pruebas en móviles Android reales y una tableta",
        "Envío y acompañamiento durante la revisión de Google",
        "Entrega: el proyecto, las claves y las instrucciones quedan contigo",
      ],
    },
    {
      id: "stores",
      name: "Google Play + Microsoft Store",
      term: "15 días laborables",
      desc: "Una app en ambas tiendas: móviles Android y ordenadores con Windows 10/11.",
      popular: true,
      items: [
        "Todo lo de Google Play Inicio",
        "App para Windows (MSIX) en tu cuenta de Microsoft Partner Center",
        "Fichas en ambas tiendas en dos idiomas",
        "4 días laborables de pruebas en Android y Windows",
        "Acompañamiento de la revisión en ambas tiendas",
      ],
    },
    {
      id: "native",
      name: "App nativa",
      pricePrefix: "desde",
      term: "4–6 semanas",
      desc: "Una app completa con sus propios archivos, no solo una web dentro de un marco.",
      items: [
        "Archivos dentro de la app, funciona con mala conexión o sin ella",
        "Notificaciones push (Firebase)",
        "Compras y suscripciones con Google Play Billing, verificadas en el servidor",
        "Inicio de sesión, desbloqueo con huella, widget en la pantalla de inicio bajo petición",
        "5 días laborables de pruebas más la revisión de la tienda",
        "Versión para Microsoft Store bajo petición",
      ],
    },
  ],
  priceNote:
    "Precios en euros. Las tarifas de las tiendas las pagas directamente: Google Play cobra una vez 25 USD por la cuenta de desarrollador; Microsoft Store sigue las condiciones actuales de Microsoft. El plazo de revisión lo fijan las tiendas, normalmente de uno a varios días.",
  expressTitle: "Lanzamiento exprés",
  expressText:
    "¿Lo necesitas antes? Google Play Inicio y Google Play + Microsoft Store pueden estar listos en 5 días laborables por un +50 % del precio del paquete. Las pruebas se acortan, nunca se omiten.",
  supportTitle: "Soporte tras el lanzamiento",
  supportText:
    "Actualizaciones de la app y de la ficha, la actualización anual de la versión objetivo de Android que exige Google, cambios de políticas y nuevas capturas.",
  perMonth: "/ mes",
  stepsTitle: "Cómo trabajamos",
  steps: [
    { title: "Briefing y presupuesto", time: "Día 1", desc: "Una llamada o chat breve: qué debe hacer la app, en qué tiendas y en qué idiomas. Recibes precio y fechas cerrados." },
    { title: "Cuentas", time: "Días 1–2", desc: "Creas la cuenta de desarrollador a nombre de tu empresa (te guiamos en la verificación) y nos invitas." },
    { title: "Desarrollo", time: "Días 2–4", desc: "Construimos y firmamos la app y preparamos iconos, capturas y textos para la tienda." },
    { title: "Pruebas", time: "Días 5–7", desc: "Tres días laborables en dispositivos reales: pantallas, enlaces, inicio de sesión, pagos, uso sin conexión y distintas versiones de Android." },
    { title: "Envío y lanzamiento", time: "Días 8–10", desc: "Rellenamos los formularios de la tienda, enviamos la app y la acompañamos en la revisión hasta que se publica." },
  ],
  faqTitle: "Preguntas",
  faq: [
    { q: "¿En qué cuenta se publica la app?", a: "En la tuya. La app se publica en tu propia cuenta de desarrollador de Google Play (y Microsoft), con el nombre de tu empresa, y sigue siendo tuya. Trabajamos con el acceso que nos das y al final te entregamos las claves y el proyecto." },
    { q: "Aún no tengo cuenta de desarrollador. ¿Es un problema?", a: "No, te guiamos para crearla. Desde noviembre de 2023 una cuenta personal nueva de Google Play debe hacer una prueba cerrada con 12 testers durante 14 días antes de publicar; una cuenta de organización (necesita un número D-U-N-S gratuito) no. Te ayudamos con cualquiera de las dos y organizamos la prueba cerrada si hace falta." },
    { q: "¿Por qué las pruebas duran varios días?", a: "Google y Microsoft rechazan apps que fallan, tienen enlaces rotos o no completan los formularios obligatorios. Probamos en móviles reales, una tableta y Windows para que la app pase la revisión a la primera." },
    { q: "¿La app puede cobrar pagos?", a: "Sí. Los productos digitales y las suscripciones dentro de una app Android pasan por Google Play Billing; lo conectamos y verificamos cada compra en el servidor. Los productos físicos y los servicios pueden seguir con tu proveedor de pagos actual." },
    { q: "¿Cuánto tarda la revisión de la tienda?", a: "Lo fijan las tiendas, normalmente de uno a varios días. No cuenta en nuestros días laborables y respondemos por ti a las preguntas de los revisores." },
  ],
  finalTitle: "Cuéntanos sobre tu app",
  finalText: "Envía un enlace a tu web o una breve descripción. Recibirás precio cerrado y fecha de lanzamiento en un día laborable.",
};

export const appPublishingTexts: Record<Phase1Lang, AppPublishingTexts> = { en, ru, bg, de, es };


/*
 * Texts of the service page «Your app on Google Play and Microsoft Store»
 * (/app-publishing, src/pages/AppPublishing.tsx), added 2026-12-18 at
 * Alexander's request: we build and publish apps for other companies and
 * private clients, with the main focus on Google Play. His model (same day):
 * apps are published from OUR verified AI Byte Consult developer account by
 * default, and weekly maintenance (billed weekly) is always included from
 * launch day. Regulated apps (banking, payments) go into the client's account.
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
/** quick = «website → app» fast package, his card 2026-12-18 16:06Z: 3 working days, 100 % upfront. */
export const APP_PACKAGE_PRICES = { quick: 249, start: 490, stores: 890, native: 2400 } as const;
/** Weekly maintenance in EUR per week, billed weekly, mandatory while the app is published from our account. */
export const APP_SUPPORT_PRICE = 19;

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
  /** Weekly maintenance: always included from launch day (Alexander, 2026-12-18). */
  supportTitle: string;
  supportText: string;
  perWeek: string;
  /** "+ {price} / week maintenance" under each package price. */
  plusWeekly: string;
  maintenanceIncluded: string;
  maintenanceItems: string[];
  stepsTitle: string;
  steps: { title: string; time: string; desc: string }[];
  faqTitle: string;
  faq: { q: string; a: string }[];
  finalTitle: string;
  finalText: string;
  /** Home page banner under the hero (src/components/AppPublishingBanner.tsx). */
  banner: { badge: string; title: string; desc: string; more: string; express: string };
}

const en: AppPublishingTexts = {
  seoTitle: "Publish Your App on Google Play & Microsoft Store | AI Byte Consult",
  seoDescription: "We turn your website or web app into an Android app and publish it on Google Play (and Microsoft Store) from our verified developer account. From €249 in 3 working days; full packages from €490 with 3 days of testing, then weekly maintenance from €19. Express option available.",
  badge: "Service · Google Play · Microsoft Store",
  title: "Your app on Google Play, built, published and looked after",
  subtitle: "We turn your website, online shop or web service into a real Android app, prepare the store listing and publish it from our verified AI Byte Consult developer account, with Microsoft Store for Windows on request. No developer fee, no verification and no 14-day closed test on your side. After launch the app stays under weekly maintenance.",
  ctaQuote: "Request a quote",
  ctaProof: "Our app on Google Play",
  proofLine: "We publish our own products the same way: NICS Trading Ecosystem is live on Google Play, and three of our apps are on Microsoft Store.",
  forWhomTitle: "Who it is for",
  forWhom: [
    { title: "Companies with a website", desc: "Shops, restaurants, clinics, agencies, schools: your customers find you in Google Play and keep your icon on their phone." },
    { title: "Web services and startups", desc: "You already have a web app. We package it for the stores, connect push notifications and in-app payments, and handle the review." },
    { title: "Private clients and authors", desc: "A personal project, a portfolio, a course or a community: published fast from our account, with your name and icon on it." },
  ],
  packagesTitle: "Packages and prices",
  packagesSubtitle: "Fixed price and fixed timeline after a short brief. Testing is included in every package.",
  popularLabel: "Most chosen",
  packages: [
    {
      id: "quick",
      name: "Website → App",
      term: "3 working days",
      desc: "Your working website as an Android app on Google Play, with your logo and name. The fastest way into the store.",
      items: [
        "Android app made from your working website, with your logo, name and colours",
        "Store listing: icon, screenshots and a short description in one language",
        "1 working day of testing on real Android phones",
        "Published from our verified developer account, submission and review support",
        "Weekly maintenance from launch day",
        "100% payment upfront, work starts the same day",
      ],
    },
    {
      id: "start",
      name: "Google Play Start",
      term: "10 working days",
      desc: "Your existing website or web app as an Android app on Google Play.",
      items: [
        "Android app (.aab) built and signed, Google Play App Signing set up",
        "Store listing: icon, feature graphic, screenshots, description in one language",
        "Data safety form, content rating, privacy policy and account deletion check",
        "3 working days of testing on real Android phones and a tablet",
        "Submission and support through the Google review",
        "Published from our verified developer account: no fee, no D-U-N-S and no 14-day closed test for you",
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
        "Windows app (MSIX) published in our Microsoft Store account",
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
  priceNote: "Prices in EUR. Development is paid once; maintenance starts on launch day and is billed weekly. While the app is published from our account you pay no store fees. Review time is set by the stores and usually takes from one to several days.",
  expressTitle: "Express launch",
  expressText:
    "Need it sooner? Google Play Start and Google Play + Microsoft Store can be delivered in 5 working days for +50% of the package price. Testing is shortened, never skipped.",
  supportTitle: "Weekly maintenance, always included",
  supportText: "From launch day the app is under our care. It is part of every package: an app in the store needs looking after, otherwise the store hides it.",
  perWeek: "/ week",
  plusWeekly: "+ {price} / week maintenance",
  maintenanceIncluded: "Included",
  maintenanceItems: ["Weekly check of crash reports, freezes and store reviews, with a short report", "Fixes for crashes and broken links within the week", "Store policy changes, required forms and the yearly Android target version update", "Small updates of texts, screenshots and the listing on request", "The app kept live in our developer account"],
  stepsTitle: "How we work",
  steps: [
    { title: "Brief and quote", time: "Day 1", desc: "A short call or chat: what the app should do, which stores, which languages. You get a fixed price and dates." },
    { title: "Materials", time: "Days 1–2", desc: "You send the logo, texts and wishes for the screenshots. No developer account is needed on your side: we publish from ours." },
    { title: "Build", time: "Days 2–4", desc: "We build and sign the app, prepare icons, screenshots and texts for the listing." },
    { title: "Testing", time: "Days 5–7", desc: "Three working days on real devices: screens, links, sign-in, payments, offline behaviour, different Android versions." },
    { title: "Submission and launch", time: "Days 8–10", desc: "We fill in the store forms, submit the app and stay with it through the review until it is live." },
  ],
  faqTitle: "Questions",
  faq: [
    { q: "Whose account is the app published in?", a: "By default ours: the app is published from the verified AI Byte Consult Ltd developer account, so you skip the fee, the verification and the 14-day closed test, and the app goes live sooner. The app carries your name and icon; the store shows AI Byte Consult as the developer. If you later want it in your own account, we transfer it. Apps that the stores reserve for licensed businesses (banking, payments, some health apps) must come from the client's own account; for those we work in yours." },
    { q: "Why is maintenance weekly, and why is it always included?", a: "An app in the store is never finished. Google changes its policies and requires a newer Android target version every year, crash reports and reviews come in every day, and your website changes too. Without care the store can hide or remove the app, and since it is published from our account we answer for it. So maintenance starts on launch day and is billed weekly. You can stop it at any time: we then transfer the app to your own account or take it down." },
    { q: "Why does testing take several days?", a: "Google and Microsoft reject apps that crash, show broken links or miss required forms. We test on real phones, a tablet and Windows, so the app passes review the first time and your customers see a finished product." },
    { q: "Can the app take payments?", a: "Yes. Digital goods and subscriptions inside an Android app go through Google Play Billing; we connect it and check every purchase on the server. Physical goods and services can keep your current payment provider." },
    { q: "What does the review take?", a: "It is set by the stores, usually from one to several days. It is not part of our working days, and we answer any questions from the reviewers for you." },
  ],
  finalTitle: "Tell us about your app",
  finalText: "Send a link to your website or a short description. You get a fixed price and launch date within one working day.",
  banner: { badge: "New service · Google Play · Microsoft Store", title: "We build your app and publish it on Google Play", desc: "Your website or web service becomes a real Android app on Google Play, published from our verified developer account, with Microsoft Store for Windows on request. Fixed price and dates, several working days of testing on real devices, then weekly maintenance so the app stays live.", more: "Packages and prices", express: "Express launch in 5 working days" },
};

const ru: AppPublishingTexts = {
  seoTitle: "Публикация приложения в Google Play и Microsoft Store | AI Byte Consult",
  seoDescription: "Превращаем ваш сайт или веб-сервис в Android-приложение и публикуем в Google Play (и Microsoft Store) с нашего проверенного аккаунта разработчика. От 249 € за 3 рабочих дня; полные пакеты от 490 € с тестированием 3 дня, затем еженедельное обслуживание от 19 €. Есть экспресс-вариант.",
  badge: "Услуга · Google Play · Microsoft Store",
  title: "Ваше приложение в Google Play: делаем, публикуем и обслуживаем",
  subtitle: "Превращаем ваш сайт, интернет-магазин или веб-сервис в настоящее Android-приложение, готовим страницу в магазине и публикуем с нашего проверенного аккаунта разработчика AI Byte Consult, Microsoft Store для Windows по запросу. С вашей стороны не нужны ни взнос, ни проверка компании, ни 14-дневный закрытый тест. После запуска приложение остаётся на еженедельном обслуживании.",
  ctaQuote: "Рассчитать стоимость",
  ctaProof: "Наше приложение в Google Play",
  proofLine: "Свои продукты мы публикуем так же: NICS Trading Ecosystem работает в Google Play, а три наших приложения есть в Microsoft Store.",
  forWhomTitle: "Для кого",
  forWhom: [
    { title: "Компании с сайтом", desc: "Магазины, рестораны, клиники, агентства, школы: клиенты находят вас в Google Play, и ваша иконка остаётся у них на телефоне." },
    { title: "Веб-сервисы и стартапы", desc: "У вас уже есть веб-приложение. Мы упакуем его для магазинов, подключим push-уведомления и оплату внутри приложения и проведём через проверку." },
    { title: "Частные лица и авторы", desc: "Личный проект, портфолио, курс или сообщество: быстро публикуем с нашего аккаунта, с вашим названием и иконкой." },
  ],
  packagesTitle: "Пакеты и цены",
  packagesSubtitle: "Фиксированная цена и сроки после короткого брифа. Тестирование входит в каждый пакет.",
  popularLabel: "Выбирают чаще",
  packages: [
    {
      id: "quick",
      name: "Сайт → приложение",
      term: "3 рабочих дня",
      desc: "Ваш работающий сайт как Android-приложение в Google Play, с вашим логотипом и названием. Самый быстрый путь в магазин.",
      items: [
        "Android-приложение из вашего работающего сайта, с вашим логотипом, названием и цветами",
        "Страница в магазине: иконка, скриншоты и короткое описание на одном языке",
        "1 рабочий день тестирования на реальных Android-телефонах",
        "Публикация с нашего проверенного аккаунта, отправка и сопровождение проверки",
        "Еженедельное обслуживание с дня запуска",
        "Оплата 100 % вперёд, работу начинаем в тот же день",
      ],
    },
    {
      id: "start",
      name: "Google Play Старт",
      term: "10 рабочих дней",
      desc: "Ваш сайт или веб-приложение как Android-приложение в Google Play.",
      items: [
        "Android-приложение (.aab) собрано и подписано, настроен Google Play App Signing",
        "Страница в магазине: иконка, баннер, скриншоты, описание на одном языке",
        "Форма безопасности данных, возрастной рейтинг, проверка политики конфиденциальности и удаления аккаунта",
        "3 рабочих дня тестирования на реальных Android-телефонах и планшете",
        "Отправка на проверку и сопровождение до публикации",
        "Публикация с нашего проверенного аккаунта: без взноса, без D-U-N-S и без 14-дневного закрытого теста для вас",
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
        "Приложение для Windows (MSIX) в нашем аккаунте Microsoft Store",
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
  priceNote: "Цены в евро. Разработка оплачивается один раз, обслуживание начинается в день запуска и оплачивается еженедельно. Пока приложение опубликовано с нашего аккаунта, сборы магазинов вы не платите. Срок проверки задают магазины, обычно от одного до нескольких дней.",
  expressTitle: "Экспресс-запуск",
  expressText:
    "Нужно быстрее? Пакеты Google Play Старт и Google Play + Microsoft Store можно сделать за 5 рабочих дней, доплата +50 % к цене пакета. Тестирование сокращается, но не отменяется.",
  supportTitle: "Еженедельное обслуживание, входит всегда",
  supportText: "С дня запуска приложение под нашим присмотром. Это часть каждого пакета: приложению в магазине нужен уход, иначе магазин его скрывает.",
  perWeek: "/ нед.",
  plusWeekly: "+ {price} / нед. обслуживание",
  maintenanceIncluded: "Входит",
  maintenanceItems: ["Еженедельная проверка отчётов о сбоях, зависаний и отзывов, с коротким отчётом", "Исправление сбоев и битых ссылок в течение недели", "Изменения правил магазина, обязательные формы и ежегодное обновление целевой версии Android", "Небольшие обновления текстов, скриншотов и страницы в магазине по запросу", "Приложение остаётся опубликованным в нашем аккаунте разработчика"],
  stepsTitle: "Как мы работаем",
  steps: [
    { title: "Бриф и расчёт", time: "День 1", desc: "Короткий звонок или переписка: что должно делать приложение, какие магазины и языки. Вы получаете фиксированную цену и даты." },
    { title: "Материалы", time: "Дни 1–2", desc: "Вы присылаете логотип, тексты и пожелания к скриншотам. Свой аккаунт разработчика не нужен: публикуем с нашего." },
    { title: "Сборка", time: "Дни 2–4", desc: "Собираем и подписываем приложение, готовим иконки, скриншоты и тексты для магазина." },
    { title: "Тестирование", time: "Дни 5–7", desc: "Три рабочих дня на реальных устройствах: экраны, ссылки, вход, оплата, работа без сети, разные версии Android." },
    { title: "Публикация и запуск", time: "Дни 8–10", desc: "Заполняем формы магазина, отправляем приложение и сопровождаем проверку до публикации." },
  ],
  faqTitle: "Вопросы",
  faq: [
    { q: "На чьём аккаунте публикуется приложение?", a: "По умолчанию на нашем: приложение выходит с проверенного аккаунта разработчика AI Byte Consult Ltd, поэтому вам не нужны взнос, проверка компании и 14-дневный закрытый тест, и приложение выходит быстрее. В приложении ваше название и иконка, а разработчиком в магазине указана AI Byte Consult. Если позже захотите свой аккаунт, мы перенесём приложение туда. Приложения, которые магазины разрешают только лицензированным компаниям (банки, платежи, часть медицинских), публикуются с аккаунта самого клиента, тогда работаем в вашем." },
    { q: "Почему обслуживание еженедельное и входит всегда?", a: "Приложение в магазине никогда не бывает «готово навсегда». Google меняет правила и каждый год требует новую целевую версию Android, отчёты о сбоях и отзывы приходят каждый день, ваш сайт тоже меняется. Без присмотра магазин может скрыть или удалить приложение, а раз оно опубликовано с нашего аккаунта, отвечаем за него мы. Поэтому обслуживание начинается в день запуска и оплачивается еженедельно. Остановить его можно в любой момент: тогда мы переносим приложение на ваш аккаунт или снимаем с публикации." },
    { q: "Зачем тестирование на несколько дней?", a: "Google и Microsoft отклоняют приложения, которые падают, ведут на битые ссылки или без обязательных форм. Мы проверяем на реальных телефонах, планшете и Windows, чтобы приложение прошло проверку с первого раза, а ваши клиенты увидели готовый продукт." },
    { q: "Можно ли принимать оплату в приложении?", a: "Да. Цифровые товары и подписки внутри Android-приложения идут через Google Play Billing: мы подключаем его и проверяем каждую покупку на сервере. Физические товары и услуги можно оставить на вашей текущей платёжной системе." },
    { q: "Сколько длится проверка магазина?", a: "Её срок задают магазины, обычно от одного до нескольких дней. В наши рабочие дни она не входит, а на вопросы проверяющих мы отвечаем за вас." },
  ],
  finalTitle: "Расскажите о вашем приложении",
  finalText: "Пришлите ссылку на сайт или короткое описание. Фиксированную цену и дату запуска вы получите в течение одного рабочего дня.",
  banner: { badge: "Новая услуга · Google Play · Microsoft Store", title: "Делаем ваше приложение и публикуем в Google Play", desc: "Ваш сайт или веб-сервис становится настоящим Android-приложением в Google Play, опубликованным с нашего проверенного аккаунта разработчика, Microsoft Store для Windows по запросу. Фиксированная цена и сроки, несколько рабочих дней тестирования на реальных устройствах, затем еженедельное обслуживание, чтобы приложение не выпало из магазина.", more: "Пакеты и цены", express: "Экспресс-запуск за 5 рабочих дней" },
};

const bg: AppPublishingTexts = {
  seoTitle: "Публикуване на приложение в Google Play и Microsoft Store | AI Byte Consult",
  seoDescription: "Превръщаме вашия сайт или уеб услуга в Android приложение и го публикуваме в Google Play (и Microsoft Store) от нашия проверен акаунт за разработчици. От 249 € за 3 работни дни; пълни пакети от 490 € с 3 дни тестване, след това седмична поддръжка от 19 €. Има експресен вариант.",
  badge: "Услуга · Google Play · Microsoft Store",
  title: "Вашето приложение в Google Play: създаваме, публикуваме и поддържаме",
  subtitle: "Превръщаме вашия сайт, онлайн магазин или уеб услуга в истинско Android приложение, подготвяме страницата в магазина и го публикуваме от нашия проверен акаунт за разработчици AI Byte Consult, Microsoft Store за Windows при заявка. От ваша страна не са нужни такса, проверка на фирмата или 14-дневен затворен тест. След стартирането приложението остава на седмична поддръжка.",
  ctaQuote: "Поискайте оферта",
  ctaProof: "Нашето приложение в Google Play",
  proofLine: "Публикуваме собствените си продукти по същия начин: NICS Trading Ecosystem е в Google Play, а три наши приложения са в Microsoft Store.",
  forWhomTitle: "За кого е",
  forWhom: [
    { title: "Фирми със сайт", desc: "Магазини, ресторанти, клиники, агенции, школи: клиентите ви намират в Google Play и иконата ви остава на телефона им." },
    { title: "Уеб услуги и стартъпи", desc: "Вече имате уеб приложение. Опаковаме го за магазините, свързваме push известия и плащания в приложението и минаваме прегледа." },
    { title: "Частни лица и автори", desc: "Личен проект, портфолио, курс или общност: публикуваме бързо от нашия акаунт, с вашето име и икона." },
  ],
  packagesTitle: "Пакети и цени",
  packagesSubtitle: "Фиксирана цена и срок след кратък бриф. Тестването е включено във всеки пакет.",
  popularLabel: "Най-избиран",
  packages: [
    {
      id: "quick",
      name: "Сайт → приложение",
      term: "3 работни дни",
      desc: "Вашият работещ сайт като Android приложение в Google Play, с вашето лого и име. Най-бързият път до магазина.",
      items: [
        "Android приложение от вашия работещ сайт, с вашето лого, име и цветове",
        "Страница в магазина: икона, екранни снимки и кратко описание на един език",
        "1 работен ден тестване на реални Android телефони",
        "Публикуване от нашия проверен акаунт, изпращане и съдействие при прегледа",
        "Седмична поддръжка от деня на стартиране",
        "100 % плащане предварително, започваме още същия ден",
      ],
    },
    {
      id: "start",
      name: "Google Play Старт",
      term: "10 работни дни",
      desc: "Вашият сайт или уеб приложение като Android приложение в Google Play.",
      items: [
        "Android приложение (.aab), изградено и подписано, настроен Google Play App Signing",
        "Страница в магазина: икона, банер, екранни снимки, описание на един език",
        "Формуляр за безопасност на данните, възрастов рейтинг, проверка на политиката за поверителност и изтриването на акаунт",
        "3 работни дни тестване на реални Android телефони и таблет",
        "Изпращане за преглед и съдействие до публикуването",
        "Публикуване от нашия проверен акаунт: без такса, без D-U-N-S и без 14-дневен затворен тест за вас",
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
        "Приложение за Windows (MSIX) в нашия акаунт в Microsoft Store",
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
  priceNote: "Цени в евро. Разработката се плаща веднъж, поддръжката започва от деня на стартиране и се плаща седмично. Докато приложението е публикувано от нашия акаунт, не плащате такси на магазините. Срокът на прегледа се определя от магазините, обикновено от един до няколко дни.",
  expressTitle: "Експресно стартиране",
  expressText:
    "Нужно ви е по-бързо? Пакетите Google Play Старт и Google Play + Microsoft Store могат да бъдат готови за 5 работни дни срещу +50 % от цената. Тестването се съкращава, но не се пропуска.",
  supportTitle: "Седмична поддръжка, винаги включена",
  supportText: "От деня на стартиране приложението е под наша грижа. Тя е част от всеки пакет: приложението в магазина има нужда от поддръжка, иначе магазинът го скрива.",
  perWeek: "/ седмица",
  plusWeekly: "+ {price} / седмица поддръжка",
  maintenanceIncluded: "Включено",
  maintenanceItems: ["Седмична проверка на отчетите за сривове, блокирания и отзиви, с кратък отчет", "Поправка на сривове и счупени връзки до седмица", "Промени в правилата на магазина, задължителни формуляри и ежегодно обновяване на целевата версия на Android", "Малки обновления на текстове, екранни снимки и страницата в магазина при заявка", "Приложението остава публикувано в нашия акаунт за разработчици"],
  stepsTitle: "Как работим",
  steps: [
    { title: "Бриф и оферта", time: "Ден 1", desc: "Кратък разговор или чат: какво трябва да прави приложението, в кои магазини и на кои езици. Получавате фиксирана цена и дати." },
    { title: "Материали", time: "Дни 1–2", desc: "Изпращате лого, текстове и желания за екранните снимки. Не ви трябва собствен акаунт за разработчици: публикуваме от нашия." },
    { title: "Изграждане", time: "Дни 2–4", desc: "Изграждаме и подписваме приложението, подготвяме икони, екранни снимки и текстове за магазина." },
    { title: "Тестване", time: "Дни 5–7", desc: "Три работни дни на реални устройства: екрани, връзки, вход, плащания, работа без мрежа, различни версии на Android." },
    { title: "Публикуване и старт", time: "Дни 8–10", desc: "Попълваме формулярите на магазина, изпращаме приложението и съдействаме при прегледа до публикуването." },
  ],
  faqTitle: "Въпроси",
  faq: [
    { q: "В чий акаунт се публикува приложението?", a: "По подразбиране в нашия: приложението излиза от проверения акаунт за разработчици на AI Byte Consult Ltd, така че не ви трябват такса, проверка на фирмата и 14-дневен затворен тест, и приложението излиза по-бързо. Приложението носи вашето име и икона, а в магазина за разработчик е посочена AI Byte Consult. Ако по-късно искате собствен акаунт, прехвърляме приложението там. Приложения, които магазините позволяват само на лицензирани фирми (банки, плащания, част от здравните), се публикуват от акаунта на клиента и тогава работим във вашия." },
    { q: "Защо поддръжката е седмична и винаги е включена?", a: "Приложението в магазина никога не е „готово завинаги“. Google сменя правилата и всяка година изисква нова целева версия на Android, отчети за сривове и отзиви идват всеки ден, вашият сайт също се променя. Без грижа магазинът може да скрие или премахне приложението, а щом е публикувано от нашия акаунт, ние отговаряме за него. Затова поддръжката започва от деня на стартиране и се плаща седмично. Можете да я спрете по всяко време: тогава прехвърляме приложението във вашия акаунт или го сваляме от публикация." },
    { q: "Защо тестването отнема няколко дни?", a: "Google и Microsoft отхвърлят приложения, които се сриват, водят към счупени връзки или нямат задължителните формуляри. Тестваме на реални телефони, таблет и Windows, за да мине приложението прегледа от първия път, а клиентите ви да видят завършен продукт." },
    { q: "Може ли приложението да приема плащания?", a: "Да. Дигиталните стоки и абонаментите в Android приложение минават през Google Play Billing: свързваме го и проверяваме всяка покупка на сървъра. Физическите стоки и услуги могат да останат при сегашния ви доставчик на плащания." },
    { q: "Колко трае прегледът на магазина?", a: "Срокът се определя от магазините, обикновено от един до няколко дни. Той не влиза в нашите работни дни, а на въпросите на проверяващите отговаряме ние." },
  ],
  finalTitle: "Разкажете ни за приложението си",
  finalText: "Изпратете връзка към сайта си или кратко описание. Ще получите фиксирана цена и дата на стартиране до един работен ден.",
  banner: { badge: "Нова услуга · Google Play · Microsoft Store", title: "Създаваме вашето приложение и го публикуваме в Google Play", desc: "Вашият сайт или уеб услуга става истинско Android приложение в Google Play, публикувано от нашия проверен акаунт за разработчици, Microsoft Store за Windows при заявка. Фиксирана цена и срокове, няколко работни дни тестване на реални устройства, след това седмична поддръжка, за да остане приложението в магазина.", more: "Пакети и цени", express: "Експресно стартиране за 5 работни дни" },
};

const de: AppPublishingTexts = {
  seoTitle: "App im Google Play Store & Microsoft Store veröffentlichen | AI Byte Consult",
  seoDescription: "Wir machen aus Ihrer Website oder Web-App eine Android-App und veröffentlichen sie bei Google Play (und im Microsoft Store) über unser verifiziertes Entwicklerkonto. Ab 249 € in 3 Arbeitstagen; volle Pakete ab 490 € mit 3 Testtagen, danach wöchentliche Betreuung ab 19 €. Express möglich.",
  badge: "Service · Google Play · Microsoft Store",
  title: "Ihre App bei Google Play: gebaut, veröffentlicht und betreut",
  subtitle: "Wir machen aus Ihrer Website, Ihrem Onlineshop oder Webdienst eine echte Android-App, erstellen den Store-Eintrag und veröffentlichen sie über unser verifiziertes Entwicklerkonto von AI Byte Consult, Microsoft Store für Windows auf Wunsch. Für Sie keine Gebühr, keine Verifizierung und kein 14-tägiger geschlossener Test. Nach dem Start bleibt die App in wöchentlicher Betreuung.",
  ctaQuote: "Angebot anfragen",
  ctaProof: "Unsere App bei Google Play",
  proofLine: "Unsere eigenen Produkte veröffentlichen wir genauso: NICS Trading Ecosystem ist bei Google Play verfügbar, drei unserer Apps sind im Microsoft Store.",
  forWhomTitle: "Für wen",
  forWhom: [
    { title: "Unternehmen mit Website", desc: "Shops, Restaurants, Praxen, Agenturen, Schulen: Ihre Kunden finden Sie bei Google Play und behalten Ihr Icon auf dem Handy." },
    { title: "Webdienste und Startups", desc: "Sie haben bereits eine Web-App. Wir bereiten sie für die Stores vor, binden Push-Benachrichtigungen und In-App-Zahlungen an und begleiten die Prüfung." },
    { title: "Privatpersonen und Autoren", desc: "Ein eigenes Projekt, Portfolio, Kurs oder eine Community: schnell über unser Konto veröffentlicht, mit Ihrem Namen und Icon." },
  ],
  packagesTitle: "Pakete und Preise",
  packagesSubtitle: "Festpreis und fester Termin nach einem kurzen Briefing. Tests sind in jedem Paket enthalten.",
  popularLabel: "Am häufigsten gewählt",
  packages: [
    {
      id: "quick",
      name: "Website → App",
      term: "3 Arbeitstage",
      desc: "Ihre funktionierende Website als Android-App bei Google Play, mit Ihrem Logo und Namen. Der schnellste Weg in den Store.",
      items: [
        "Android-App aus Ihrer funktionierenden Website, mit Ihrem Logo, Namen und Farben",
        "Store-Eintrag: Icon, Screenshots und kurze Beschreibung in einer Sprache",
        "1 Arbeitstag Tests auf echten Android-Smartphones",
        "Veröffentlichung über unser verifiziertes Konto, Einreichung und Begleitung der Prüfung",
        "Wöchentliche Betreuung ab dem Starttag",
        "100 % Vorauszahlung, Start am selben Tag",
      ],
    },
    {
      id: "start",
      name: "Google Play Start",
      term: "10 Arbeitstage",
      desc: "Ihre bestehende Website oder Web-App als Android-App bei Google Play.",
      items: [
        "Android-App (.aab) gebaut und signiert, Google Play App Signing eingerichtet",
        "Store-Eintrag: Icon, Feature-Grafik, Screenshots, Beschreibung in einer Sprache",
        "Datensicherheitsformular, Altersfreigabe, Prüfung von Datenschutzerklärung und Kontolöschung",
        "3 Arbeitstage Tests auf echten Android-Smartphones und einem Tablet",
        "Einreichung und Begleitung bis zur Freigabe durch Google",
        "Veröffentlichung über unser verifiziertes Konto: keine Gebühr, keine D-U-N-S und kein 14-tägiger geschlossener Test für Sie",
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
        "Windows-App (MSIX) in unserem Microsoft-Store-Konto",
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
  priceNote: "Preise in Euro. Die Entwicklung zahlen Sie einmal, die Betreuung beginnt am Starttag und wird wöchentlich abgerechnet. Solange die App über unser Konto veröffentlicht ist, zahlen Sie keine Store-Gebühren. Die Prüfzeit legen die Stores fest, meist ein bis einige Tage.",
  expressTitle: "Express-Start",
  expressText:
    "Es eilt? Google Play Start und Google Play + Microsoft Store liefern wir in 5 Arbeitstagen gegen +50 % des Paketpreises. Die Tests werden verkürzt, aber nie ausgelassen.",
  supportTitle: "Wöchentliche Betreuung, immer enthalten",
  supportText: "Ab dem Starttag ist die App in unserer Obhut. Sie gehört zu jedem Paket: Eine App im Store braucht Pflege, sonst blendet der Store sie aus.",
  perWeek: "/ Woche",
  plusWeekly: "+ {price} / Woche Betreuung",
  maintenanceIncluded: "Inklusive",
  maintenanceItems: ["Wöchentliche Prüfung von Absturzberichten, Hängern und Bewertungen, mit kurzem Bericht", "Behebung von Abstürzen und defekten Links innerhalb der Woche", "Richtlinienänderungen, Pflichtformulare und das jährliche Update der Android-Zielversion", "Kleine Änderungen an Texten, Screenshots und Store-Eintrag auf Wunsch", "Die App bleibt in unserem Entwicklerkonto veröffentlicht"],
  stepsTitle: "So arbeiten wir",
  steps: [
    { title: "Briefing und Angebot", time: "Tag 1", desc: "Ein kurzes Gespräch oder Chat: was die App können soll, welche Stores, welche Sprachen. Sie erhalten Festpreis und Termine." },
    { title: "Unterlagen", time: "Tag 1–2", desc: "Sie senden Logo, Texte und Wünsche für die Screenshots. Ein eigenes Entwicklerkonto brauchen Sie nicht: wir veröffentlichen über unseres." },
    { title: "Umsetzung", time: "Tag 2–4", desc: "Wir bauen und signieren die App und erstellen Icons, Screenshots und Texte für den Store." },
    { title: "Tests", time: "Tag 5–7", desc: "Drei Arbeitstage auf echten Geräten: Screens, Links, Anmeldung, Zahlungen, Offline-Verhalten, verschiedene Android-Versionen." },
    { title: "Einreichung und Start", time: "Tag 8–10", desc: "Wir füllen die Store-Formulare aus, reichen die App ein und begleiten die Prüfung bis zur Veröffentlichung." },
  ],
  faqTitle: "Fragen",
  faq: [
    { q: "In wessen Konto wird die App veröffentlicht?", a: "Standardmäßig in unserem: Die App erscheint über das verifizierte Entwicklerkonto der AI Byte Consult Ltd. So entfallen für Sie Gebühr, Verifizierung und der 14-tägige geschlossene Test, und die App ist schneller live. Die App trägt Ihren Namen und Ihr Icon, als Entwickler zeigt der Store AI Byte Consult. Möchten Sie später ein eigenes Konto, übertragen wir die App dorthin. Apps, die die Stores nur lizenzierten Unternehmen erlauben (Banken, Zahlungen, manche Gesundheits-Apps), müssen aus dem Konto des Kunden kommen; dann arbeiten wir in Ihrem." },
    { q: "Warum ist die Betreuung wöchentlich und immer enthalten?", a: "Eine App im Store ist nie endgültig fertig. Google ändert seine Richtlinien und verlangt jedes Jahr eine neuere Android-Zielversion, Absturzberichte und Bewertungen kommen täglich, und Ihre Website ändert sich ebenfalls. Ohne Pflege kann der Store die App ausblenden oder entfernen, und da sie über unser Konto veröffentlicht ist, stehen wir dafür ein. Deshalb beginnt die Betreuung am Starttag und wird wöchentlich abgerechnet. Sie können sie jederzeit beenden: Dann übertragen wir die App in Ihr eigenes Konto oder nehmen sie aus dem Store." },
    { q: "Warum dauern die Tests mehrere Tage?", a: "Google und Microsoft lehnen Apps ab, die abstürzen, defekte Links zeigen oder Pflichtangaben fehlen lassen. Wir testen auf echten Smartphones, einem Tablet und unter Windows, damit die App die Prüfung beim ersten Mal besteht." },
    { q: "Kann die App Zahlungen annehmen?", a: "Ja. Digitale Güter und Abos in einer Android-App laufen über Google Play Billing; wir binden es an und prüfen jeden Kauf auf dem Server. Physische Waren und Dienstleistungen können bei Ihrem bisherigen Zahlungsanbieter bleiben." },
    { q: "Wie lange dauert die Store-Prüfung?", a: "Das legen die Stores fest, meist ein bis einige Tage. Sie zählt nicht zu unseren Arbeitstagen, und Rückfragen der Prüfer beantworten wir für Sie." },
  ],
  finalTitle: "Erzählen Sie uns von Ihrer App",
  finalText: "Senden Sie einen Link zu Ihrer Website oder eine kurze Beschreibung. Festpreis und Starttermin erhalten Sie innerhalb eines Arbeitstages.",
  banner: { badge: "Neuer Service · Google Play · Microsoft Store", title: "Wir bauen Ihre App und veröffentlichen sie bei Google Play", desc: "Ihre Website oder Ihr Webdienst wird zu einer echten Android-App bei Google Play, veröffentlicht über unser verifiziertes Entwicklerkonto, Microsoft Store für Windows auf Wunsch. Festpreis und feste Termine, mehrere Testtage auf echten Geräten, danach wöchentliche Betreuung, damit die App im Store bleibt.", more: "Pakete und Preise", express: "Express-Start in 5 Arbeitstagen" },
};

const es: AppPublishingTexts = {
  seoTitle: "Publica tu app en Google Play y Microsoft Store | AI Byte Consult",
  seoDescription: "Convertimos tu web o aplicación web en una app Android y la publicamos en Google Play (y Microsoft Store) desde nuestra cuenta de desarrollador verificada. Desde 249 € en 3 días laborables; paquetes completos desde 490 € con 3 días de pruebas, y después mantenimiento semanal desde 19 €. Opción exprés disponible.",
  badge: "Servicio · Google Play · Microsoft Store",
  title: "Tu app en Google Play: la creamos, la publicamos y la cuidamos",
  subtitle: "Convertimos tu web, tienda online o servicio web en una app Android real, preparamos la ficha de la tienda y la publicamos desde nuestra cuenta de desarrollador verificada de AI Byte Consult, con Microsoft Store para Windows bajo petición. Sin cuota, sin verificación y sin prueba cerrada de 14 días por tu parte. Tras el lanzamiento la app queda con mantenimiento semanal.",
  ctaQuote: "Pedir presupuesto",
  ctaProof: "Nuestra app en Google Play",
  proofLine: "Publicamos nuestros propios productos igual: NICS Trading Ecosystem está en Google Play y tres de nuestras apps están en Microsoft Store.",
  forWhomTitle: "Para quién",
  forWhom: [
    { title: "Empresas con web", desc: "Tiendas, restaurantes, clínicas, agencias, academias: tus clientes te encuentran en Google Play y mantienen tu icono en el móvil." },
    { title: "Servicios web y startups", desc: "Ya tienes una aplicación web. La preparamos para las tiendas, conectamos notificaciones push y pagos dentro de la app y pasamos la revisión." },
    { title: "Particulares y autores", desc: "Un proyecto personal, un portafolio, un curso o una comunidad: publicado rápido desde nuestra cuenta, con tu nombre y tu icono." },
  ],
  packagesTitle: "Paquetes y precios",
  packagesSubtitle: "Precio y plazo cerrados tras un breve briefing. Las pruebas van incluidas en cada paquete.",
  popularLabel: "El más elegido",
  packages: [
    {
      id: "quick",
      name: "Web → App",
      term: "3 días laborables",
      desc: "Tu web en funcionamiento como app Android en Google Play, con tu logo y tu nombre. El camino más rápido a la tienda.",
      items: [
        "App Android creada a partir de tu web en funcionamiento, con tu logo, nombre y colores",
        "Ficha de la tienda: icono, capturas y una descripción breve en un idioma",
        "1 día laborable de pruebas en móviles Android reales",
        "Publicación desde nuestra cuenta verificada, envío y acompañamiento de la revisión",
        "Mantenimiento semanal desde el día del lanzamiento",
        "Pago 100 % por adelantado, empezamos el mismo día",
      ],
    },
    {
      id: "start",
      name: "Google Play Inicio",
      term: "10 días laborables",
      desc: "Tu web o aplicación web actual como app Android en Google Play.",
      items: [
        "App Android (.aab) creada y firmada, Google Play App Signing configurado",
        "Ficha de la tienda: icono, gráfico destacado, capturas y descripción en un idioma",
        "Formulario de seguridad de datos, clasificación de contenido, revisión de la política de privacidad y del borrado de cuenta",
        "3 días laborables de pruebas en móviles Android reales y una tableta",
        "Envío y acompañamiento durante la revisión de Google",
        "Publicación desde nuestra cuenta verificada: sin cuota, sin D-U-N-S y sin prueba cerrada de 14 días para ti",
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
        "App para Windows (MSIX) en nuestra cuenta de Microsoft Store",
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
  priceNote: "Precios en euros. El desarrollo se paga una vez; el mantenimiento empieza el día del lanzamiento y se cobra cada semana. Mientras la app esté publicada desde nuestra cuenta no pagas tarifas de las tiendas. El plazo de revisión lo fijan las tiendas, normalmente de uno a varios días.",
  expressTitle: "Lanzamiento exprés",
  expressText:
    "¿Lo necesitas antes? Google Play Inicio y Google Play + Microsoft Store pueden estar listos en 5 días laborables por un +50 % del precio del paquete. Las pruebas se acortan, nunca se omiten.",
  supportTitle: "Mantenimiento semanal, siempre incluido",
  supportText: "Desde el día del lanzamiento la app queda a nuestro cuidado. Forma parte de cada paquete: una app en la tienda necesita mantenimiento, si no la tienda la oculta.",
  perWeek: "/ semana",
  plusWeekly: "+ {price} / semana de mantenimiento",
  maintenanceIncluded: "Incluido",
  maintenanceItems: ["Revisión semanal de informes de fallos, bloqueos y reseñas, con un breve informe", "Corrección de fallos y enlaces rotos en la misma semana", "Cambios de políticas de la tienda, formularios obligatorios y la actualización anual de la versión objetivo de Android", "Pequeños cambios de textos, capturas y ficha bajo petición", "La app se mantiene publicada en nuestra cuenta de desarrollador"],
  stepsTitle: "Cómo trabajamos",
  steps: [
    { title: "Briefing y presupuesto", time: "Día 1", desc: "Una llamada o chat breve: qué debe hacer la app, en qué tiendas y en qué idiomas. Recibes precio y fechas cerrados." },
    { title: "Materiales", time: "Días 1–2", desc: "Nos envías el logo, los textos y tus ideas para las capturas. No necesitas cuenta de desarrollador: publicamos desde la nuestra." },
    { title: "Desarrollo", time: "Días 2–4", desc: "Construimos y firmamos la app y preparamos iconos, capturas y textos para la tienda." },
    { title: "Pruebas", time: "Días 5–7", desc: "Tres días laborables en dispositivos reales: pantallas, enlaces, inicio de sesión, pagos, uso sin conexión y distintas versiones de Android." },
    { title: "Envío y lanzamiento", time: "Días 8–10", desc: "Rellenamos los formularios de la tienda, enviamos la app y la acompañamos en la revisión hasta que se publica." },
  ],
  faqTitle: "Preguntas",
  faq: [
    { q: "¿En qué cuenta se publica la app?", a: "Por defecto en la nuestra: la app se publica desde la cuenta de desarrollador verificada de AI Byte Consult Ltd, así te ahorras la cuota, la verificación y la prueba cerrada de 14 días, y la app sale antes. La app lleva tu nombre y tu icono; la tienda muestra AI Byte Consult como desarrollador. Si más adelante quieres tu propia cuenta, te la transferimos. Las apps que las tiendas reservan a empresas con licencia (banca, pagos, algunas de salud) deben publicarse desde la cuenta del cliente; en ese caso trabajamos en la tuya." },
    { q: "¿Por qué el mantenimiento es semanal y siempre va incluido?", a: "Una app en la tienda nunca está terminada del todo. Google cambia sus políticas y exige cada año una versión objetivo de Android más nueva, los informes de fallos y las reseñas llegan cada día y tu web también cambia. Sin cuidado, la tienda puede ocultar o retirar la app, y como se publica desde nuestra cuenta, respondemos por ella. Por eso el mantenimiento empieza el día del lanzamiento y se cobra cada semana. Puedes pararlo cuando quieras: entonces transferimos la app a tu propia cuenta o la retiramos." },
    { q: "¿Por qué las pruebas duran varios días?", a: "Google y Microsoft rechazan apps que fallan, tienen enlaces rotos o no completan los formularios obligatorios. Probamos en móviles reales, una tableta y Windows para que la app pase la revisión a la primera." },
    { q: "¿La app puede cobrar pagos?", a: "Sí. Los productos digitales y las suscripciones dentro de una app Android pasan por Google Play Billing; lo conectamos y verificamos cada compra en el servidor. Los productos físicos y los servicios pueden seguir con tu proveedor de pagos actual." },
    { q: "¿Cuánto tarda la revisión de la tienda?", a: "Lo fijan las tiendas, normalmente de uno a varios días. No cuenta en nuestros días laborables y respondemos por ti a las preguntas de los revisores." },
  ],
  finalTitle: "Cuéntanos sobre tu app",
  finalText: "Envía un enlace a tu web o una breve descripción. Recibirás precio cerrado y fecha de lanzamiento en un día laborable.",
  banner: { badge: "Nuevo servicio · Google Play · Microsoft Store", title: "Creamos tu app y la publicamos en Google Play", desc: "Tu web o servicio web se convierte en una app Android real en Google Play, publicada desde nuestra cuenta de desarrollador verificada, con Microsoft Store para Windows bajo petición. Precio y fechas cerrados, varios días laborables de pruebas en dispositivos reales y después mantenimiento semanal para que la app siga en la tienda.", more: "Paquetes y precios", express: "Lanzamiento exprés en 5 días laborables" },
};

export const appPublishingTexts: Record<Phase1Lang, AppPublishingTexts> = { en, ru, bg, de, es };


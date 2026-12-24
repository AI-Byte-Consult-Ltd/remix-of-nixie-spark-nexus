import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { subPageTranslations } from "../src/contexts/subPageTranslations.ts";
import { buildBlog } from "./blog.mjs";
import { windowsAppTexts, WINDOWS_APP_LANGS, WINDOWS_APP_DOWNLOAD } from "../src/i18n/windowsApp.ts";
import { PHASE1_LANGS } from "../src/i18n/phasedSeo.ts";
import { isHiddenLang, isHiddenLangPath, visibleAlternates } from "../src/i18n/hiddenLangs.ts";
import { tradingSoftwareTexts } from "../src/i18n/tradingSoftware.ts";
import { ecosystemTexts } from "../src/i18n/ecosystem.ts";
import { aboutTexts } from "../src/i18n/aboutPage.ts";
import { appPublishingTexts, APP_PACKAGE_PRICES } from "../src/i18n/appPublishing.ts";

const distDir = path.resolve("dist");
const basePath = path.join(distDir, "index.html");
const baseHtml = await readFile(basePath, "utf8");
const siteUrl = "https://aibyteconsult.com";
const defaultImage = `${siteUrl}/android-chrome-512x512.png`;

// Every language the site supports, sourced once here — everything below
// (routes, hreflang groups, sitemap entries, translated title/description
// and FAQ schema) is derived from this list and from
// src/contexts/subPageTranslations.ts, never hand-duplicated per language.
// See src/contexts/LanguageContext.tsx's Language type and URL_LANGUAGES.
const ALL_LANGUAGES = ["en", "de", "fr", "ar", "zh", "pl", "tr", "it", "bg", "ru", "es", "pt"];
const OG_LOCALE = {
  en: "en_US", de: "de_DE", fr: "fr_FR", ar: "ar_SA", zh: "zh_CN",
  pl: "pl_PL", tr: "tr_TR", it: "it_IT", bg: "bg_BG", ru: "ru_RU",
  es: "es_ES", pt: "pt_BR",
};

const t = (lang, key) => subPageTranslations[lang]?.[key] ?? subPageTranslations.en[key];

// GitHub Pages serves every route from <route>/index.html and answers the
// bare "/trading" with a 301 to "/trading/". Canonicals, hreflang and the
// sitemap must name the URL that answers 200, or Google sees every page as a
// redirect (Search Console: "Redirect error", "Discovered – not indexed").
const urlFor = (route) => (route === "/" ? `${siteUrl}/` : `${siteUrl}${route}/`);

const localePath = (lang, base) => {
  if (lang === "en") return base;
  return base === "/" ? `/${lang}` : `/${lang}${base}`;
};

// Builds the hreflang group for a base route ("/" or "/trading"): every
// supported language pointing at its own path, plus x-default pointing at
// the English (unprefixed) one — Google's hreflang requirement is that
// each variant lists every variant, itself included.
const alternatesFor = (base) => [
  ...ALL_LANGUAGES.map((lang) => ({ lang, path: localePath(lang, base) })),
  { lang: "x-default", path: base },
];

const homeAlternates = alternatesFor("/");
const tradingAlternates = alternatesFor("/trading");
const videoAlternates = alternatesFor("/nics-video");
const studioAlternates = alternatesFor("/nics-studio");

// Public profiles of the company, listed as Organization.sameAs so search
// engines can tie them to the site.
const SAME_AS = [
  "https://t.me/TravelTradeBook",
  "https://t.me/nics_ai_bot",
  "https://www.youtube.com/channel/UCfC75nacgk2RLwaRm1Q0NIg",
  "https://x.com/EarthAuthor",
];

const organizationNode = {
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "AI Byte Consult Ltd",
  alternateName: "AI Byte Consult",
  url: `${siteUrl}/`,
  logo: defaultImage,
  email: "info@aibyteconsult.com",
  telephone: "+359988899109",
  foundingDate: "2011",
  address: { "@type": "PostalAddress", addressCountry: "BG" },
  areaServed: "Worldwide",
  sameAs: SAME_AS,
};

const websiteNode = {
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: `${siteUrl}/`,
  name: "AI Byte Consult",
  inLanguage: ALL_LANGUAGES.filter((lang) => !isHiddenLang(lang)),
  publisher: { "@id": `${siteUrl}/#organization` },
};

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [organizationNode, websiteNode],
};

// Every page carries the Organization and WebSite nodes in its own graph, so
// the publisher/isPartOf @id references below always resolve on that page.
const withSiteNodes = (nodes) => ({
  "@context": "https://schema.org",
  "@graph": [organizationNode, websiteNode, ...nodes],
});

const videoSchema = (canonical, lang) =>
  withSiteNodes([
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/nics-video#software`,
      name: "NICS Video",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Web",
      url: canonical,
      inLanguage: lang,
      description: t(lang, "seo.nicsvideo.description"),
      provider: { "@id": `${siteUrl}/#organization` },
      offers: [
        { "@type": "Offer", name: "Free start — 10 credits", price: "0", priceCurrency: "EUR" },
        { "@type": "Offer", name: "Start — 60 credits / 30 days", price: "14.99", priceCurrency: "EUR" },
        { "@type": "Offer", name: "Creator — 250 credits / 30 days", price: "34.99", priceCurrency: "EUR" },
        { "@type": "Offer", name: "Pro — 700 credits / 30 days", price: "69.99", priceCurrency: "EUR" },
      ],
    },
  ]);

const studioSchema = (canonical, lang) =>
  withSiteNodes([
    {
      "@type": "WebApplication",
      "@id": `${siteUrl}/nics-studio#software`,
      name: "NICS Studio",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Web",
      browserRequirements: "Requires a current Chrome, Edge or Safari with WebCodecs",
      url: canonical,
      inLanguage: lang,
      description: t(lang, "seo.nicsstudio.description"),
      provider: { "@id": `${siteUrl}/#organization` },
    },
  ]);

const tradingSchema = (canonical, lang) => withSiteNodes([
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/trading#software`,
      name: "NICS Trading Ecosystem",
      applicationCategory: "FinanceApplication",
      operatingSystem: "Windows, Web, Telegram",
      url: canonical,
      description: t(lang, "tradingpage.schema.description"),
      provider: { "@id": `${siteUrl}/#organization` },
      featureList: [
        "Entry, Stop Loss and TP1–TP4",
        "Gold, silver, forex, Brent oil, crypto, US stocks and indices",
        "Windows app and web dashboard",
        "On-demand analysis of one instrument",
        "Trade lifecycle tracking: TP, SL and breakeven",
        "Public verified track record",
        "Telegram bot and Mini App delivery",
      ],
    },
    {
      "@type": "OfferCatalog",
      name: "NICS Trading Ecosystem access plans",
      itemListElement: [
        // Must match src/data/nicsTraderPlans.ts and the n8n price keys.
        { "@type": "Offer", name: "NICS Trading Ecosystem subscription — 7-day trial, then €19.99/month", price: "1.99", priceCurrency: "EUR", url: "https://aibyteconsult.com/trading/#nics-trader-plans" },
        { "@type": "Offer", name: "NICS Trading Ecosystem subscription — monthly, auto-renews", price: "19.99", priceCurrency: "EUR", url: "https://aibyteconsult.com/trading/#nics-trader-plans" },
        { "@type": "Offer", name: "NICS Trading Ecosystem one-time pass — 7 days, no renewal", price: "9", priceCurrency: "EUR", url: "https://aibyteconsult.com/trading/#nics-trader-plans" },
        { "@type": "Offer", name: "NICS Trading Ecosystem one-time pass — 30 days, no renewal", price: "29", priceCurrency: "EUR", url: "https://aibyteconsult.com/trading/#nics-trader-plans" },
        { "@type": "Offer", name: "NICS Trading Ecosystem one-time pass — 90 days, no renewal", price: "69", priceCurrency: "EUR", url: "https://aibyteconsult.com/trading/#nics-trader-plans" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [1, 2, 3, 4, 5, 6].map((n) => ({
        "@type": "Question",
        name: t(lang, `tradingpage.faq${n}.q`),
        acceptedAnswer: { "@type": "Answer", text: t(lang, `tradingpage.faq${n}.a`) },
      })),
    },
]);

// Home (/), /trading, /nics-video and /nics-studio exist in every supported language — see
// src/App.tsx's routes and src/contexts/LanguageContext.tsx's
// getLocalizedSeoMeta(). Every other route below stays English-only.
const localizedPages = ALL_LANGUAGES.flatMap((lang) => {
  const homeRoute = localePath(lang, "/");
  const tradingRoute = localePath(lang, "/trading");
  const videoRoute = localePath(lang, "/nics-video");
  const studioRoute = localePath(lang, "/nics-studio");
  return [
    {
      route: homeRoute,
      title: t(lang, "seo.home.title"),
      description: t(lang, "seo.home.description"),
      type: "website",
      lang,
      locale: OG_LOCALE[lang],
      ogImage: `${siteUrl}/og-home.jpg`,
      alternates: homeAlternates,
      schema: homeSchema,
    },
    {
      route: tradingRoute,
      app: "trading",
      title: t(lang, "tradingpage.seo.title"),
      description: t(lang, "tradingpage.seo.description"),
      type: "product",
      lang,
      locale: OG_LOCALE[lang],
      // No dedicated og-trading.jpg exists yet — reuse the real home banner
      // rather than point social previews at a missing file.
      ogImage: `${siteUrl}/og-trading.jpg`,
      ogImageAlt: "NICS Trading Ecosystem — structured technical analysis in Telegram",
      alternates: tradingAlternates,
      schema: tradingSchema(urlFor(tradingRoute), lang),
    },
    {
      route: videoRoute,
      app: "video",
      title: t(lang, "seo.nicsvideo.title"),
      description: t(lang, "seo.nicsvideo.description"),
      type: "website",
      lang,
      locale: OG_LOCALE[lang],
      ogImage: `${siteUrl}/og-video.jpg`,
      ogImageAlt: "NICS Video — raw clips in, ready Shorts and YouTube videos out",
      alternates: videoAlternates,
      schema: videoSchema(urlFor(videoRoute), lang),
    },
    {
      route: studioRoute,
      app: "video",
      title: t(lang, "seo.nicsstudio.title"),
      description: t(lang, "seo.nicsstudio.description"),
      type: "website",
      lang,
      locale: OG_LOCALE[lang],
      ogImage: `${siteUrl}/og-video.jpg`,
      ogImageAlt: "NICS Studio — online video editor",
      alternates: studioAlternates,
      schema: studioSchema(urlFor(studioRoute), lang),
    },
  ];
});

// Free subtitles tool (src/pages/Subtitles.tsx): English, Russian and
// Bulgarian versions, each listing the other two as alternates.
const subtitlesAlternates = [
  ...["en", "ru", "bg"].map((lang) => ({ lang, path: localePath(lang, "/subtitles") })),
  { lang: "x-default", path: "/subtitles" },
];
const subtitlesPages = [
  { lang: "en", title: "Free subtitles for your video online — NICS Video", description: "Add subtitles to a clip up to 1 minute for free: speech is recognised right in your browser, the video is not uploaded anywhere. Download the video with subtitles and an .srt file." },
  { lang: "ru", title: "Субтитры к видео онлайн бесплатно — NICS Video", description: "Бесплатно добавьте субтитры к ролику до 1 минуты: речь распознаётся прямо в вашем браузере, видео никуда не загружается. Скачайте ролик с субтитрами и файл .srt." },
  { lang: "bg", title: "Безплатни субтитри за видео онлайн — NICS Video", description: "Добавете безплатно субтитри към клип до 1 минута: речта се разпознава направо в браузъра ви, видеото не се качва никъде. Изтеглете видеото със субтитри и .srt файл." },
].map((page) => ({
  ...page,
  route: localePath(page.lang, "/subtitles"),
  app: "video",
  type: "website",
  schemaType: "WebApplication",
  locale: OG_LOCALE[page.lang],
  ogImage: `${siteUrl}/og-video.jpg`,
  alternates: subtitlesAlternates,
}));

// NICS Trading Ecosystem Windows app page (src/pages/NicsWindowsApp.tsx): phased SEO
// languages only (WINDOWS_APP_LANGS in src/i18n/windowsApp.ts), each listing
// the others as alternates.
const windowsAlternates = [
  ...WINDOWS_APP_LANGS.map((lang) => ({ lang, path: localePath(lang, "/nics-windows-app") })),
  { lang: "x-default", path: "/nics-windows-app" },
];
const windowsPages = WINDOWS_APP_LANGS.map((lang) => {
  const tx = windowsAppTexts[lang];
  const route = localePath(lang, "/nics-windows-app");
  return {
    route,
    app: "trading",
    lang,
    locale: OG_LOCALE[lang],
    title: tx.seoTitle,
    description: tx.seoDescription,
    type: "website",
    ogImage: `${siteUrl}/og-trading.jpg`,
    ogImageAlt: "NICS Trading Ecosystem for Windows",
    alternates: windowsAlternates,
    schema: withSiteNodes([
      {
        "@type": "SoftwareApplication",
        name: "NICS Trading Ecosystem for Windows",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Windows 10, Windows 11",
        downloadUrl: `${siteUrl}${WINDOWS_APP_DOWNLOAD}`,
        url: urlFor(route),
        inLanguage: lang,
        description: tx.seoDescription,
        publisher: { "@id": `${siteUrl}/#organization` },
        offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
      },
      {
        "@type": "FAQPage",
        mainEntity: tx.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ]),
  };
});

// Level-A commercial pages of the 2026-11-07 SEO plan, phase 1 languages
// only (src/i18n/phasedSeo.ts). Each language lists the others as alternates.
const faqNode = (faq) => ({
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
});
const phasedPages = (base, build) => {
  const alternates = [
    ...PHASE1_LANGS.map((lang) => ({ lang, path: localePath(lang, base) })),
    { lang: "x-default", path: base },
  ];
  return PHASE1_LANGS.map((lang) => {
    const route = localePath(lang, base);
    return { route, lang, locale: OG_LOCALE[lang], type: "website", alternates, ...build(lang, urlFor(route)) };
  });
};
const softwarePages = phasedPages("/nics-trading-software", (lang, url) => {
  const tx = tradingSoftwareTexts[lang];
  return {
    app: "trading",
    title: tx.seoTitle,
    description: tx.seoDescription,
    ogImage: `${siteUrl}/og-trading.jpg`,
    ogImageAlt: "NICS Trading Ecosystem — AI trading software",
    schema: withSiteNodes([
      {
        "@type": "SoftwareApplication",
        name: "NICS Trading Ecosystem",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Windows, Web, Telegram",
        url,
        inLanguage: lang,
        description: tx.seoDescription,
        publisher: { "@id": `${siteUrl}/#organization` },
        offers: { "@type": "Offer", price: "1.99", priceCurrency: "EUR", url: `${urlFor(localePath(lang, "/trading"))}#nics-trader-plans` },
      },
      faqNode(tx.faq),
    ]),
  };
});
const ecosystemPages = phasedPages("/nics-ecosystem", (lang, url) => {
  const tx = ecosystemTexts[lang];
  return {
    title: tx.seoTitle,
    description: tx.seoDescription,
    schema: withSiteNodes([
      { "@type": "WebPage", name: tx.seoTitle, description: tx.seoDescription, url, inLanguage: lang, isPartOf: { "@id": `${siteUrl}/#website` }, publisher: { "@id": `${siteUrl}/#organization` } },
      faqNode(tx.faq),
    ]),
  };
});
const aboutPages = phasedPages("/about", (lang, url) => {
  const tx = aboutTexts[lang];
  return {
    title: tx.seoTitle,
    description: tx.seoDescription,
    ogImage: `${siteUrl}/og-about.jpg`,
    schema: withSiteNodes([
      { "@type": "AboutPage", name: tx.seoTitle, description: tx.seoDescription, url, inLanguage: lang, about: { "@id": `${siteUrl}/#organization` }, isPartOf: { "@id": `${siteUrl}/#website` } },
    ]),
  };
});

// Service: apps for clients on Google Play / Microsoft Store (2026-12-18).
const appPublishingPages = phasedPages("/app-publishing", (lang, url) => {
  const tx = appPublishingTexts[lang];
  return {
    title: tx.seoTitle,
    description: tx.seoDescription,
    ogImage: `${siteUrl}/android-chrome-512x512.png`,
    schema: withSiteNodes([
      {
        "@type": "Service",
        name: tx.seoTitle.split(" | ")[0],
        serviceType: "Mobile app publishing on Google Play and Microsoft Store",
        url,
        inLanguage: lang,
        description: tx.seoDescription,
        provider: { "@id": `${siteUrl}/#organization` },
        areaServed: "Worldwide",
        offers: tx.packages.map((p) => ({ "@type": "Offer", name: p.name, price: String(APP_PACKAGE_PRICES[p.id]), priceCurrency: "EUR" })),
      },
      faqNode(tx.faq),
    ]),
  };
});

const pages = [
  ...localizedPages,
  ...appPublishingPages,
  ...windowsPages,
  ...softwarePages,
  ...ecosystemPages,
  ...aboutPages,
  ...subtitlesPages,
  {
    route: "/estate",
    title: "NICS Real Estate — AI Property Solutions | AI Byte Consult",
    description:
      "AI-powered real estate solutions for property analysis, digital workflows, market intelligence and secure transaction support.",
    type: "website",
    schemaType: "Service",
    ogImage: `${siteUrl}/og-estate.jpg`,
  },
  {
    route: "/terms",
    title: "Terms of Service & Trading Risk Disclosures — AI Byte Consult",
    description:
      "Read the terms of service, AI limitations, trading risk disclosures, affiliate notices and legal information for AI Byte Consult.",
    type: "website",
    schemaType: "WebPage",
  },
  {
    route: "/privacy",
    title: "Privacy Policy — AI Byte Consult",
    description:
      "How AI Byte Consult Ltd. collects, uses, shares, and protects personal data across our website, Telegram bot, NICS Trading Ecosystem Mini App, and connected Meta/Threads account.",
    type: "website",
    schemaType: "WebPage",
  },
  {
    route: "/delete",
    title: "Data Deletion Instructions — AI Byte Consult",
    description:
      "How to request deletion of your data connected to AI Byte Consult Ltd. applications, including data received through Meta/Threads platform integrations.",
    type: "website",
    schemaType: "WebPage",
  },
  {
    route: "/nics-multimedia",
    title: "NICS Multimedia — Original Music by Aleksandr Tochilov",
    description:
      "NICS Multimedia is AI Byte Consult's in-house music system. \"Just Live\" — lyrics and visual direction by Aleksandr Tochilov, produced by NICS Multimedia.",
    type: "music.album",
    schemaType: "MusicAlbum",
  },
  {
    route: "/nics-games",
    title: "NICS Games — Game Development by AI Byte Consult | AquaTerra World",
    description:
      "NICS Games is the games studio of AI Byte Consult. Our first game, AquaTerra World, is a free living simulation world co-run by our own NICS AI: browser, Windows and Android.",
    type: "website",
    schemaType: "WebPage",
  },
  {
    route: "/nics-forge",
    title: "Alessandro Studio — AI-Designed, 3D-Printed Products",
    description:
      "Alessandro Studio is part of the NICS AI ecosystem: ready-made 3D-printed pieces and a custom AI studio that turns your photo into a 3D model we print and ship to you.",
    type: "website",
    schemaType: "Organization",
  },
];

// Pixel sizes of the social preview images in public/, so og:image can carry
// width/height (lets Facebook/Telegram/LinkedIn render the card on first share).
const OG_IMAGE_SIZES = {
  "/og-home.jpg": [1200, 630],
  "/og-trading.jpg": [1200, 630],
  "/og-video.jpg": [1200, 630],
  "/og-about.jpg": [1200, 630],
  "/og-estate.jpg": [1200, 630],
  "/android-chrome-512x512.png": [512, 512],
};

const APP_HEAD = {
  trading: { manifest: "/trading.webmanifest", icon: "/apps/trading-apple-touch.png", title: "NICS Trading Ecosystem" },
  video: { manifest: "/nics-video.webmanifest", icon: "/apps/video-apple-touch.png", title: "NICS Video" },
};

const escapeAttribute = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const removeManagedTags = (html) =>
  html
    .replace(/\s*<title>[\s\S]*?<\/title>/gi, "")
    .replace(/\s*<meta\s+(?:name|property)=["'](?:description|robots|googlebot|og:[^"']+|twitter:[^"']+)["'][^>]*>/gi, "")
    .replace(/\s*<link\s+rel=["']canonical["'][^>]*>/gi, "")
    .replace(/\s*<script\s+type=["']application\/ld\+json["']>[\s\S]*?<\/script>/gi, "");

const pageSchema = (page, canonical) =>
  page.schema ||
  withSiteNodes([
    {
      "@type": page.schemaType || "WebPage",
      name: page.title,
      description: page.description,
      url: canonical,
      isPartOf: { "@id": `${siteUrl}/#website` },
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ]);

// Plain-HTML first paint inside #root: the page's own heading, summary and
// links to the main sections. React replaces it on mount; until then (and for
// crawlers that do not run JavaScript: Bing, GPTBot and other AI crawlers,
// link previews) the page is not an empty <div>.
const NAV = [
  { base: "/", label: "AI Byte Consult" },
  { base: "/trading", label: "NICS Trading Ecosystem" },
  { base: "/nics-windows-app", label: "Windows app", langs: [...WINDOWS_APP_LANGS] },
  { base: "/nics-video", label: "NICS Video" },
  { base: "/nics-studio", label: "NICS Studio" },
  { base: "/nics-trading-software", label: "AI trading software", langs: [...PHASE1_LANGS] },
  { base: "/nics-ecosystem", label: "NICS AI Ecosystem", langs: [...PHASE1_LANGS] },
  { base: "/about", label: "About", langs: [...PHASE1_LANGS] },
  { base: "/app-publishing", label: "Apps on Google Play", langs: [...PHASE1_LANGS] },
  { base: "/blog", label: "Articles", langs: ["en", "ru", "bg"] },
  { base: "/journal", label: "Dev Journal", langs: ["en", "ru", "bg"] },
];
// Extra plain-HTML sections under the heading, so the no-JavaScript version
// of a page is not a two-line stub (Bing Webmaster: "insufficient content"
// on /pl/ and /tr/, 2026-11-12). Only text that the rendered page also
// carries, in the page's own language: the product summaries on the home
// pages and the FAQ on the trading pages.
const staticSections = (page) => {
  const lang = page.lang || "en";
  const base = page.route === "/" || page.route === `/${lang}` ? "/" : page.route.replace(new RegExp(`^/${lang}(?=/)`), "");
  if (base === "/") {
    return [
      { href: localePath(lang, "/trading"), title: t(lang, "tradingpage.seo.title"), text: `${t(lang, "tradingpage.seo.description")} ${t(lang, "tradingpage.schema.description")}` },
      { href: localePath(lang, "/nics-video"), title: t(lang, "seo.nicsvideo.title"), text: t(lang, "seo.nicsvideo.description") },
      { href: localePath(lang, "/nics-studio"), title: t(lang, "seo.nicsstudio.title"), text: t(lang, "seo.nicsstudio.description") },
    ];
  }
  if (base === "/trading") {
    return [1, 2, 3, 4, 5, 6].map((n) => ({ title: t(lang, `tradingpage.faq${n}.q`), text: t(lang, `tradingpage.faq${n}.a`) }));
  }
  return [];
};
const staticBody = (page) => {
  const lang = page.lang || "en";
  const links = NAV.map(
    (item) => {
      const own = item.enOnly || (item.langs && !item.langs.includes(lang)) ? item.base : localePath(lang, item.base);
      return `<a href="${urlFor(own)}">${escapeAttribute(item.label)}</a>`;
    },
  ).join(" · ");
  const sections = staticSections(page)
    .filter((section) => section.title && section.text)
    .map((section) => {
      const heading = section.href ? `<a href="${urlFor(section.href)}">${escapeAttribute(section.title)}</a>` : escapeAttribute(section.title);
      return `<h2 style="font-size:20px;line-height:1.3;margin-top:28px">${heading}</h2><p style="font-size:16px;line-height:1.6;color:#475569">${escapeAttribute(section.text)}</p>`;
    })
    .join("");
  return `<div style="max-width:720px;margin:0 auto;padding:96px 16px;font-family:system-ui,sans-serif;color:#0f172a"><h1 style="font-size:28px;line-height:1.25">${escapeAttribute(page.title)}</h1><p style="font-size:16px;line-height:1.6;color:#475569">${escapeAttribute(page.description)}</p>${sections}<nav style="font-size:14px;line-height:2;margin-top:28px">${links}</nav></div>`;
};

// Pages of a hidden language (src/i18n/hiddenLangs.ts) are still written, so
// old links open, but they are noindex and out of the sitemap, and no page
// lists them as an hreflang alternate.
const isHiddenPage = (page) => isHiddenLang(page.lang) || isHiddenLangPath(page.route);

const renderPage = (page, noindexArg = false) => {
  const noindex = noindexArg || isHiddenPage(page);
  const canonical = urlFor(page.route);
  const clean = removeManagedTags(baseHtml);
  const robots = noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large";
  const schema = JSON.stringify(pageSchema(page, canonical)).replaceAll("<", "\\u003c");
  // A noindex page (currently only the 404 page) must not declare a canonical:
  // Google treats "index this canonical URL" + "noindex me" as conflicting signals,
  // and every crawled not-found path pointing the same canonical at /404 produced
  // exactly that "multiple conflicting canonical URLs" warning in Search Console.
  const canonicalTag = noindex ? "" : `\n    <link rel="canonical" href="${canonical}" />`;
  const ogUrlTag = noindex ? "" : `\n    <meta property="og:url" content="${canonical}" />`;
  const alternateTags = noindex
    ? ""
    : visibleAlternates(page.alternates || [])
        .map((alt) => `\n    <link rel="alternate" hreflang="${alt.lang}" href="${urlFor(alt.path)}" />`)
        .join("");
  const image = page.ogImage || defaultImage;
  const size = OG_IMAGE_SIZES[image.replace(siteUrl, "")];
  const ogImageSize = size
    ? `\n    <meta property="og:image:width" content="${size[0]}" />\n    <meta property="og:image:height" content="${size[1]}" />`
    : "";

  const tags = `
    <title>${escapeAttribute(page.title)}</title>
    <meta name="description" content="${escapeAttribute(page.description)}" />
    <meta name="robots" content="${robots}" />
    <meta name="googlebot" content="${robots}" />${canonicalTag}${alternateTags}
    <meta property="og:site_name" content="AI Byte Consult" />
    <meta property="og:locale" content="${page.locale || "en_US"}" />
    <meta property="og:type" content="${page.type}" />
    <meta property="og:title" content="${escapeAttribute(page.title)}" />
    <meta property="og:description" content="${escapeAttribute(page.description)}" />${ogUrlTag}
    <meta property="og:image" content="${image}" />
    <meta property="og:image:alt" content="${escapeAttribute(page.ogImageAlt || "AI Byte Consult and the NICS AI Ecosystem")}" />${ogImageSize}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@EarthAuthor" />
    <meta name="twitter:title" content="${escapeAttribute(page.title)}" />
    <meta name="twitter:description" content="${escapeAttribute(page.description)}" />
    <meta name="twitter:image" content="${image}" />
    <script type="application/ld+json">${schema}</script>`;

  // /trading and /nics-video (+ /nics-studio) install as their own apps:
  // same mapping as APP_HEAD in src/lib/installableApp.ts.
  const appHead = APP_HEAD[page.app];
  const withAppHead = appHead
    ? clean
        .replace('href="/site.webmanifest"', `href="${appHead.manifest}"`)
        .replace('href="/apple-touch-icon.png"', `href="${appHead.icon}"`)
        .replace('name="apple-mobile-web-app-title" content="AI Byte Consult"', `name="apple-mobile-web-app-title" content="${appHead.title}"`)
    : clean;

  const htmlLang = page.lang || "en";
  return withAppHead
    .replace('<html lang="en">', `<html lang="${htmlLang}"${htmlLang === "ar" ? ' dir="rtl"' : ""}>`)
    .replace("</head>", `${tags}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${staticBody(page)}</div>`);
};

for (const page of pages) {
  const html = renderPage(page);

  if (page.route === "/") {
    await writeFile(basePath, html, "utf8");
    continue;
  }

  const routeDirectory = path.join(distDir, page.route.slice(1));
  await mkdir(routeDirectory, { recursive: true });
  await writeFile(path.join(routeDirectory, "index.html"), html, "utf8");
}

// Link-in-bio pages for social profiles (src/pages/Go.tsx): served as real
// files so the profile link answers 200, but noindex and kept out of the
// sitemap, they only repeat the product pages.
const goPages = [
  { lang: "en", title: "Alexander Lunin — AI Byte Consult", description: "Free first steps: video editing from your clips, gold and forex technical analysis in Telegram, a business automation review." },
  { lang: "ru", title: "Александр Лунин — AI Byte Consult", description: "Бесплатный первый шаг: монтаж ролика из ваших клипов, теханализ по золоту и форексу в Telegram, разбор автоматизации бизнеса." },
  { lang: "bg", title: "Александър Лунин — AI Byte Consult", description: "Безплатна първа стъпка: видео от вашите клипове, технически анализ за злато и форекс в Telegram, преглед на автоматизацията на бизнеса." },
];
for (const go of goPages) {
  const route = localePath(go.lang, "/go");
  const html = renderPage({ route, type: "website", schemaType: "ProfilePage", locale: OG_LOCALE[go.lang], ...go }, true);
  await mkdir(path.join(distDir, route.slice(1)), { recursive: true });
  await writeFile(path.join(distDir, route.slice(1), "index.html"), html, "utf8");
}

// NICS Trading Ecosystem card trial checkout (src/pages/Trial.tsx), opened from the bot
// and as Revolut's return URL: a real file so it answers 200, noindex, not in the sitemap.
{
  const html = renderPage({ route: "/trial", type: "website", schemaType: "WebPage", locale: OG_LOCALE.en, lang: "en",
    title: "NICS Trading Ecosystem — 7 days for €1.99", description: "Start the NICS Trading Ecosystem trial: 7 days of full access for €1.99, then €19.99 a month, cancel any time in the bot." }, true);
  await mkdir(path.join(distDir, "trial"), { recursive: true });
  await writeFile(path.join(distDir, "trial", "index.html"), html, "utf8");
}

// Telegram Mini App entry (/nics-app, src/App.tsx): a real file so Telegram and
// old links get 200 instead of the 404 page; noindex, not in the sitemap.
// Outside Telegram the page itself forwards to the web cabinet.
{
  const html = renderPage({ route: "/nics-app", type: "website", schemaType: "WebPage", locale: OG_LOCALE.en, lang: "en",
    title: "NICS Trading Ecosystem Mini App", description: "NICS Trading Ecosystem inside Telegram. In a browser, use the web dashboard at aibyteconsult.com/cabinet." }, true);
  await mkdir(path.join(distDir, "nics-app"), { recursive: true });
  await writeFile(path.join(distDir, "nics-app", "index.html"), html, "utf8");
}

const notFound = renderPage(
  {
    route: "/404",
    title: "Page Not Found — AI Byte Consult",
    description: "The requested page could not be found.",
    type: "website",
    schemaType: "WebPage",
  },
  true,
);
await writeFile(path.join(distDir, "404.html"), notFound, "utf8");

// Sitemap priority/changefreq per route. Anything not listed here (e.g. /privacy,
// /delete) still gets a sitemap entry with sensible low-priority defaults below —
// previously those pages existed but were missing from sitemap.xml entirely.
const sitemapMeta = {
  "/": { priority: "1.0", changefreq: "weekly" },
  "/trading": { priority: "0.95", changefreq: "weekly" },
  "/nics-ecosystem": { priority: "0.9", changefreq: "weekly" },
  "/about": { priority: "0.85", changefreq: "monthly" },
  "/estate": { priority: "0.8", changefreq: "monthly" },
  "/nics-multimedia": { priority: "0.5", changefreq: "monthly" },
  "/nics-forge": { priority: "0.5", changefreq: "monthly" },
  "/nics-games": { priority: "0.8", changefreq: "weekly" },
  "/nics-video": { priority: "0.8", changefreq: "weekly" },
  "/nics-studio": { priority: "0.6", changefreq: "monthly" },
  "/nics-windows-app": { priority: "0.9", changefreq: "weekly" },
  "/nics-trading-software": { priority: "0.9", changefreq: "weekly" },
  "/app-publishing": { priority: "0.85", changefreq: "monthly" },
  "/subtitles": { priority: "0.7", changefreq: "monthly" },
  "/ru/subtitles": { priority: "0.7", changefreq: "monthly" },
  "/bg/subtitles": { priority: "0.6", changefreq: "monthly" },
  "/terms": { priority: "0.4", changefreq: "yearly" },
  "/privacy": { priority: "0.3", changefreq: "yearly" },
  "/delete": { priority: "0.3", changefreq: "yearly" },
};
for (const lang of ALL_LANGUAGES) {
  if (lang === "en") continue;
  sitemapMeta[localePath(lang, "/")] = { priority: "0.9", changefreq: "weekly" };
  sitemapMeta[localePath(lang, "/trading")] = { priority: "0.85", changefreq: "weekly" };
  sitemapMeta[localePath(lang, "/nics-video")] = { priority: "0.6", changefreq: "monthly" };
  sitemapMeta[localePath(lang, "/nics-studio")] = { priority: "0.5", changefreq: "monthly" };
  if (WINDOWS_APP_LANGS.includes(lang)) sitemapMeta[localePath(lang, "/nics-windows-app")] = { priority: "0.8", changefreq: "weekly" };
  if (PHASE1_LANGS.includes(lang)) {
    sitemapMeta[localePath(lang, "/nics-trading-software")] = { priority: "0.85", changefreq: "weekly" };
    sitemapMeta[localePath(lang, "/nics-ecosystem")] = { priority: "0.8", changefreq: "monthly" };
    sitemapMeta[localePath(lang, "/about")] = { priority: "0.75", changefreq: "monthly" };
    sitemapMeta[localePath(lang, "/app-publishing")] = { priority: "0.8", changefreq: "monthly" };
  }
}
const today = new Date().toISOString().slice(0, 10);
const sitemapUrls = pages
  .filter((page) => !isHiddenPage(page))
  .map((page) => {
    const loc = urlFor(page.route);
    const { priority = "0.5", changefreq = "monthly" } = sitemapMeta[page.route] || {};
    // Language versions are listed in the sitemap too (Google reads hreflang
    // from either place; having both makes the grouping explicit).
    const links = visibleAlternates(page.alternates || [])
      .map((alt) => `\n    <xhtml:link rel="alternate" hreflang="${alt.lang}" href="${urlFor(alt.path)}" />`)
      .join("");
    return `  <url>\n    <loc>${loc}</loc>${links}\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  })
  .join("\n");
// Articles (content/blog) are written as complete static pages by blog.mjs.
// The development journal (content/journal) uses the same engine.
const JOURNAL_TEXTS = {
  en: {
    blog: "NICS Dev Journal",
    blogTitle: "NICS Dev Journal — AI Byte Consult",
    blogDescription: "How we build NICS: what we shipped, what broke, what we measured and what comes next. Real numbers only, no forecasts.",
    all: "All journal entries",
  },
  ru: {
    blog: "Журнал разработки NICS",
    blogTitle: "Журнал разработки NICS — AI Byte Consult",
    blogDescription: "Как мы строим NICS: что запустили, что сломалось, что измерили и что делаем дальше. Только реальные цифры, без прогнозов.",
    all: "Все записи журнала",
  },
  bg: {
    blog: "Дневник на разработката NICS",
    blogTitle: "Дневник на разработката NICS — AI Byte Consult",
    blogDescription: "Как изграждаме NICS: какво пуснахме, какво се счупи, какво измерихме и какво следва. Само реални числа, без прогнози.",
    all: "Всички записи",
  },
};
const blogEntries = [
  ...(await buildBlog(distDir)),
  ...(await buildBlog(distDir, { segment: "journal", texts: JOURNAL_TEXTS, schemaType: "BlogPosting" })),
];
const blogUrls = blogEntries
  .map((entry) => {
    const links = entry.alternates
      .map((alt) => `\n    <xhtml:link rel="alternate" hreflang="${alt.lang}" href="${alt.href}" />`)
      .join("");
    return `  <url>\n    <loc>${entry.loc}</loc>${links}\n    <lastmod>${entry.lastmod || today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>`;
  })
  .join("\n");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemapUrls}\n${blogUrls}\n</urlset>\n`;
await writeFile(path.join(distDir, "sitemap.xml"), sitemap, "utf8");

// Indexable pages for scripts/prerender.mjs (removed again by sitemap-lastmod.mjs,
// never deployed). Articles are complete static HTML already and are not listed.
await writeFile(path.join(distDir, ".prerender-routes.json"), JSON.stringify(pages.map((page) => page.route)), "utf8");

console.log(`Generated static SEO metadata for ${pages.length} public routes, ${blogEntries.length} article pages and a fresh sitemap.xml.`);

import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { isHiddenLang, isHiddenLangPath, visibleAlternates } from "@/i18n/hiddenLangs";

// GitHub Pages serves one fully pre-rendered <head> per URL (see
// scripts/generate-seo-pages.mjs), correct for whatever route a crawler or
// a fresh browser tab actually requested. But once React has mounted, a
// client-side route change (e.g. clicking a nav link) never re-fetches that
// HTML — Helmet only ever manages the tags it itself renders, it doesn't
// know about or clean up the static ones already sitting in <head> from the
// initial load. Left alone, every SPA navigation piles a second, stale
// canonical/hreflang/description next to Helmet's live one — the exact
// "multiple conflicting canonical URLs" problem this file's noindex handling
// already guards against for /404. Strip the static, Helmet-unmanaged copies
// once so only the live, Helmet-managed set remains for the rest of the
// session.
const STATIC_HEAD_TAG_SELECTOR = [
  'meta[name="description"]:not([data-rh])',
  'meta[name="robots"]:not([data-rh])',
  'meta[name="googlebot"]:not([data-rh])',
  'meta[property^="og:"]:not([data-rh])',
  'meta[name^="twitter:"]:not([data-rh])',
  'link[rel="canonical"]:not([data-rh])',
  'link[rel="alternate"][hreflang]:not([data-rh])',
  'script[type="application/ld+json"]:not([data-rh])',
].join(",");

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  imageAlt?: string;
  ogType?: "website" | "article" | "product";
  locale?: string;
  htmlLang?: string;
  alternates?: { lang: string; href: string }[];
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  noindex?: boolean;
}

const DEFAULT_IMAGE = "https://aibyteconsult.com/android-chrome-512x512.png";

// GitHub Pages answers "/trading" with a 301 to "/trading/" (each route is a
// folder with an index.html), so the canonical and hreflang URLs carry the
// trailing slash: they must name the address that answers 200. Same rule as
// urlFor() in scripts/generate-seo-pages.mjs.
const withTrailingSlash = (url: string) => {
  try {
    const parsed = new URL(url);
    if (parsed.hostname !== "aibyteconsult.com" || parsed.pathname.endsWith("/")) return url;
    parsed.pathname += "/";
    return parsed.toString();
  } catch {
    return url;
  }
};

const SEO = ({
  title,
  description,
  canonical,
  ogImage,
  imageAlt = "AI Byte Consult and the NICS AI Ecosystem",
  ogType = "website",
  locale = "en_US",
  htmlLang = "en",
  jsonLd,
  noindex: noindexProp,
  alternates: rawAlternates,
}: SEOProps) => {
  // Pages of a hidden language (src/i18n/hiddenLangs.ts) still open by direct
  // link, but are not indexed, and no page names them as an alternate.
  const noindex =
    noindexProp ||
    isHiddenLang(htmlLang) ||
    (typeof window !== "undefined" && isHiddenLangPath(window.location.pathname));
  const alternates = rawAlternates && visibleAlternates(rawAlternates);
  const rawCanonical = noindex
    ? undefined
    : canonical ||
      (typeof window !== "undefined"
        ? window.location.origin + window.location.pathname
        : undefined);
  const canonicalUrl = rawCanonical && withTrailingSlash(rawCanonical);
  const resolvedImage = ogImage || DEFAULT_IMAGE;
  const jsonLdEntries = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  useEffect(() => {
    document.head.querySelectorAll(STATIC_HEAD_TAG_SELECTOR).forEach((el) => el.remove());
  });

  return (
    <Helmet prioritizeSeoTags>
      <html lang={htmlLang} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content="AI Byte Consult Ltd" />
      <meta name="application-name" content="AI Byte Consult" />
      <meta
        name="robots"
        content={noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large"}
      />
      <meta name="googlebot" content={noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large"} />
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      {!noindex &&
        alternates?.map((alt) => (
          <link key={alt.lang} rel="alternate" hrefLang={alt.lang} href={withTrailingSlash(alt.href)} />
        ))}

      <meta property="og:site_name" content="AI Byte Consult" />
      <meta property="og:locale" content={locale} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      <meta property="og:image" content={resolvedImage} />
      <meta property="og:image:alt" content={imageAlt} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@EarthAuthor" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={resolvedImage} />
      <meta name="twitter:image:alt" content={imageAlt} />

      {jsonLdEntries.map((entry, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(entry)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;

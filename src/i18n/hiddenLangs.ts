/*
 * Site languages that are switched off for now (Alexander, 2026-12-10:
 * "убери, но не удаляй раздел русского языка").
 *
 * A hidden language keeps all its translations, routes and static pages: an
 * old direct link (/ru/..., Telegram posts, the bot) still opens. It is only
 * taken out of everything that leads people and search engines to it:
 *   - the language switcher in the header and on /go;
 *   - hreflang alternates (page <head>, sitemap.xml, articles);
 *   - sitemap.xml (its pages are not listed);
 *   - its pages carry noindex, nofollow;
 *   - a stored choice of it no longer applies to pages without a prefix.
 *
 * To bring a language back, remove it from this list and rebuild. Used by the
 * app (Header, SEO, LanguageContext, Go) and by scripts/generate-seo-pages.mjs
 * and scripts/blog.mjs.
 */
export const HIDDEN_LANGS: readonly string[] = ["ru"];

export const isHiddenLang = (lang: string | null | undefined): boolean =>
  !!lang && HIDDEN_LANGS.includes(lang);

// "/ru", "/ru/", "/ru/trading/" -> true (the first path segment is a hidden language).
export const isHiddenLangPath = (pathname: string): boolean => isHiddenLang(pathname.split("/")[1]);

// Drops hidden languages from an hreflang group.
export const visibleAlternates = <T extends { lang: string }>(alternates: readonly T[]): T[] =>
  alternates.filter((alt) => !isHiddenLang(alt.lang));

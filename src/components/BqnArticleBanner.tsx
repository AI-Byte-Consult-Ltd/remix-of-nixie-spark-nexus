import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

/**
 * Home page block for the Bitcoin Qnics article (Alexander, 2026-12-12:
 * «вставим на заглавную страницу»). The article itself is a static page
 * built from content/blog/bitcoin-qnics-quantum-safe-bitcoin by scripts/blog.mjs,
 * so the links are plain <a>, not SPA links.
 */
const SLUG = "bitcoin-qnics-quantum-safe-bitcoin";
const IMAGE = "/blog/bitcoin-qnics/first-quantum-transfer-979646.png";

const TEXTS = {
  en: {
    badge: "New · 12 December 2026 · Preview",
    title: "Bitcoin Qnics: quantum-safe electronic cash, mined by ordinary computers",
    desc: "Every Bitcoin balance kept 1:1, post-quantum ML-DSA signatures (NIST FIPS 204) on bc1z addresses, and RandomX proof-of-work for ordinary CPUs. The first quantum-safe transfer is confirmed in block 979,646.",
    note: "Closed preview: no audit yet, BQN is not traded anywhere, not an investment offer.",
    read: "Read the paper",
    explorer: "Open the explorer",
    alt: "The first transfer between two quantum-safe addresses in the BQN Explorer",
  },
  ru: {
    badge: "Новое · 12 декабря 2026 · Предварительный показ",
    title: "Bitcoin Qnics: электронные деньги с квантовой защитой, которые майнят обычные компьютеры",
    desc: "Все балансы биткоина сохранены 1:1, постквантовые подписи ML-DSA (NIST FIPS 204) на адресах bc1z и майнинг RandomX на обычных процессорах. Первый квантовый перевод подтверждён в блоке 979 646.",
    note: "Закрытый показ: аудита ещё не было, BQN нигде не торгуется, это не инвестиционное предложение.",
    read: "Читать статью",
    explorer: "Открыть эксплорер",
    alt: "Первый перевод между двумя квантовыми адресами в BQN Explorer",
  },
  bg: {
    badge: "Ново · 12 декември 2026 · Предварителен показ",
    title: "Bitcoin Qnics: електронни пари с квантова защита, които се копаят с обикновени компютри",
    desc: "Всички биткойн баланси са запазени 1:1, постквантови подписи ML-DSA (NIST FIPS 204) на адреси bc1z и копаене RandomX с обикновени процесори. Първият квантово защитен превод е потвърден в блок 979 646.",
    note: "Затворен показ: все още няма одит, BQN не се търгува никъде, това не е инвестиционно предложение.",
    read: "Прочетете статията",
    explorer: "Отворете експлоръра",
    alt: "Първият превод между два квантово защитени адреса в BQN Explorer",
  },
} as const;

const BqnArticleBanner = () => {
  const { language } = useLanguage();
  const lang = (language in TEXTS ? language : "en") as keyof typeof TEXTS;
  const tx = TEXTS[lang];
  const href = lang === "en" ? `/blog/${SLUG}/` : `/${lang}/blog/${SLUG}/`;

  return (
    <section id="bitcoin-qnics" className="bg-slate-950 text-white py-14 md:py-16 border-b border-white/10">
      <div className="container mx-auto px-4 md:px-12 lg:px-20 grid gap-8 md:grid-cols-2 items-center">
        <div>
          <div className="text-[11px] tracking-[0.28em] uppercase text-amber-300/90 font-medium mb-4">{tx.badge}</div>
          <h2 className="text-2xl md:text-4xl font-semibold tracking-tight leading-tight">{tx.title}</h2>
          <p className="mt-4 text-white/75 leading-relaxed">{tx.desc}</p>
          <p className="mt-3 text-sm text-white/50">{tx.note}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={href} className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 font-semibold text-black hover:bg-amber-300">
              {tx.read} <ArrowRight className="h-4 w-4" />
            </a>
            <a href="https://explorer.aibyteconsult.com/" target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-2.5 font-semibold hover:bg-white/10">
              {tx.explorer}
            </a>
          </div>
        </div>
        <a href={href} className="block">
          <img src={IMAGE} alt={tx.alt} loading="lazy" width={1440} height={740} className="w-full h-auto rounded-xl border border-white/15 shadow-2xl" />
        </a>
      </div>
    </section>
  );
};

export default BqnArticleBanner;

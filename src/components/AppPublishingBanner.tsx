import { ArrowRight, Check, Zap } from "lucide-react";
import Link from "@/components/SiteLink";
import { useLanguage } from "@/contexts/LanguageContext";
import { APP_PACKAGE_PRICES, APP_PUBLISHING_BASE, APP_SUPPORT_PRICE, appPublishingTexts } from "@/i18n/appPublishing";
import { phasedLang, phasedPath } from "@/i18n/phasedSeo";

/**
 * Home page banner right under the hero for the app publishing service
 * (Alexander, 2026-12-18: «прям под хедером, чтобы было видно сразу»).
 * It replaced the Bitcoin Qnics article banner, which lives on in the article
 * itself (/blog/bitcoin-qnics-quantum-safe-bitcoin/) and in «Our Work in Action».
 * All three packages are shown here, not only the cheapest one.
 */
const PlayMark = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M3.6 2.3 13.4 12l-9.8 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1Z" fill="#00d7fe" />
    <path d="m16.7 8.7-3.3 3.3-9.8-9.7c.3-.2.8-.2 1.2 0l11.9 6.4Z" fill="#00f076" />
    <path d="m16.7 15.3-11.9 6.4c-.4.2-.9.2-1.2 0l9.8-9.7 3.3 3.3Z" fill="#ff3a44" />
    <path d="m20.4 13.3-3.7 2-3.3-3.3 3.3-3.3 3.7 2c1 .6 1 2 0 2.6Z" fill="#ffd500" />
  </svg>
);

const WindowsMark = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect x="2" y="2" width="9.5" height="9.5" fill="#f25022" /><rect x="12.5" y="2" width="9.5" height="9.5" fill="#7fba00" />
    <rect x="2" y="12.5" width="9.5" height="9.5" fill="#00a4ef" /><rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#ffb900" />
  </svg>
);

const formatEur = (value: number, lang: string) =>
  new Intl.NumberFormat(lang === "en" ? "en-IE" : lang, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);

const AppPublishingBanner = () => {
  const { language } = useLanguage();
  const lang = phasedLang(language);
  const tx = appPublishingTexts[lang];
  const page = phasedPath(APP_PUBLISHING_BASE, lang);

  return (
    <section id="app-publishing" className="relative overflow-hidden border-b border-white/10 bg-slate-950 py-14 text-white md:py-20">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 85% 20%, rgba(34,197,94,0.16), transparent 50%), radial-gradient(ellipse at 10% 90%, rgba(56,189,248,0.12), transparent 50%)",
        }}
      />
      <div className="container relative mx-auto px-4 md:px-12 lg:px-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <div className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-emerald-300/90">{tx.banner.badge}</div>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">{tx.banner.title}</h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-white/75 md:text-lg">{tx.banner.desc}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to={page} className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 font-semibold text-black hover:bg-amber-300">
                {tx.banner.more} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to={lang === "en" ? "/#contact" : `/${lang}#contact`} className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-2.5 font-semibold hover:bg-white/10">
                {tx.ctaQuote}
              </Link>
            </div>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-sm text-amber-100">
              <Zap className="h-4 w-4 text-amber-300" />
              {tx.banner.express}
            </div>
          </div>

          {/* Store marks */}
          <div className="hidden justify-center gap-5 lg:flex">
            <div className="flex h-40 w-40 items-center justify-center rounded-[2rem] border border-white/15 bg-white/[0.04] shadow-[0_0_60px_-15px_rgba(34,197,94,0.6)]">
              <PlayMark className="h-20 w-20" />
            </div>
            <div className="mt-16 flex h-28 w-28 items-center justify-center rounded-[1.5rem] border border-white/15 bg-white/[0.04]">
              <WindowsMark className="h-12 w-12" />
            </div>
          </div>
        </div>

        {/* All three packages */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tx.packages.map((p) => (
            <Link
              key={p.id}
              to={`${page}#packages`}
              className={`group flex flex-col rounded-2xl border p-5 transition-colors ${p.popular ? "border-amber-300/60 bg-amber-300/[0.06]" : "border-white/15 bg-white/[0.03] hover:border-white/30"}`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-semibold">
                  <PlayMark className="h-4 w-4" />
                  {p.id === "stores" && <WindowsMark className="h-4 w-4" />}
                  {p.name}
                </div>
                {p.popular && <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-semibold text-black">{tx.popularLabel}</span>}
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                {p.pricePrefix && <span className="text-sm text-white/60">{p.pricePrefix}</span>}
                <span className="text-3xl font-semibold text-amber-300">{formatEur(APP_PACKAGE_PRICES[p.id], lang)}</span>
              </div>
              <div className="mt-1 text-xs text-white/60">{tx.plusWeekly.replace("{price}", formatEur(APP_SUPPORT_PRICE, lang))}</div>
              <div className="mt-1 text-sm text-emerald-300">{p.term}</div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-white/65">{p.desc}</p>
              <div className="mt-3 flex items-center gap-1.5 text-xs text-white/55">
                <Check className="h-3.5 w-3.5 text-emerald-300" />
                {p.items.find((i) => /\d/.test(i) && /(test|тест|Test|prueba)/i.test(i)) ?? p.items[0]}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AppPublishingBanner;

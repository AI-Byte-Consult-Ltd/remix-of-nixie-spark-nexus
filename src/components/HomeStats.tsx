import { useLanguage } from "@/contexts/LanguageContext";
import { homeCorp } from "@/i18n/homeCorp";
import { MS_STORE_APPS } from "@/i18n/windowsApp";

/**
 * Numbers strip under «Our Work in Action» (Alexander, 2026-12-12). Only real
 * numbers: see the note in src/i18n/homeCorp.ts before changing any of them.
 */
const HomeStats = () => {
  const { language } = useLanguage();
  const w = (homeCorp[language] ?? homeCorp.en).stats;
  const items = [
    { value: "3", label: w.models },
    { value: String(MS_STORE_APPS.length), label: w.store },
    { value: "8", label: w.projects },
    { value: "2011", label: w.founded },
  ];
  return (
    <section aria-label="AI Byte Consult" className="relative bg-neutral-950 text-white">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="container mx-auto grid grid-cols-2 px-4 md:grid-cols-4">
        {items.map((it, i) => (
          <div
            key={it.label}
            className={`relative px-4 py-10 text-center md:py-14 ${i % 2 === 1 ? "border-l border-white/10" : ""} ${i >= 2 ? "border-t border-white/10 md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
          >
            <div className="text-5xl md:text-6xl font-semibold tabular-nums text-gradient-gold leading-none">{it.value}</div>
            <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">{it.label}</div>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
    </section>
  );
};

export default HomeStats;

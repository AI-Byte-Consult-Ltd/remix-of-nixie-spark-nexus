import { useLanguage } from "@/contexts/LanguageContext";
import { Brain, Eye, Building2, TrendingUp, ArrowUpRight } from "lucide-react";
import { MS_STORE_APPS } from "@/i18n/windowsApp";

const About = () => {
  const { t, language } = useLanguage();

  const highlights = [
    // Same model names as the lab block at the top of the homepage. NICS Property is
    // shown here only (in development), not in the top block (Alexander, 2026-11-21).
    { icon: Brain, label: "NICS Language", sub: "Gutenberg-trained" },
    { icon: Eye, label: "NICS Vision", sub: "NASA imagery" },
    { icon: TrendingUp, label: "NICS Trading", sub: t("about.status.training") },
    { icon: Building2, label: "NICS Property", sub: t("about.status.dev") },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-muted/30">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-semibold mb-6 text-foreground">
              {t("about.title").split(" ").slice(0, -1).join(" ")}{" "}
              <span className="text-gradient-gold">{t("about.title").split(" ").pop()}</span>
            </h2>
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">{t("about.p1")}</p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">{t("about.p2")}</p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">{t("about.p3")}</p>
            {/* Store listings checked 2026-12-12 (all three published by AI Byte Consult Ltd.). */}
            <div className="flex flex-wrap justify-center gap-3">
              {MS_STORE_APPS.map((a) => (
                <a
                  key={a.url}
                  href={a.url}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/70 px-4 py-2 text-sm font-medium text-foreground hover:border-primary/50"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                    <rect x="2" y="2" width="9.5" height="9.5" fill="#f25022" /><rect x="12.5" y="2" width="9.5" height="9.5" fill="#7fba00" />
                    <rect x="2" y="12.5" width="9.5" height="9.5" fill="#00a4ef" /><rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#ffb900" />
                  </svg>
                  {a.name}
                  <span className="text-xs text-muted-foreground">· {t("about.store")}</span>
                </a>
              ))}
              <a
                href={language === "ru" || language === "bg" ? `/${language}/blog/bitcoin-qnics-quantum-safe-bitcoin/` : "/blog/bitcoin-qnics-quantum-safe-bitcoin/"}
                className="inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-amber-400/10 px-4 py-2 text-sm font-medium text-foreground hover:bg-amber-400/20"
              >
                <span className="h-2 w-2 rounded-full bg-[#f7931a] shadow-[0_0_8px_#f7931a]" />
                {t("about.bqn")} <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
            {highlights.map((h) => {
              const Icon = h.icon;
              return (
                <div
                  key={h.label}
                  className="group rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm p-5 text-center hover:border-primary/40 transition-colors"
                >
                  <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-gold flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-sm font-semibold text-foreground">{h.label}</div>
                  <div className="text-xs text-muted-foreground mt-1">{h.sub}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

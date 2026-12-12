import Link from "@/components/SiteLink";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Cpu, Globe2, Layers, Zap } from "lucide-react";
import EcosystemOrb from "@/components/ecosystem/EcosystemOrb";
import { useLanguage } from "@/contexts/LanguageContext";

const NicsEcosystemPreview = () => {
  const { t } = useLanguage();
  return (
    // 2026-12-12 (Alexander): the lab snapshot card repeated the «three models» strip above,
    // so this block now carries the living NICS orb instead, on a dark band.
    <section id="nics-ecosystem" className="relative overflow-hidden bg-[#030612] py-20 text-white md:py-24">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse at 75% 50%, rgba(30,64,175,0.35), transparent 55%)" }}
      />
      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
          <div className="space-y-6">
            <Badge className="bg-primary/10 border border-primary/30 text-primary hover:bg-primary/15">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 mr-2 animate-pulse" />
              {t("nicsprev.badge")}
            </Badge>
            <h2 className="text-4xl md:text-5xl font-semibold">
              {t("nicsprev.title")} <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">{t("nicsprev.title2")}</span>
            </h2>
            <p className="text-lg text-white/65">
              {t("nicsprev.desc")}
            </p>

            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { Icon: Layers, label: t("nicsprev.f1") },
                { Icon: Globe2, label: t("nicsprev.f2") },
                { Icon: Cpu, label: t("nicsprev.f3") },
                { Icon: Zap, label: t("nicsprev.f4") },
              ].map(({ Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-white/80">
                  <Icon className="w-4 h-4 text-primary" />
                  {label}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/nics-ecosystem">
                <Button size="lg" className="bg-primary text-primary-foreground hover:opacity-90">
                  {t("nicsprev.cta1")} <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative h-[380px] sm:h-[460px] lg:h-[560px]">
            <EcosystemOrb variant="nebula" scale={0.24} className="-inset-x-[25%] -inset-y-[12%]" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default NicsEcosystemPreview;
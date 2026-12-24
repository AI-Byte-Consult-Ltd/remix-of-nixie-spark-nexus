import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Gamepad2, ExternalLink, Sparkles, MapPin, Hammer, Ship, Landmark } from "lucide-react";
import SEO from "@/components/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { GAMES_TEXT } from "@/i18n/nicsGames";

const AQUATERRA_URL = "https://aquaterra.aibyteconsult.com/";
const MS_STORE_URL = "https://apps.microsoft.com/detail/9P7SN42L2RXL";
const PLAY_URL = "https://play.google.com/store/apps/details?id=com.aibyteconsult.aquaterra";
const SCREENS = [1, 3, 4, 5, 6, 7].map((n) => `/games/aquaterra/screen-${n}.webp`);
const FEATURE_ICONS = [MapPin, Hammer, Ship, Landmark];

const NicsGames = () => {
  const { language } = useLanguage();
  const t = GAMES_TEXT[language] ?? GAMES_TEXT.en!;

  const seoProps = {
    title: "NICS Games — Game Development by AI Byte Consult | AquaTerra World",
    description:
      "NICS Games is the games studio of AI Byte Consult. Our first game, AquaTerra World, is a free living simulation world co-run by our own NICS AI: browser, Windows and Android.",
    canonical: "https://aibyteconsult.com/nics-games",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "VideoGame",
      name: "AquaTerra World",
      url: AQUATERRA_URL,
      genre: ["Simulation", "City builder", "Sandbox"],
      gamePlatform: ["Web browser", "Windows", "Android"],
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
      author: { "@type": "Organization", name: "AI Byte Consult Ltd.", url: "https://aibyteconsult.com/" },
    },
  };

  const external = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <>
      <SEO {...seoProps} />
      <main className="min-h-screen bg-background">
        <Header />

        <section className="pt-32 pb-12 relative overflow-hidden">
          <div className="absolute top-20 right-20 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-20 w-64 h-64 bg-cyan-400/5 rounded-full blur-3xl" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent border border-primary/20">
                <Gamepad2 className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">{t.badge}</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-foreground">
                <span className="text-gradient-gold">{t.heading}</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">{t.subtitle}</p>
              <p className="text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">{t.studioNote}</p>
            </div>
          </div>
        </section>

        <section id="aquaterra" className="pb-16">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto rounded-3xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/10 via-background to-pink-500/10 p-6 sm:p-10">
              <p className="text-sm font-medium uppercase tracking-wider text-cyan-400">{t.featuredLabel}</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-foreground">AquaTerra World</h2>
              <p className="mt-2 text-lg text-foreground/90">{t.gameTagline}</p>
              <p className="mt-4 text-muted-foreground leading-relaxed max-w-3xl">{t.gameDesc}</p>

              <div className="mt-6 grid grid-cols-3 gap-3 max-w-xl">
                {t.stats.map((s) => (
                  <div key={s.label} className="rounded-2xl bg-background/60 border border-border p-3 text-center">
                    <div className="text-base sm:text-2xl font-semibold text-foreground whitespace-nowrap">{s.value}</div>
                    <div className="text-xs text-muted-foreground">{s.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={AQUATERRA_URL} {...external} className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto bg-foreground hover:bg-foreground/90 text-background rounded-full px-8">
                    {t.playCta}
                    <ExternalLink className="ml-2 w-4 h-4" />
                  </Button>
                </a>
                <a href={MS_STORE_URL} {...external} className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full px-6 border-2">
                    {t.storeWindows}
                  </Button>
                </a>
                <a href={PLAY_URL} {...external} className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full px-6 border-2">
                    {t.storeAndroid}
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-16">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground mb-6">{t.featuresTitle}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {t.features.map((f, i) => {
                const Icon = FEATURE_ICONS[i] ?? Sparkles;
                return (
                  <div key={f.title} className="rounded-2xl border border-border bg-card p-5">
                    <Icon className="w-5 h-5 text-cyan-400" />
                    <h3 className="mt-3 font-semibold text-foreground">{f.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="pb-16">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground mb-6">{t.screensTitle}</h2>
            <div className="flex gap-4 overflow-x-auto pb-3 snap-x">
              {SCREENS.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`AquaTerra World: ${t.screenAlts[i] ?? ""}`}
                  width={540}
                  height={960}
                  loading="lazy"
                  className="h-[420px] w-auto shrink-0 snap-start rounded-2xl border border-border"
                />
              ))}
            </div>
          </div>
        </section>

        <section className="pb-20">
          <div className="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-violet-400/30 bg-violet-500/5 p-6">
              <Sparkles className="w-5 h-5 text-violet-400" />
              <h2 className="mt-3 text-xl font-semibold text-foreground">{t.nicsTitle}</h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t.nicsDesc}</p>
            </div>
            <div className="rounded-2xl border border-pink-400/30 bg-pink-500/5 p-6">
              <Gamepad2 className="w-5 h-5 text-pink-400" />
              <h2 className="mt-3 text-xl font-semibold text-foreground">{t.nextTitle}</h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t.nextDesc}</p>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default NicsGames;

import Link from "@/components/SiteLink";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  APP_PACKAGE_PRICES,
  APP_PUBLISHING_BASE,
  APP_SUPPORT_PRICE,
  GOOGLE_PLAY_PROOF_URL,
  appPublishingTexts,
} from "@/i18n/appPublishing";
import { phasedAlternates, phasedCanonical, phasedLang } from "@/i18n/phasedSeo";
import { MS_STORE_APPS } from "@/i18n/windowsApp";
import { ArrowRight, Building2, Check, ChevronDown, Code2, Rocket, Smartphone, Sparkles, User, Wrench, Zap } from "lucide-react";

const FOR_WHOM_ICONS = [Building2, Code2, User];
const SITE_URL = "https://aibyteconsult.com";

// Google Play mark drawn inline (no external image), four-colour triangle.
const PlayMark = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M3.6 2.3 13.4 12l-9.8 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1Z" fill="#00d7fe" />
    <path d="m16.7 8.7-3.3 3.3-9.8-9.7c.3-.2.8-.2 1.2 0l11.9 6.4Z" fill="#00f076" />
    <path d="m16.7 15.3-11.9 6.4c-.4.2-.9.2-1.2 0l9.8-9.7 3.3 3.3Z" fill="#ff3a44" />
    <path d="m20.4 13.3-3.7 2-3.3-3.3 3.3-3.3 3.7 2c1 .6 1 2 0 2.6Z" fill="#ffd500" />
  </svg>
);

const formatEur = (value: number, lang: string) =>
  new Intl.NumberFormat(lang === "en" ? "en-IE" : lang, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);

const AppPublishing = () => {
  const { language } = useLanguage();
  const lang = phasedLang(language);
  const tx = appPublishingTexts[lang];
  const canonical = phasedCanonical(APP_PUBLISHING_BASE, lang);
  const homeContact = lang === "en" ? "/#contact" : `/${lang}#contact`;

  const seo = {
    title: tx.seoTitle,
    description: tx.seoDescription,
    canonical,
    htmlLang: lang,
    alternates: phasedAlternates(APP_PUBLISHING_BASE),
    ogImage: `${SITE_URL}/android-chrome-512x512.png`,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: tx.seoTitle.split(" | ")[0],
        serviceType: "Mobile app publishing on Google Play and Microsoft Store",
        url: canonical,
        inLanguage: lang,
        description: tx.seoDescription,
        provider: { "@type": "Organization", name: "AI Byte Consult Ltd", url: `${SITE_URL}/` },
        areaServed: "Worldwide",
        offers: tx.packages.map((p) => ({
          "@type": "Offer",
          name: p.name,
          price: String(APP_PACKAGE_PRICES[p.id]),
          priceCurrency: "EUR",
        })),
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: tx.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <>
      <SEO {...seo} />
      <main className="min-h-screen bg-background text-foreground">
        <Header />

        {/* Hero */}
        <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,hsl(var(--primary)/0.16),transparent_40%),radial-gradient(circle_at_85%_70%,rgba(16,185,129,0.12),transparent_40%)]" />
          <div className="container relative z-10 mx-auto grid items-center gap-12 px-4 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="max-w-3xl">
              <Badge className="mb-6 border-primary/25 bg-primary/10 text-primary hover:bg-primary/10">
                <Smartphone className="mr-2 h-3.5 w-3.5" />
                {tx.badge}
              </Badge>
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">{tx.title}</h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground md:text-xl">{tx.subtitle}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link to={homeContact}>
                  <Button size="lg" className="w-full rounded-full px-8 sm:w-auto">
                    {tx.ctaQuote}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <a href={GOOGLE_PLAY_PROOF_URL} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="w-full rounded-full px-8 sm:w-auto">
                    <PlayMark className="mr-2 h-4 w-4" />
                    {tx.ctaProof}
                  </Button>
                </a>
              </div>
              <p className="mt-5 max-w-2xl text-sm text-muted-foreground">{tx.proofLine}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {MS_STORE_APPS.map((a) => (
                  <a
                    key={a.url}
                    href={a.url}
                    target="_blank"
                    rel="noopener"
                    className="rounded-full border border-border/70 bg-card/70 px-3 py-1 text-xs text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  >
                    Microsoft Store · {a.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Price teaser: all three packages */}
            <div className="rounded-3xl border border-border/60 bg-card/70 p-6 shadow-lg backdrop-blur">
              <div className="space-y-3">
                {tx.packages.map((p) => (
                  <a
                    key={p.id}
                    href="#packages"
                    className={`flex items-center justify-between gap-4 rounded-2xl border p-4 transition-colors hover:border-primary/50 ${p.popular ? "border-primary/50 bg-primary/5" : "border-border/60"}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow">
                        <PlayMark className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">{p.name}</div>
                        <div className="text-xs text-muted-foreground">{p.term}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      {p.pricePrefix && <span className="mr-1 text-xs text-muted-foreground">{p.pricePrefix}</span>}
                      <span className="text-2xl font-semibold text-gradient-gold">{formatEur(APP_PACKAGE_PRICES[p.id], lang)}</span>
                      <div className="text-[11px] text-muted-foreground">{tx.plusWeekly.replace("{price}", formatEur(APP_SUPPORT_PRICE, lang))}</div>
                    </div>
                  </a>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-amber-400/10 px-3 py-2 text-xs text-foreground">
                <Zap className="h-4 w-4 text-amber-500" />
                {tx.banner.express}
              </div>
            </div>
          </div>
        </section>

        {/* Who it is for */}
        <section className="border-y border-border/60 bg-muted/25 py-20">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-3xl font-semibold md:text-4xl">{tx.forWhomTitle}</h2>
            <div className="grid gap-5 md:grid-cols-3">
              {tx.forWhom.map((item, i) => {
                const Icon = FOR_WHOM_ICONS[i] ?? Check;
                return (
                  <div key={item.title} className="rounded-2xl border border-border/60 bg-card/70 p-6">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="text-lg font-semibold">{item.title}</div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Packages */}
        <section id="packages" className="py-20">
          <div className="container mx-auto px-4">
            <div className="mb-10 max-w-3xl">
              <h2 className="text-3xl font-semibold md:text-4xl">{tx.packagesTitle}</h2>
              <p className="mt-3 text-muted-foreground">{tx.packagesSubtitle}</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {tx.packages.map((p) => (
                <div
                  key={p.id}
                  className={`relative flex flex-col rounded-3xl border p-7 ${p.popular ? "border-primary/60 bg-primary/5 shadow-lg" : "border-border/60 bg-card/70"}`}
                >
                  {p.popular && (
                    <span className="absolute -top-3 left-7 rounded-full bg-gradient-gold px-3 py-1 text-xs font-semibold text-white">
                      {tx.popularLabel}
                    </span>
                  )}
                  <div className="text-lg font-semibold">{p.name}</div>
                  <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                  <div className="mt-6 flex items-baseline gap-2">
                    {p.pricePrefix && <span className="text-sm text-muted-foreground">{p.pricePrefix}</span>}
                    <span className="text-4xl font-semibold">{formatEur(APP_PACKAGE_PRICES[p.id], lang)}</span>
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">{tx.plusWeekly.replace("{price}", formatEur(APP_SUPPORT_PRICE, lang))}</div>
                  <div className="mt-1 text-sm font-medium text-primary">{p.term}</div>
                  <ul className="mt-6 flex-1 space-y-3 text-sm">
                    {p.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-muted-foreground">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to={homeContact} className="mt-8">
                    <Button className="w-full rounded-full" variant={p.popular ? "default" : "outline"}>
                      {tx.ctaQuote}
                    </Button>
                  </Link>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-primary/50 bg-primary/5 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-lg font-semibold">
                    <Wrench className="h-5 w-5 text-primary" />
                    {tx.supportTitle}
                  </div>
                  <div className="text-lg font-semibold">
                    {formatEur(APP_SUPPORT_PRICE, lang)} <span className="text-sm font-normal text-muted-foreground">{tx.perWeek}</span>
                  </div>
                </div>
                <span className="mt-2 inline-block rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-primary">{tx.maintenanceIncluded}</span>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{tx.supportText}</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {tx.maintenanceItems.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-amber-400/40 bg-amber-400/5 p-6">
                <div className="flex items-center gap-2 text-lg font-semibold">
                  <Rocket className="h-5 w-5 text-amber-500" />
                  {tx.expressTitle}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tx.expressText}</p>
              </div>
            </div>
            <p className="mt-6 max-w-4xl text-xs leading-relaxed text-muted-foreground">{tx.priceNote}</p>
          </div>
        </section>

        {/* Steps */}
        <section className="border-y border-border/60 bg-muted/25 py-20">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-3xl font-semibold md:text-4xl">{tx.stepsTitle}</h2>
            <ol className="grid gap-5 md:grid-cols-5">
              {tx.steps.map((step, i) => (
                <li key={step.title} className="rounded-2xl border border-border/60 bg-card/70 p-5">
                  <div className="flex items-center justify-between">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">{i + 1}</span>
                    <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{step.time}</span>
                  </div>
                  <div className="mt-4 font-semibold">{step.title}</div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20">
          <div className="container mx-auto max-w-3xl px-4">
            <h2 className="mb-8 text-3xl font-semibold md:text-4xl">{tx.faqTitle}</h2>
            <div className="space-y-3">
              {tx.faq.map((item) => (
                <details key={item.q} className="group rounded-2xl border border-border/60 bg-card/70 p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                    {item.q}
                    <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{item.a}</p>
                </details>
              ))}
            </div>

            <div className="mt-14 rounded-3xl border border-primary/30 bg-primary/5 p-8 text-center">
              <Sparkles className="mx-auto h-6 w-6 text-primary" />
              <h2 className="mt-3 text-2xl font-semibold md:text-3xl">{tx.finalTitle}</h2>
              <p className="mx-auto mt-3 max-w-xl text-muted-foreground">{tx.finalText}</p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <Link to={homeContact}>
                  <Button size="lg" className="w-full rounded-full px-8 sm:w-auto">
                    {tx.ctaQuote}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <a href="mailto:info@aibyteconsult.com?subject=App%20publishing">
                  <Button size="lg" variant="outline" className="w-full rounded-full px-8 sm:w-auto">
                    info@aibyteconsult.com
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default AppPublishing;

import { useEffect, useMemo, useState } from "react";
import { withTrailingSlash } from "@/lib/canonicalPath";
import { AnimatePresence, motion } from "framer-motion";
import {
  Brain,
  Eye,
  TrendingUp,
  Building2,
  UtensilsCrossed,
  Mountain,
  Globe2,
  Users,
  Box,
  Bitcoin,
  X,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { ecosystemShort, ecosystemStatusLabels } from "@/i18n/ecosystemModules";
import { VANTAGE_SITE_URL } from "@/features/nics/externalLinks";
import { homeCorp } from "@/i18n/homeCorp";

type Status = "Live" | "Alpha" | "Preview" | "Training Active" | "Research Active" | "Coming Soon" | "Paused";

/** Row of the ecosystem stack: core models, live platforms, in development. */
type Layer = "core" | "live" | "dev";

interface EcosystemModule {
  id: string;
  name: string;
  icon: typeof Brain;
  status: Status;
  layer: Layer;
  /** Status in the page language (set in OurEcosystem from src/i18n/ecosystemModules.ts). */
  statusLabel?: string;
  short: string;
  tags: string[];
  who: string;
  connection: string;
  cta: { label: string; href: string; external?: boolean };
}

const modules: EcosystemModule[] = [
  {
    id: "llm",
    name: "NICS Language",
    icon: Brain,
    layer: "core",
    status: "Training Active",
    short:
      "Proprietary multilingual language model trained on Project Gutenberg corpus.",
    tags: ["LLM", "Gutenberg-trained", "Multilingual"],
    who: "Researchers, product teams and enterprises that need an independent, sovereign language model.",
    connection:
      "The linguistic core of the NICS AI Ecosystem — powers reasoning, dialogue and multilingual understanding across every platform.",
    cta: { label: "View NICS Ecosystem", href: "/nics-ecosystem" },
  },
  {
    id: "visual",
    name: "NICS Vision",
    icon: Eye,
    layer: "core",
    status: "Research Active",
    short:
      "Computer vision model trained on Earth and NASA imagery for minerals, materials and complex scene recognition.",
    tags: ["Computer Vision", "NASA Imagery", "Science AI"],
    who: "Geologists, scientific labs, mining companies and Earth-observation teams.",
    connection:
      "The eyes of NICS — feeds visual understanding into the LLM and downstream platforms like NICS AI Geologist.",
    cta: { label: "Explore Research", href: "/nics-ecosystem" },
  },
  {
    id: "trading",
    name: "NICS Trading Ecosystem",
    icon: TrendingUp,
    layer: "core",
    status: "Live",
    short:
      "AI-assisted trading intelligence for Forex, Gold, Crypto and multi-asset market analysis.",
    tags: ["Trading", "Gold", "Crypto", "Forex"],
    who: "Active traders, funds and institutions seeking data-driven multi-asset intelligence.",
    connection:
      "Applies NICS reasoning to live financial markets — real-time technical analysis and structured market scenarios.",
    cta: { label: "Explore NICS Trading Ecosystem", href: VANTAGE_SITE_URL, external: true },
  },
  {
    id: "architect",
    name: "NICS Architect",
    icon: Building2,
    layer: "dev",
    status: "Coming Soon",
    short:
      "3D planning and visualization platform for apartments, houses, interiors and land plots.",
    tags: ["3D Design", "Architecture", "Visualization"],
    who: "Architects, developers, interior designers and real-estate owners.",
    connection:
      "Turns NICS spatial intelligence into a design engine for real-world properties and interiors.",
    cta: { label: "View NICS Architect", href: "/estate" },
  },
  {
    id: "horeca",
    name: "NICS AI HoReCa",
    icon: UtensilsCrossed,
    layer: "dev",
    status: "Coming Soon",
    short:
      "AI automation platform for restaurants, bars and cafés with voice interaction, smart ordering and POS/CRM integration.",
    tags: ["Restaurants", "Voice AI", "Automation"],
    who: "Restaurant groups, hotels, bars and hospitality chains.",
    connection:
      "Deploys NICS voice + reasoning into hospitality — automating orders, service and back-office operations.",
    cta: { label: "Request Similar Platform", href: "#contact" },
  },
  {
    id: "geologist",
    name: "NICS AI Geologist",
    icon: Mountain,
    layer: "dev",
    status: "Coming Soon",
    short:
      "AI platform connecting geology, mining, historical archives and exploration data.",
    tags: ["Geology", "Mining", "Research"],
    who: "Mining companies, exploration teams and geological institutes.",
    connection:
      "Combines NICS Language with NICS Vision to fuse historical archives, field data and satellite imagery.",
    cta: { label: "Discover Geologist AI", href: "#contact" },
  },
  {
    id: "bqn",
    name: "Bitcoin Qnics (BQN)",
    icon: Bitcoin,
    layer: "live",
    status: "Preview",
    short:
      "Our own Bitcoin hard fork: every Bitcoin balance kept 1:1, post-quantum ML-DSA signatures and RandomX mining on ordinary CPUs. Closed preview, not traded anywhere.",
    tags: ["Post-Quantum", "ML-DSA", "RandomX"],
    who: "People who want Bitcoin's rules with quantum-safe addresses, and researchers in post-quantum cryptography.",
    connection:
      "The blockchain layer of the ecosystem: our own work on cryptography and electronic cash.",
    cta: { label: "Read the paper", href: "/blog/bitcoin-qnics-quantum-safe-bitcoin/" },
  },
  {
    id: "aquaterra",
    name: "AquaTerra World",
    icon: Globe2,
    layer: "live",
    status: "Live",
    short:
      "Our metaverse: 640,000 virtual land parcels as an interactive environment for learning AI. Play in the browser or install the Windows app from Microsoft Store.",
    tags: ["Metaverse", "AI Education", "Virtual Land"],
    who: "Educators and learners looking for an immersive way to teach and learn AI-era skills.",
    connection:
      "The social and learning layer of the ecosystem: a live world in the browser and a Windows app on Microsoft Store.",
    cta: { label: "See AquaTerra World", href: "https://aquaterra.aibyteconsult.com/", external: true },
  },
  {
    id: "pride",
    name: "NICS Social (PRIDE Social Network)",
    icon: Users,
    layer: "live",
    status: "Live",
    short:
      "A social network we built in-house for the LGBTQ+ community — live today, still basic, with a small first group of real users.",
    tags: ["Social Network", "Community", "LGBTQ+"],
    who: "The LGBTQ+ community and allies looking for a dedicated social space.",
    connection:
      "The community layer of the ecosystem — built independently of the AI/trading products.",
    cta: { label: "Visit PRIDE Social", href: "https://pride.aibyteconsult.com/", external: true },
  },
  {
    id: "forge",
    name: "Alessandro Studio",
    icon: Box,
    layer: "live",
    status: "Live",
    short:
      "AI Byte Consult's 3D printing line — real products printed in-house and sold today, plus an AI-generated custom design service in development.",
    tags: ["3D Printing", "AI Design", "Etsy"],
    who: "Shoppers looking for printed products today, and — soon — anyone who wants a custom object designed and printed on demand.",
    connection:
      "Applies NICS generative AI to physical products — from a text or voice request to a shipped object.",
    cta: { label: "Visit Alessandro Studio", href: "https://alessandro-studio.eu/", external: true },
  },
];

const statusStyles: Record<Status, string> = {
  Live: "bg-emerald-400/10 text-emerald-300 border-emerald-400/30",
  Alpha: "bg-primary/10 text-primary border-primary/30",
  Preview: "bg-amber-400/10 text-amber-300 border-amber-400/30",
  "Training Active": "bg-amber-300/10 text-amber-200 border-amber-300/30",
  "Research Active": "bg-cyan-300/10 text-cyan-200 border-cyan-300/30",
  "Coming Soon": "bg-white/5 text-white/60 border-white/15",
  Paused: "bg-white/5 text-white/60 border-white/15",
};

/** One module of the stack, in the same instrument-panel style as «Our Work in Action». */
function ModuleTile({ m, index, onClick }: { m: EcosystemModule; index: number; onClick: () => void }) {
  const Icon = m.icon;
  const core = m.layer === "core";
  const dev = m.layer === "dev";
  const onMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <motion.button
      type="button"
      onClick={onClick}
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative h-full w-full rounded-2xl p-px text-left outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
        dev
          ? "[background:rgba(255,255,255,0.08)]"
          : "[background:radial-gradient(320px_circle_at_var(--mx,50%)_var(--my,0%),rgba(251,191,36,0.75),rgba(255,255,255,0.10)_45%)]"
      }`}
    >
      <div className={`relative h-full overflow-hidden rounded-[15px] ${dev ? "bg-[#0a0a10]/90" : "bg-[#0b0b12]"} ${core ? "p-6 md:p-7" : "p-5"}`}>
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,50%),rgba(251,191,36,0.14),transparent_60%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
        {["left-2.5 top-2.5 border-l border-t", "right-2.5 top-2.5 border-r border-t", "left-2.5 bottom-2.5 border-l border-b", "right-2.5 bottom-2.5 border-r border-b"].map((pos) => (
          <span key={pos} className={`pointer-events-none absolute h-3 w-3 border-white/25 transition-colors duration-500 group-hover:border-amber-300 ${pos}`} />
        ))}
        <div className="relative flex items-start justify-between gap-3">
          <div className={`flex items-center justify-center rounded-xl border border-amber-300/25 bg-gradient-to-br from-amber-400/20 to-amber-600/5 shadow-[0_0_30px_-8px_rgba(251,191,36,0.6)] ${core ? "h-12 w-12" : "h-10 w-10"}`}>
            <Icon className={`${core ? "h-6 w-6" : "h-5 w-5"} ${dev ? "text-amber-200/60" : "text-amber-200"}`} />
          </div>
          <span className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${statusStyles[m.status]}`}>
            <span className={`h-1.5 w-1.5 rounded-full bg-current ${m.status === "Coming Soon" || m.status === "Paused" ? "" : "animate-pulse"}`} />
            {m.statusLabel ?? m.status}
          </span>
        </div>
        <div className={`relative mt-4 font-semibold leading-tight ${core ? "text-xl md:text-2xl" : "text-base"} ${dev ? "text-white/80" : "text-white"}`}>{m.name}</div>
        <p className={`relative mt-2 leading-relaxed text-white/60 ${core ? "text-sm" : "text-[13px] line-clamp-3"}`}>{m.short}</p>
        <div className="relative mt-4 flex flex-wrap gap-1.5">
          {m.tags.map((t) => (
            <span key={t} className="rounded-md border border-white/10 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-white/55">{t}</span>
          ))}
        </div>
        <ArrowRight className="absolute bottom-5 right-5 h-4 w-4 text-amber-300/0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-amber-300" />
      </div>
    </motion.button>
  );
}

/** Vertical data bus between two layers, with a pulse running down it. */
function LayerBus() {
  return (
    <div className="relative mx-auto h-12 w-px overflow-hidden bg-gradient-to-b from-amber-300/40 to-white/10" aria-hidden="true">
      <span className="absolute left-1/2 h-3 w-[3px] -translate-x-1/2 rounded-full bg-amber-300 shadow-[0_0_10px_#fbbf24] animate-[eco-bus_1.6s_linear_infinite]" />
    </div>
  );
}

const OurEcosystem = () => {
  const { t, language } = useLanguage();
  // Card status and summary in the page language; English when missing.
  const localModules = useMemo(
    () =>
      modules.map((m) => ({
        ...m,
        short: ecosystemShort[language]?.[m.id] ?? m.short,
        statusLabel: ecosystemStatusLabels[language]?.[m.status] ?? m.status,
      })),
    [language],
  );
  const [active, setActive] = useState<EcosystemModule | null>(null);
    const layerNames = (homeCorp[language] ?? homeCorp.en).layers;
  const LAYERS: { id: Layer; label: string; cols: string }[] = [
    { id: "core", label: layerNames.core, cols: "md:grid-cols-3" },
    { id: "live", label: layerNames.live, cols: "sm:grid-cols-2 lg:grid-cols-4" },
    { id: "dev", label: layerNames.dev, cols: "md:grid-cols-3" },
  ];

  // Prevent body scroll when detail panel is open
  useEffect(() => {
    if (active) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [active]);

  return (
    <section
      id="ecosystem"
      className="relative py-24 md:py-32 overflow-hidden bg-[#07070b] text-white"
    >
      {/* Cinematic background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(ellipse at 50% 40%, rgba(251,191,36,0.10), transparent 55%), radial-gradient(ellipse at 20% 80%, rgba(59,130,246,0.08), transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(20,184,166,0.08), transparent 50%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse at center, black 40%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 40%, transparent 75%)",
          }}
        />
        {/* Floating particles */}
        {Array.from({ length: 30 }).map((_, i) => {
          const left = (i * 37) % 100;
          const top = (i * 53) % 100;
          return (
            <motion.span
              key={i}
              className="absolute w-[3px] h-[3px] rounded-full bg-white/40"
              style={{ left: `${left}%`, top: `${top}%` }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.15, 0.6, 0.15],
              }}
              transition={{
                duration: 6 + (i % 5),
                repeat: Infinity,
                delay: (i % 7) * 0.4,
                ease: "easeInOut",
              }}
            />
          );
        })}
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 md:mb-20 space-y-4"
        >
          <div className="text-[11px] tracking-[0.35em] text-amber-300/80 font-medium">
            {t("oureco.eyebrow")}
          </div>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
            {t("oureco.title1")}{" "}
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-transparent">
              {t("oureco.title2")}
            </span>
          </h2>
          <p className="text-base md:text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
            {t("oureco.desc")}
          </p>
        </motion.div>

        {/* Ecosystem stack: core models -> live platforms -> in development */}
        <div className="relative mx-auto max-w-6xl">
          {LAYERS.map((L, li) => {
            const items = localModules.filter((m) => m.layer === L.id);
            return (
              <div key={L.id}>
                <div className="mb-4 flex items-center gap-3">
                  <span className="rounded-md border border-amber-300/30 bg-amber-300/10 px-2 py-0.5 font-mono text-[10px] tracking-[0.2em] text-amber-200">
                    L{String(li + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/70">{L.label}</span>
                  <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
                  <span className="font-mono text-[10px] tracking-[0.2em] text-white/35">{String(items.length).padStart(2, "0")}</span>
                </div>
                <div className={`grid grid-cols-1 gap-4 ${L.cols}`}>
                  {items.map((m, i) => (
                    <ModuleTile key={m.id} m={m} index={i} onClick={() => setActive(m)} />
                  ))}
                </div>
                {li < LAYERS.length - 1 && <LayerBus />}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          id="ecosystem-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative mt-20 md:mt-28 max-w-5xl mx-auto"
        >
          <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] backdrop-blur-xl p-8 md:p-12">
            <div
              className="absolute inset-0 opacity-60 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at 20% 0%, rgba(251,191,36,0.18), transparent 55%), radial-gradient(ellipse at 100% 100%, rgba(20,184,166,0.12), transparent 55%)",
              }}
            />
            <div className="relative grid md:grid-cols-[1.4fr_1fr] gap-8 items-center">
              <div>
                <h3 className="text-2xl md:text-4xl font-semibold tracking-tight leading-tight">
                  {t("oureco.cta.title1")}{" "}
                  <span className="bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent">
                    {t("oureco.cta.title2")}
                  </span>
                </h3>
                <p className="text-white/60 mt-4 leading-relaxed">
                  {t("oureco.cta.desc")}
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <a href="/nics-ecosystem/">
                  <Button
                    size="lg"
                    className="w-full bg-amber-300 text-black hover:bg-amber-200"
                  >
                    {t("oureco.cta.btn1")} <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </a>
                <a href="#contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full border-white/20 bg-transparent text-white hover:bg-white/10"
                  >
                    {t("oureco.cta.btn2")} <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Detail Panel */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
              onClick={() => setActive(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl rounded-3xl border border-amber-300/20 bg-[#0b0b12]/95 backdrop-blur-xl overflow-hidden shadow-[0_0_80px_-20px_rgba(251,191,36,0.5)]"
            >
              <div
                className="absolute inset-0 opacity-70 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at 20% 0%, rgba(251,191,36,0.15), transparent 60%)",
                }}
              />
              <button
                onClick={() => setActive(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/70 hover:text-white"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="relative p-6 md:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400/20 to-amber-600/10 border border-amber-300/30 flex items-center justify-center">
                    <active.icon className="w-6 h-6 text-amber-200" />
                  </div>
                  <div>
                    <div
                      className={`inline-flex items-center gap-1.5 text-[10px] px-2 py-0.5 rounded-full border mb-1 ${statusStyles[active.status]}`}
                    >
                      <span className="w-1 h-1 rounded-full bg-current animate-pulse" />
                      {active.statusLabel ?? active.status}
                    </div>
                    <h3 className="text-2xl font-semibold">{active.name}</h3>
                  </div>
                </div>

                <div className="space-y-4 text-sm text-white/70 leading-relaxed">
                  <div>
                    <div className="text-[10px] tracking-[0.25em] text-amber-300/80 mb-1">
                      WHAT IT DOES
                    </div>
                    <p>{active.short}</p>
                  </div>
                  <div>
                    <div className="text-[10px] tracking-[0.25em] text-amber-300/80 mb-1">
                      WHO IT IS FOR
                    </div>
                    <p>{active.who}</p>
                  </div>
                  <div>
                    <div className="text-[10px] tracking-[0.25em] text-amber-300/80 mb-1">
                      HOW IT CONNECTS
                    </div>
                    <p>{active.connection}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {active.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-amber-300/10 text-amber-200/90 border border-amber-300/20"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={withTrailingSlash(active.cta.href)}
                    target={active.cta.external ? "_blank" : undefined}
                    rel={active.cta.external ? "noopener noreferrer" : undefined}
                  >
                    <Button className="bg-amber-300 text-black hover:bg-amber-200">
                      {active.cta.label}
                      {active.cta.external ? (
                        <ExternalLink className="w-4 h-4 ml-1" />
                      ) : (
                        <ArrowRight className="w-4 h-4 ml-1" />
                      )}
                    </Button>
                  </a>
                  <a href="#contact" onClick={() => setActive(null)}>
                    <Button
                      variant="outline"
                      className="border-white/20 bg-transparent text-white hover:bg-white/10"
                    >
                      Request Similar Platform
                    </Button>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default OurEcosystem;
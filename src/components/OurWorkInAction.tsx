import { useRef, useState, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import { motion, useInView, useMotionValue, useTransform, animate, AnimatePresence } from "framer-motion";
import { ArrowRight, X, Bitcoin, TrendingUp, Globe2, Users, Box, Music, Building2, Clapperboard, Smartphone } from "lucide-react";
import { homeCorp } from "@/i18n/homeCorp";
import { useLanguage } from "@/contexts/LanguageContext";
import { workCases } from "@/i18n/workCases";
import realestateAiImg from "@/assets/project-realestate-ai.jpg";
import alessandroStudioImg from "@/assets/project-alessandro-studio.webp";
import nicsVideoImg from "@/assets/project-nics-video.webp";
import aquaterraImg from "@/assets/project-nft-new.jpg";

// Explorer screenshot of the first quantum-safe transfer (same picture as the BQN article).
const bqnShot = "/blog/bitcoin-qnics/first-quantum-transfer-979646.png";
import { VANTAGE_SITE_URL } from "@/features/nics/externalLinks";
import { MS_STORE_APPS } from "@/i18n/windowsApp";
import { APP_PACKAGE_PRICES, APP_SUPPORT_PRICE, GOOGLE_PLAY_PROOF_URL } from "@/i18n/appPublishing";
import { phasedPath } from "@/i18n/phasedSeo";
import { withTrailingSlash } from "@/lib/canonicalPath";

const storeUrl = (name: string) => MS_STORE_APPS.find((a) => a.name === name)!.url;

// Card art for Bitcoin Qnics: a chain of blocks over a post-quantum lattice. The opened
// card shows the real explorer screenshot of the first quantum-safe transfer.
const bqnArt = `data:image/svg+xml,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1100" viewBox="0 0 1600 1100">
  <defs>
    <radialGradient id="q1" cx="72%" cy="30%" r="55%"><stop offset="0%" stop-color="#f7931a" stop-opacity="0.55"/><stop offset="100%" stop-color="#f7931a" stop-opacity="0"/></radialGradient>
    <radialGradient id="q2" cx="15%" cy="80%" r="50%"><stop offset="0%" stop-color="#22d3ee" stop-opacity="0.25"/><stop offset="100%" stop-color="#22d3ee" stop-opacity="0"/></radialGradient>
    <linearGradient id="blk" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f7931a" stop-opacity="0.9"/><stop offset="100%" stop-color="#b45309" stop-opacity="0.5"/></linearGradient>
    <pattern id="lat" width="56" height="48.5" patternUnits="userSpaceOnUse">
      <path d="M0 0 L56 0 L28 48.5 Z" fill="none" stroke="#ffffff" stroke-opacity="0.07" stroke-width="1"/>
      <circle cx="0" cy="0" r="1.8" fill="#ffffff" fill-opacity="0.18"/><circle cx="28" cy="48.5" r="1.8" fill="#ffffff" fill-opacity="0.18"/>
    </pattern>
  </defs>
  <rect width="1600" height="1100" fill="#06080d"/>
  <rect width="1600" height="1100" fill="url(#lat)"/>
  <rect width="1600" height="1100" fill="url(#q1)"/>
  <rect width="1600" height="1100" fill="url(#q2)"/>
  <g stroke="#f7931a" stroke-opacity="0.55" stroke-width="3" fill="none">
    <path d="M560 300 L700 300"/><path d="M880 260 L1000 260"/><path d="M1180 220 L1290 220"/>
  </g>
  <g font-family="ui-monospace,Menlo,monospace" font-size="22" fill="#ffffff" fill-opacity="0.75">
    <rect x="380" y="220" width="180" height="160" rx="18" fill="#0b0f17" stroke="#f7931a" stroke-opacity="0.45" stroke-width="2"/>
    <text x="404" y="270">979 644</text><rect x="404" y="295" width="132" height="8" rx="4" fill="#ffffff" fill-opacity="0.15"/><rect x="404" y="315" width="96" height="8" rx="4" fill="#ffffff" fill-opacity="0.15"/>
    <rect x="700" y="180" width="180" height="160" rx="18" fill="#0b0f17" stroke="#f7931a" stroke-opacity="0.7" stroke-width="2"/>
    <text x="724" y="230">979 645</text><rect x="724" y="255" width="132" height="8" rx="4" fill="#ffffff" fill-opacity="0.18"/><rect x="724" y="275" width="96" height="8" rx="4" fill="#ffffff" fill-opacity="0.18"/>
    <rect x="1000" y="120" width="180" height="200" rx="18" fill="url(#blk)" stroke="#fde68a" stroke-opacity="0.9" stroke-width="2.5"/>
    <text x="1024" y="172" fill="#0b0f17" fill-opacity="0.9" font-weight="700">979 646</text>
    <text x="1024" y="210" fill="#0b0f17" fill-opacity="0.8" font-size="18">ML-DSA-44</text>
    <text x="1024" y="240" fill="#0b0f17" fill-opacity="0.8" font-size="18">bc1z…</text>
    <rect x="1290" y="140" width="180" height="160" rx="18" fill="#0b0f17" stroke="#f7931a" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="8 8"/>
    <text x="1314" y="190" fill-opacity="0.45">next</text>
  </g>
  <g fill="none" stroke="#fde68a" stroke-opacity="0.35"><circle cx="1090" cy="220" r="150"/><circle cx="1090" cy="220" r="230" stroke-opacity="0.18"/></g>
</svg>
`)}`;

const prideImg = `data:image/svg+xml,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1125" viewBox="0 0 900 1125">
  <defs>
    <radialGradient id="g1" cx="30%" cy="20%" r="60%"><stop offset="0%" stop-color="#ff3b30" stop-opacity="0.55"/><stop offset="100%" stop-color="#ff3b30" stop-opacity="0"/></radialGradient>
    <radialGradient id="g2" cx="80%" cy="15%" r="55%"><stop offset="0%" stop-color="#ff9500" stop-opacity="0.5"/><stop offset="100%" stop-color="#ff9500" stop-opacity="0"/></radialGradient>
    <radialGradient id="g3" cx="85%" cy="55%" r="55%"><stop offset="0%" stop-color="#ffd60a" stop-opacity="0.45"/><stop offset="100%" stop-color="#ffd60a" stop-opacity="0"/></radialGradient>
    <radialGradient id="g4" cx="20%" cy="60%" r="55%"><stop offset="0%" stop-color="#34c759" stop-opacity="0.5"/><stop offset="100%" stop-color="#34c759" stop-opacity="0"/></radialGradient>
    <radialGradient id="g5" cx="55%" cy="85%" r="55%"><stop offset="0%" stop-color="#0a84ff" stop-opacity="0.55"/><stop offset="100%" stop-color="#0a84ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="g6" cx="15%" cy="90%" r="45%"><stop offset="0%" stop-color="#ff2d55" stop-opacity="0.5"/><stop offset="100%" stop-color="#ff2d55" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="900" height="1125" fill="#0a0a0f"/>
  <rect width="900" height="1125" fill="url(#g1)"/>
  <rect width="900" height="1125" fill="url(#g2)"/>
  <rect width="900" height="1125" fill="url(#g3)"/>
  <rect width="900" height="1125" fill="url(#g4)"/>
  <rect width="900" height="1125" fill="url(#g5)"/>
  <rect width="900" height="1125" fill="url(#g6)"/>
  <g stroke="#ffffff" stroke-opacity="0.35" stroke-width="1.5">
    <line x1="180" y1="260" x2="420" y2="180"/>
    <line x1="420" y1="180" x2="700" y2="300"/>
    <line x1="180" y1="260" x2="330" y2="480"/>
    <line x1="330" y1="480" x2="700" y2="300"/>
    <line x1="330" y1="480" x2="560" y2="640"/>
    <line x1="560" y1="640" x2="760" y2="560"/>
    <line x1="560" y1="640" x2="420" y2="860"/>
    <line x1="420" y1="860" x2="680" y2="920"/>
    <line x1="180" y1="260" x2="240" y2="700"/>
    <line x1="240" y1="700" x2="420" y2="860"/>
  </g>
  <g fill="#ffffff">
    <circle cx="180" cy="260" r="9"/>
    <circle cx="420" cy="180" r="7"/>
    <circle cx="700" cy="300" r="10"/>
    <circle cx="330" cy="480" r="8"/>
    <circle cx="560" cy="640" r="11"/>
    <circle cx="760" cy="560" r="7"/>
    <circle cx="420" cy="860" r="9"/>
    <circle cx="680" cy="920" r="7"/>
    <circle cx="240" cy="700" r="6"/>
  </g>
</svg>
`)}`;

const multimediaImg = `data:image/svg+xml,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1125" viewBox="0 0 900 1125">
  <defs>
    <radialGradient id="m1" cx="50%" cy="30%" r="65%"><stop offset="0%" stop-color="#f5b942" stop-opacity="0.45"/><stop offset="100%" stop-color="#f5b942" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="900" height="1125" fill="#0a0a0f"/>
  <rect width="900" height="1125" fill="url(#m1)"/>
  <g fill="#f5b942" fill-opacity="0.85">
    <rect x="60" y="590" width="34" height="120" rx="17"/>
    <rect x="140" y="540" width="34" height="220" rx="17"/>
    <rect x="220" y="480" width="34" height="340" rx="17"/>
    <rect x="300" y="560" width="34" height="180" rx="17"/>
    <rect x="380" y="440" width="34" height="420" rx="17"/>
    <rect x="460" y="500" width="34" height="300" rx="17"/>
    <rect x="540" y="530" width="34" height="240" rx="17"/>
    <rect x="620" y="460" width="34" height="380" rx="17"/>
    <rect x="700" y="570" width="34" height="160" rx="17"/>
    <rect x="780" y="520" width="34" height="260" rx="17"/>
    <rect x="860" y="550" width="34" height="200" rx="17"/>
  </g>
  <g fill="#f5b942" fill-opacity="0.4">
    <rect x="60" y="920" width="34" height="60" rx="17"/>
    <rect x="140" y="880" width="34" height="140" rx="17"/>
    <rect x="220" y="905" width="34" height="90" rx="17"/>
    <rect x="300" y="840" width="34" height="220" rx="17"/>
    <rect x="380" y="890" width="34" height="120" rx="17"/>
    <rect x="460" y="860" width="34" height="180" rx="17"/>
    <rect x="540" y="820" width="34" height="260" rx="17"/>
    <rect x="620" y="900" width="34" height="100" rx="17"/>
    <rect x="700" y="850" width="34" height="200" rx="17"/>
    <rect x="780" y="880" width="34" height="140" rx="17"/>
    <rect x="860" y="910" width="34" height="80" rx="17"/>
  </g>
</svg>
`)}`;

// Card art for the app publishing service: a phone with the store triangle over a soft grid.
const appsArt = `data:image/svg+xml,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1100" viewBox="0 0 1600 1100">
  <defs>
    <radialGradient id="a1" cx="70%" cy="35%" r="55%"><stop offset="0%" stop-color="#22c55e" stop-opacity="0.40"/><stop offset="100%" stop-color="#22c55e" stop-opacity="0"/></radialGradient>
    <radialGradient id="a2" cx="20%" cy="75%" r="50%"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.30"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/></radialGradient>
    <pattern id="ag" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64 0H0V64" fill="none" stroke="#ffffff" stroke-opacity="0.06"/></pattern>
  </defs>
  <rect width="1600" height="1100" fill="#06080d"/>
  <rect width="1600" height="1100" fill="url(#ag)"/>
  <rect width="1600" height="1100" fill="url(#a1)"/>
  <rect width="1600" height="1100" fill="url(#a2)"/>
  <rect x="980" y="120" width="330" height="640" rx="48" fill="#0b0f17" stroke="#ffffff" stroke-opacity="0.35" stroke-width="4"/>
  <rect x="1005" y="170" width="280" height="520" rx="20" fill="#111827"/>
  <g transform="translate(1085 330) scale(5)">
    <path d="M3.6 2.3 13.4 12l-9.8 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1Z" fill="#00d7fe"/>
    <path d="m16.7 8.7-3.3 3.3-9.8-9.7c.3-.2.8-.2 1.2 0l11.9 6.4Z" fill="#00f076"/>
    <path d="m16.7 15.3-11.9 6.4c-.4.2-.9.2-1.2 0l9.8-9.7 3.3 3.3Z" fill="#ff3a44"/>
    <path d="m20.4 13.3-3.7 2-3.3-3.3 3.3-3.3 3.7 2c1 .6 1 2 0 2.6Z" fill="#ffd500"/>
  </g>
  <rect x="1060" y="520" width="170" height="16" rx="8" fill="#ffffff" fill-opacity="0.25"/>
  <rect x="1090" y="552" width="110" height="12" rx="6" fill="#ffffff" fill-opacity="0.15"/>
  <rect x="1060" y="600" width="170" height="44" rx="22" fill="#22c55e" fill-opacity="0.85"/>
  <g transform="translate(560 300)" opacity="0.9">
    <rect width="300" height="220" rx="18" fill="#0b0f17" stroke="#ffffff" stroke-opacity="0.25" stroke-width="3"/>
    <rect x="30" y="40" width="110" height="70" fill="#f25022"/><rect x="160" y="40" width="110" height="70" fill="#7fba00"/>
    <rect x="30" y="120" width="110" height="70" fill="#00a4ef"/><rect x="160" y="120" width="110" height="70" fill="#ffb900"/>
  </g>
  <path d="M860 410 C 920 410, 930 420, 975 420" stroke="#fbbf24" stroke-opacity="0.6" stroke-width="3" fill="none" stroke-dasharray="10 10"/>
</svg>
`)}`;

type Case = {
  id: string;
  industry: string;
  name: string;
  problem: string;
  solution: string;
  result: string;
  metric: { value: number; suffix: string; label: string; static?: boolean };
  tags: string[];
  cta: string;
  href?: string;
  /** Second button in the opened card (e.g. the BQN explorer). */
  secondary?: { label: string; href: string };
  image: string;
  /** Focus point of the picture (CSS object-position). */
  imagePos?: string;
  /** Picture for the opened card, if different from the card art. */
  detailImage?: string;
  status: Status;
  /** "Case" in the page language (set in OurWorkInAction). */
  caseWord?: string;
  statusWord?: string;
};

type Status = "live" | "preview" | "paused" | "service";

const STATUS_STYLE: Record<Status, { dot: string; text: string }> = {
  live: { dot: "bg-emerald-400", text: "text-emerald-300" },
  preview: { dot: "bg-amber-400", text: "text-amber-300" },
  paused: { dot: "bg-white/40", text: "text-white/60" },
  service: { dot: "bg-sky-400", text: "text-sky-300" },
};

const CASES: Case[] = [
  {
    id: "bitcoinqnics",
    industry: "Blockchain · Post-Quantum Cryptography",
    name: "Bitcoin Qnics (BQN)",
    problem: "Bitcoin signatures rely on elliptic-curve cryptography that a large quantum computer could break, and mining has moved from ordinary computers to industrial hardware.",
    solution: "Our own Bitcoin fork: every Bitcoin balance kept 1:1, post-quantum ML-DSA signatures (NIST FIPS 204) on bc1z addresses, and RandomX proof-of-work for ordinary CPUs, where ASICs and GPUs give no edge.",
    result: "A running preview network with a public explorer. The first transfer between two quantum-safe addresses is confirmed in block 979,646. Closed preview: BQN is not traded anywhere.",
    metric: { value: 1, suffix: ":1", label: "Every Bitcoin balance kept", static: true },
    tags: ["Post-Quantum", "ML-DSA · FIPS 204", "RandomX CPU Mining", "Preview"],
    cta: "Read the paper",
    href: "/blog/bitcoin-qnics-quantum-safe-bitcoin/",
    secondary: { label: "Open the explorer", href: "https://explorer.aibyteconsult.com/" },
    status: "preview",
    image: bqnArt,
    imagePos: "center 22%",
    detailImage: bqnShot,
  },
  {
    id: "nicstrading",
    industry: "Trading · Market Intelligence",
    name: "NICS Trading Ecosystem",
    problem: "Retail traders act on emotion and scattered information instead of a structured process across Forex, Gold and Crypto.",
    solution: "NICS Trading Ecosystem reads price action, Ichimoku, Fibonacci and volume confluence in real time, then delivers confidence-scored technical analysis with entries, stops and take-profit levels straight to Telegram and MT5 through our Vantage broker integration.",
    result: "A disciplined, always-on analysis engine with a public, verified track record instead of backtested promises.",
    metric: { value: 24, suffix: "/7", label: "Market analysis coverage" },
    tags: ["AI Trading", "Forex · Gold · Crypto", "Telegram + MT5", "Microsoft Store"],
    cta: "Explore AI Trading",
    href: VANTAGE_SITE_URL,
    secondary: { label: "Microsoft Store", href: storeUrl("NICS Trading Ecosystem") },
    status: "live",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "aquaterra",
    industry: "Metaverse · AI Education",
    name: "AquaTerra World",
    problem: "AI education is abstract and hard to engage with through slides and video alone.",
    solution: "AquaTerra World is our metaverse: 640,000 virtual land parcels as an interactive environment for learning AI, with a city market, careers and a world map. Play in the browser or install the Windows app from Microsoft Store.",
    result: "A live world you can open in the browser or install from Microsoft Store.",
    metric: { value: 640000, suffix: "", label: "Virtual land parcels planned" },
    tags: ["Metaverse", "AI Education", "Virtual Land", "Microsoft Store"],
    cta: "See AquaTerra World",
    href: "https://aquaterra.aibyteconsult.com/",
    secondary: { label: "Microsoft Store", href: storeUrl("AquaTerra World") },
    status: "live",
    image: aquaterraImg,
  },
  {
    id: "pride",
    industry: "Social Network · Community",
    name: "PRIDE Social Network",
    problem: "LGBTQ+ communities often lack a dedicated social platform built with their needs in mind.",
    solution: "We designed and built PRIDE Social Network (pride.aibyteconsult.com) end to end — profiles, feeds and community features, built in-house rather than on a template.",
    result: "A live platform already in use by an early group of real members, growing organically.",
    metric: { value: 100, suffix: "%", label: "In-house build, live today" },
    tags: ["Social Network", "Community", "LGBTQ+", "Microsoft Store"],
    cta: "Visit PRIDE Social",
    href: "https://pride.aibyteconsult.com/",
    secondary: { label: "Microsoft Store", href: storeUrl("PRIDE Social Network") },
    status: "live",
    image: prideImg,
  },
  {
    id: "alessandrostudio",
    industry: "Collectibles · 3D-Printed Miniatures",
    name: "Alessandro Studio",
    problem: "Hobbyists and collectors want unique, hand-finished miniature pieces, not mass-produced factory kits.",
    solution: "Ready-made 3D-printed miniature houses and collectibles, plus a custom AI studio that turns your own photo into a 3D model we print, hand-paint and ship to you.",
    result: "A real partner brand inside the NICS ecosystem, from ready-made pieces to fully custom one-of-a-kind commissions.",
    metric: { value: 24, suffix: "/7", label: "Ready-made & custom orders", static: true },
    tags: ["3D Printing", "Miniatures", "Custom AI Studio", "Collectibles"],
    cta: "Visit Alessandro Studio",
    href: "https://alessandro-studio.eu",
    status: "live",
    image: alessandroStudioImg,
  },
  {
    id: "multimedia",
    industry: "Music · Multimedia",
    name: "NICS Multimedia",
    problem: "Creative work outside our core AI products had no home or distribution.",
    solution: "Lyrics, musical idea and visual direction entirely by Aleksandr Tochilov; technical production by NICS Multimedia. Released on Spotify and other streaming platforms — starting with the track \"Just Live\".",
    result: "Real, released music available to stream today, not a mockup.",
    metric: { value: 1, suffix: "", label: "Track released, more in the works" },
    tags: ["Music", "Streaming", "Spotify", "Creative"],
    cta: "Read the Story",
    href: "/nics-multimedia",
    status: "live",
    image: multimediaImg,
  },
  {
    id: "apppublishing",
    industry: "Service · Google Play · Microsoft Store",
    name: "Your App on Google Play",
    problem: "Your customers live on their phones, but your business exists only as a website. Publishing in the stores means signing keys, store forms, policies, testing and review, and one mistake means rejection.",
    solution: `We turn your website or web app into an Android app and publish it on Google Play from our verified developer account, with Microsoft Store for Windows on request. From €${APP_PACKAGE_PRICES.quick} in 3 working days, full packages from €${APP_PACKAGE_PRICES.start} with 3 days of testing on real devices, then weekly maintenance from €${APP_SUPPORT_PRICE}. Express launch in 5 working days.`,
    result: "Your app in the store with your name and icon, tested before review and looked after every week so it stays live. We publish our own apps the same way.",
    metric: { value: 3, suffix: "", label: "Working days to launch, testing included", static: true },
    tags: [`From €${APP_PACKAGE_PRICES.quick}`, "Google Play", "Microsoft Store", "Android · Windows"],
    cta: "See packages and prices",
    href: "/app-publishing",
    secondary: { label: "Our app on Google Play", href: GOOGLE_PLAY_PROOF_URL },
    status: "service",
    image: appsArt,
  },
  {
    id: "propertypartner",
    industry: "Real Estate · Developers & Agencies",
    name: "Property Partner",
    problem: "Developers, agencies and independent agents lose buyers because they have no proper website and no way to answer property questions outside office hours.",
    solution: "The full package: a professional real estate website, an AI chat widget on the site, and an AI agent inside WhatsApp/Telegram that answers questions, sends listings and books viewings around the clock.",
    result: "A real digital presence and continuous contact with buyers, without hiring extra staff.",
    metric: { value: 24, suffix: "/7", label: "Always-on lead response" },
    tags: ["AI Agent", "Website", "Real Estate", "WhatsApp/Telegram"],
    cta: "Build My Property Package",
    status: "service",
    image: realestateAiImg,
  },
  {
    id: "nicsvideo",
    industry: "Content Creation · Automatic Video Editing",
    name: "NICS Video",
    problem: "Creators spend hours cutting raw clips into Shorts, Reels, TikToks and long YouTube videos, and still have to design covers by hand.",
    solution: "Upload your raw footage and NICS Video edits it automatically: a vertical short and a horizontal long video with covers in Russian and English, plus NICS Studio for fine-tuning in the browser.",
    result: "Ready-to-post videos for TikTok, YouTube and Instagram without sitting in an editor.",
    metric: { value: 2, suffix: "", label: "Formats from one upload: short + long", static: true },
    tags: ["Auto Editing", "TikTok · YouTube · Reels", "Auto Covers", "NICS Studio"],
    cta: "Try NICS Video",
    href: "/nics-video",
    status: "live",
    image: nicsVideoImg,
  },
];

// Card texts in the page language (src/i18n/workCases.ts), English if missing.
const localizeCases = (lang: string): Case[] => {
  const tx = workCases[lang];
  return CASES.map((c) => {
    let out: Case = c;
    // The BQN article exists in en / ru / bg.
    if (c.id === "bitcoinqnics" && (lang === "ru" || lang === "bg")) out = { ...out, href: `/${lang}${c.href}` };
    if (c.id === "apppublishing") out = { ...out, href: phasedPath("/app-publishing", lang) };
    if (!tx) return out;
    const w = tx.cases[c.id];
    return {
      ...out,
      caseWord: tx.caseWord,
      statusWord: tx.status?.[c.status],
      ...(w ? { industry: w.industry, solution: w.solution, cta: w.cta, metric: { ...c.metric, label: w.metric } } : {}),
      ...(w?.name ? { name: w.name } : {}),
      ...(w?.tags ? { tags: w.tags } : {}),
      ...(w?.secondary && out.secondary ? { secondary: { ...out.secondary, label: w.secondary } } : {}),
    };
  });
};

const STATUS_EN: Record<Status, string> = { live: "Live", preview: "Preview", paused: "Paused", service: "Service" };

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v).toString());
  useEffect(() => {
    if (inView) {
      const controls = animate(mv, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1] });
      return controls.stop;
    }
  }, [inView, to, mv]);
  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

function scrollToContact() {
  const el = document.getElementById("contact");
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function handleCta(c: Case) {
  if (!c.href) {
    scrollToContact();
    return;
  }
  if (c.href.startsWith("http")) window.open(c.href, "_blank", "noopener,noreferrer");
  else window.location.href = withTrailingSlash(c.href);
}

/** Icon and stack row of each project (same scheme as «Our Ecosystem», Alexander 2026-12-12). */
const PROJECT_META: Record<string, { icon: typeof Bitcoin; layer: "flagship" | "platforms" | "services" }> = {
  bitcoinqnics: { icon: Bitcoin, layer: "flagship" },
  nicstrading: { icon: TrendingUp, layer: "flagship" },
  aquaterra: { icon: Globe2, layer: "platforms" },
  pride: { icon: Users, layer: "platforms" },
  alessandrostudio: { icon: Box, layer: "platforms" },
  multimedia: { icon: Music, layer: "platforms" },
  apppublishing: { icon: Smartphone, layer: "services" },
  propertypartner: { icon: Building2, layer: "services" },
  nicsvideo: { icon: Clapperboard, layer: "services" },
};

const STATUS_CHIP: Record<Status, string> = {
  live: "bg-emerald-400/10 text-emerald-300 border-emerald-400/30",
  preview: "bg-amber-400/10 text-amber-300 border-amber-400/30",
  paused: "bg-white/5 text-white/60 border-white/15",
  service: "bg-sky-400/10 text-sky-300 border-sky-400/30",
};

function Metric({ c, className }: { c: Case; className: string }) {
  return (
    <div className={`font-semibold text-gradient-gold leading-none ${className}`}>
      {c.metric.static ? (
        <span className="tabular-nums">{c.metric.value}{c.metric.suffix}</span>
      ) : (
        <Counter to={c.metric.value} suffix={c.metric.suffix} />
      )}
    </div>
  );
}

/** One project tile: same instrument-panel tile as «Our Ecosystem», plus a cover strip and the metric. */
function ProjectTile({ c, index, number, flagship }: { c: Case; index: number; number: number; flagship: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = PROJECT_META[c.id]?.icon ?? Box;
  const onMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <>
      <motion.button
        type="button"
        onClick={() => setExpanded(true)}
        onMouseMove={onMove}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
        className="group relative h-full w-full rounded-2xl p-px text-left outline-none focus-visible:ring-2 focus-visible:ring-amber-300 [background:radial-gradient(320px_circle_at_var(--mx,50%)_var(--my,0%),rgba(251,191,36,0.75),rgba(255,255,255,0.10)_45%)]"
      >
        <div className="relative flex h-full flex-col overflow-hidden rounded-[15px] bg-[#0b0b12]">
          {/* Cover strip */}
          <div className={`relative overflow-hidden ${flagship ? "h-44 md:h-52" : "h-28"}`}>
            <img
              src={c.image}
              alt=""
              loading="lazy"
              style={{ objectPosition: c.imagePos ?? "center" }}
              className="absolute inset-0 h-full w-full object-cover opacity-70 transition-[transform,opacity] duration-[1200ms] ease-out group-hover:scale-110 group-hover:opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0b0b12]/40 to-[#0b0b12]" />
          </div>
          <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,50%),rgba(251,191,36,0.14),transparent_60%)]" />
          <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
          {["left-2.5 top-2.5 border-l border-t", "right-2.5 top-2.5 border-r border-t", "left-2.5 bottom-2.5 border-l border-b", "right-2.5 bottom-2.5 border-r border-b"].map((pos) => (
            <span key={pos} className={`pointer-events-none absolute z-10 h-3 w-3 border-white/25 transition-colors duration-500 group-hover:border-amber-300 ${pos}`} />
          ))}
          <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-4">
            <span className="rounded-md border border-white/15 bg-black/50 px-2 py-0.5 font-mono text-[10px] tracking-[0.2em] text-white/70 backdrop-blur">
              {String(number).padStart(2, "0")} <span className="text-white/35">/ {String(CASES.length).padStart(2, "0")}</span>
            </span>
            <span className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] backdrop-blur ${STATUS_CHIP[c.status]}`}>
              <span className={`h-1.5 w-1.5 rounded-full bg-current ${c.status === "paused" ? "" : "animate-pulse"}`} />
              {c.statusWord ?? STATUS_EN[c.status]}
            </span>
          </div>
          <div className={`relative -mt-8 flex flex-1 flex-col ${flagship ? "px-6 pb-6 md:px-7 md:pb-7" : "px-5 pb-5"}`}>
            <div className={`flex items-center justify-center rounded-xl border border-amber-300/25 bg-[#0b0b12] bg-gradient-to-br from-amber-400/20 to-amber-600/5 shadow-[0_0_30px_-8px_rgba(251,191,36,0.6)] ${flagship ? "h-12 w-12" : "h-10 w-10"}`}>
              <Icon className={`${flagship ? "h-6 w-6" : "h-5 w-5"} text-amber-200`} />
            </div>
            <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-amber-300/80 line-clamp-1">{c.industry}</div>
            <div className={`mt-1.5 font-semibold leading-tight text-white ${flagship ? "text-xl md:text-2xl" : "text-base"}`}>{c.name}</div>
            <p className={`mt-2 leading-relaxed text-white/60 ${flagship ? "text-sm" : "text-[13px] line-clamp-3"}`}>{c.solution}</p>
            <div className="mt-auto pt-4">
              {flagship && (
                <div className="mb-4 flex items-end gap-3 border-t border-white/10 pt-4">
                  <Metric c={c} className="text-4xl" />
                  <span className="pb-1 text-xs text-white/50">{c.metric.label}</span>
                </div>
              )}
              <div className="flex flex-wrap gap-1.5">
                {c.tags.slice(0, flagship ? 4 : 3).map((tg) => (
                  <span key={tg} className="rounded-md border border-white/10 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-white/55">{tg}</span>
                ))}
              </div>
            </div>
          </div>
          <ArrowRight className="absolute bottom-5 right-5 h-4 w-4 text-amber-300/0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-amber-300" />
        </div>
      </motion.button>
      <ExpandedCase open={expanded} onClose={() => setExpanded(false)} c={c} />
    </>
  );
}

/** Vertical data bus between two rows, with a pulse running down it (keyframes eco-bus in index.css). */
function RowBus() {
  return (
    <div className="relative mx-auto h-12 w-px overflow-hidden bg-gradient-to-b from-amber-300/40 to-white/10" aria-hidden="true">
      <span className="absolute left-1/2 h-3 w-[3px] -translate-x-1/2 rounded-full bg-amber-300 shadow-[0_0_10px_#fbbf24] animate-[eco-bus_1.6s_linear_infinite]" />
    </div>
  );
}

/*
 * 2026-12-24 (Alexander): on phones the opened card did not close and the page
 * scrolled behind it. Now the card is portalled to <body> (no transformed
 * ancestor can trap the fixed layer), the page underneath is locked in the
 * iOS-safe way (body position:fixed + restore scroll), the card scrolls inside
 * the overlay, the close button stays on screen with safe-area insets, and
 * Escape or the phone's Back gesture closes it too.
 */
function useCardLock(open: boolean, onClose: () => void) {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!open) return;
    const body = document.body;
    const html = document.documentElement;
    const y = window.scrollY;
    // Back button / back swipe closes the card instead of leaving the page.
    // Pushed before the lock, so the browser remembers the real scroll position.
    let pushed = false;
    try {
      window.history.pushState({ ...(window.history.state ?? {}), nicsCard: true }, "");
      pushed = true;
    } catch {
      /* ignore */
    }
    const prev = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
      htmlOverflow: html.style.overflow,
    };
    body.style.position = "fixed";
    body.style.top = `-${y}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";
    html.style.overflow = "hidden";

    const onPop = () => {
      pushed = false;
      closeRef.current();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("keydown", onKey);
      body.style.position = prev.position;
      body.style.top = prev.top;
      body.style.left = prev.left;
      body.style.right = prev.right;
      body.style.width = prev.width;
      body.style.overflow = prev.overflow;
      html.style.overflow = prev.htmlOverflow;
      window.scrollTo(0, y);
      if (pushed && window.history.state?.nicsCard) window.history.back();
    };
  }, [open]);
}

function ExpandedCase({ open, onClose, c }: { open: boolean; onClose: () => void; c: Case }) {
  useCardLock(open, onClose);
  if (typeof document === "undefined") return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        // Outside the overlay: its backdrop-filter would make it the containing
        // block of a fixed child, and the button would scroll away with the card.
        <motion.button
          key="close"
          type="button"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed z-[1001] flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white shadow-lg backdrop-blur hover:bg-black/90 md:h-10 md:w-10"
          style={{ top: "max(12px, env(safe-area-inset-top))", right: "max(12px, env(safe-area-inset-right))" }}
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </motion.button>
      )}
      {open && (
        <motion.div
          key="card"
          role="dialog"
          aria-modal="true"
          aria-label={c.name}
          className="fixed inset-0 z-[1000] overflow-y-auto overscroll-contain bg-black/85 backdrop-blur-sm [-webkit-overflow-scrolling:touch]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="flex min-h-full items-start justify-center px-3 pt-16 md:items-center md:p-10"
            style={{ paddingBottom: "max(24px, env(safe-area-inset-bottom))" }}
            onClick={onClose}
          >
          <motion.div
            initial={{ scale: 0.92, y: 40, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.94, y: 20, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-neutral-950 shadow-2xl"
          >
            <div className="relative h-56 md:h-80">
              <img src={c.detailImage ?? c.image} alt={c.name} style={{ objectPosition: c.detailImage ? "left top" : c.imagePos ?? "center" }} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-transparent" />
              <div className="absolute bottom-0 p-6 md:p-8">
                <div className="text-[11px] uppercase tracking-[0.25em] text-white/70">{c.industry}</div>
                <h3 className="mt-2 text-3xl md:text-4xl font-semibold text-white">{c.name}</h3>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-6 p-6 md:p-8 text-white">
              <div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-white/50 mb-2">Problem</div>
                <p className="text-sm text-white/80 leading-relaxed">{c.problem}</p>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-primary mb-2">AI Solution</div>
                <p className="text-sm text-white/80 leading-relaxed">{c.solution}</p>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-white/50 mb-2">Business Result</div>
                <p className="text-sm text-white/80 leading-relaxed">{c.result}</p>
                <div className="mt-3 text-3xl font-semibold text-gradient-gold">
                  {c.metric.static ? (
                    <span className="tabular-nums">{c.metric.value}{c.metric.suffix}</span>
                  ) : (
                    <Counter to={c.metric.value} suffix={c.metric.suffix} />
                  )}
                </div>
                <div className="text-xs text-white/60">{c.metric.label}</div>
              </div>
            </div>
            {c.id === "multimedia" && (
              <div className="px-6 md:px-8 pb-6 md:pb-8">
                <iframe
                  title="NICS Multimedia — Spotify player"
                  data-testid="embed-iframe"
                  style={{ borderRadius: 12 }}
                  src="https://open.spotify.com/embed/album/1Sj5W4WdKgCUOw0ziLSrDX?utm_source=generator&si=7b1b89c7df784bf8"
                  width="100%"
                  height="152"
                  frameBorder="0"
                  allowFullScreen
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                />
              </div>
            )}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 p-6 md:p-8">
              <div className="flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <span key={t} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-wider text-white/70">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                {c.secondary && (
                  <a
                    href={c.secondary.href}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    {c.secondary.label}
                  </a>
                )}
                <button
                  onClick={() => {
                    if (!c.href) {
                      // Close first: the page under the card is locked while it is open.
                      onClose();
                      window.setTimeout(scrollToContact, 350);
                    } else handleCta(c);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-sm font-semibold text-white shadow-gold hover:opacity-90"
                >
                  {c.cta} <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

const OurWorkInAction = () => {
  const { t, language } = useLanguage();
  const cases = useMemo(() => localizeCases(language), [language]);
  const rowNames = (homeCorp[language] ?? homeCorp.en).work;
  const ROWS: { id: "flagship" | "platforms" | "services"; label: string; cols: string }[] = [
    { id: "flagship", label: rowNames.flagship, cols: "md:grid-cols-2" },
    { id: "platforms", label: rowNames.platforms, cols: "sm:grid-cols-2 lg:grid-cols-4" },
    { id: "services", label: rowNames.services, cols: "md:grid-cols-3" },
  ];
  return (
    <section id="projects" className="relative overflow-hidden bg-[#07070b] py-24 md:py-32 text-white">
      {/* Same background as «Our Ecosystem» */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(ellipse at 50% 30%, rgba(251,191,36,0.10), transparent 55%), radial-gradient(ellipse at 15% 85%, rgba(59,130,246,0.08), transparent 50%), radial-gradient(ellipse at 85% 15%, rgba(20,184,166,0.08), transparent 50%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse at center, black 40%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse at center, black 40%, transparent 75%)",
          }}
        />
        {Array.from({ length: 24 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-[3px] w-[3px] rounded-full bg-white/40"
            style={{ left: `${(i * 41) % 100}%`, top: `${(i * 59) % 100}%` }}
            animate={{ y: [0, -20, 0], opacity: [0.15, 0.6, 0.15] }}
            transition={{ duration: 6 + (i % 5), repeat: Infinity, delay: (i % 7) * 0.4, ease: "easeInOut" }}
          />
        ))}
      </div>

      <div className="container relative mx-auto px-4">
        {/* Header, same scheme as «Our Ecosystem» */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-14 space-y-4 text-center md:mb-20"
        >
          <div className="text-[11px] font-medium tracking-[0.35em] text-amber-300/80">NICS · PROJECT LAYER</div>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
            {t("owia.title1")}{" "}
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-transparent">{t("owia.title2")}</span>
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-white/60 md:text-lg">{t("owia.subtitle")}</p>
        </motion.div>

        {/* Project stack: flagship -> live platforms -> products & services */}
        <div className="relative mx-auto max-w-6xl">
          {ROWS.map((R, ri) => {
            const items = cases.filter((c) => PROJECT_META[c.id]?.layer === R.id);
            return (
              <div key={R.id}>
                <div className="mb-4 flex items-center gap-3">
                  <span className="rounded-md border border-amber-300/30 bg-amber-300/10 px-2 py-0.5 font-mono text-[10px] tracking-[0.2em] text-amber-200">
                    P{String(ri + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/70">{R.label}</span>
                  <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
                  <span className="font-mono text-[10px] tracking-[0.2em] text-white/35">{String(items.length).padStart(2, "0")}</span>
                </div>
                <div className={`grid grid-cols-1 gap-4 ${R.cols}`}>
                  {items.map((c, i) => (
                    <ProjectTile key={c.id} c={c} index={i} number={cases.indexOf(c) + 1} flagship={R.id === "flagship"} />
                  ))}
                </div>
                {ri < ROWS.length - 1 && <RowBus />}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-20 max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 p-10 md:p-14"
        >
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
          <div className="relative grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-semibold leading-tight">
                {t("owia.cta.title1")} <span className="text-gradient-gold">{t("owia.cta.title2")}</span>
              </h3>
              <p className="mt-4 text-white/70 max-w-lg">
                {t("owia.cta.desc")}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <button
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-semibold text-white shadow-gold hover:opacity-90"
              >
                {t("owia.cta.btn1")} <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                {t("owia.cta.btn2")}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OurWorkInAction;
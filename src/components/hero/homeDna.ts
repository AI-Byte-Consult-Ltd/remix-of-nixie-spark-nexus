// Shared geometry of the home-page DNA spiral, so the product nodes and the
// quantum cloud sit exactly on it. DnaHelix bends its axis with
// sin(u * PI * 1.2 + t * 0.15) * len * 0.025, where t = performance.now()/1000;
// homeAxisPoint repeats that formula so overlays follow the same bend.

export const HOME_DNA = {
  from: [0.36, 1.04] as [number, number],
  to: [1.04, 0.02] as [number, number],
};

export const homeAxisPoint = (width: number, height: number, u: number, t: number) => {
  const x0 = HOME_DNA.from[0] * width;
  const y0 = HOME_DNA.from[1] * height;
  const dx = HOME_DNA.to[0] * width - x0;
  const dy = HOME_DNA.to[1] * height - y0;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const bend = Math.sin(u * Math.PI * 1.2 + t * 0.15) * len * 0.025;
  return { x: x0 + dx * u + nx * bend, y: y0 + dy * u + ny * bend, ex: dx / len, ey: dy / len, len };
};

// The "swarm" bloom (2026-11-13, Alexander): in the middle of the spiral the
// strands swell into a breathing sphere of the same dust, then contract back
// into a plain double helix. One cycle: helix -> sphere -> helix.
const smooth = (a: number, b: number, x: number) => {
  const k = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};
export const HOME_BLOOM_U = 0.62;
export const HOME_BLOOM_CYCLE = 10;
/** 0 = plain helix, 1 = fully open sphere. t in seconds (performance.now()/1000). */
export const homeBloomAmount = (t: number) => {
  const p = (t % HOME_BLOOM_CYCLE) / HOME_BLOOM_CYCLE;
  return smooth(0.06, 0.4, p) - smooth(0.62, 0.94, p);
};
/** Sphere radius in px for a hero of this size, with a gentle pulse while open. */
export const homeBloomRadius = (width: number, height: number, t: number) => {
  const base = width < 768 ? Math.min(width * 0.34, height * 0.2) : Math.min(height * 0.25, width * 0.17);
  return base * (1 + 0.06 * Math.sin(t * 2.2) + 0.025 * Math.sin(t * 5.1 + 1));
};

export type HeroProduct = { label: string; href: string; external?: boolean; color: string };

// The NICS products shown in the home hero. If a product is added to the
// Header services menu, add it here too.
export const HERO_PRODUCTS: HeroProduct[] = [
  { label: "NICS Trading Ecosystem", href: "/trading", color: "#f5b83d" },
  // Our own Bitcoin instead of NICS Video (Alexander, 2026-12-12). Since 2026-12-18 the BQN block
  // under the hero gave its place to the app publishing service, so this opens the Bitcoin Qnics paper.
  { label: "Bitcoin Qnics", href: "/blog/bitcoin-qnics-quantum-safe-bitcoin/", color: "#f7931a" },
  { label: "NICS Real Estate", href: "https://estate.aibyteconsult.com", external: true, color: "#4ade80" },
  { label: "NICS Multimedia", href: "/nics-multimedia", color: "#a78bfa" },
  { label: "NICS AI Lab", href: "https://github.com/AI-Byte-Consult-Ltd/nics-ai-lab", external: true, color: "#6cc6ff" },
  // Our own trading model (Alexander, 2026-11-18); jumps to the lab block below the hero.
  { label: "NICS Trading", href: "#nics-ai-lab", color: "#fde047" },
];

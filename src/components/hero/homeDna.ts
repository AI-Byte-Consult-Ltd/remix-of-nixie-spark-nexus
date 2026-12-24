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
  // 2026-12-24 (Alexander): the spiral shows AquaTerra World, NICS Games, NICS Language,
  // NICS Vision and NICS AI Lab. NICS Trading, NICS Multimedia, NICS Real Estate,
  // Bitcoin Qnics and NICS Trading Ecosystem left the spiral (still in the menu).
  { label: "AquaTerra World", href: "https://aquaterra.aibyteconsult.com/", external: true, color: "#22d3ee" },
  { label: "NICS Games", href: "/nics-games", color: "#f472b6" },
  { label: "NICS Language", href: "#nics-ai-lab", color: "#a78bfa" },
  { label: "NICS Vision", href: "#nics-ai-lab", color: "#4ade80" },
  { label: "NICS AI Lab", href: "https://github.com/AI-Byte-Consult-Ltd/nics-ai-lab", external: true, color: "#6cc6ff" },
];

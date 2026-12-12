/*
 * 2026-12-12 (Alexander): the living particle orb for the «Our Ecosystem»
 * block. Our own design: a sphere of glowing dust that breathes with a
 * heartbeat, and long filaments of light flowing around it like a field.
 *
 * Two stacked 2D canvases:
 *   - `field`: slow clouds of coloured haze plus filaments. Each filament is
 *     a tracer moving through a flow field that remembers its last positions
 *     and is drawn as one long line fading toward its tail.
 *   - `core`: the sphere, cleared every frame. Points on a slowly turning
 *     sphere, displaced by noise, sized by depth and lit by a pulse that runs
 *     across the surface.
 *
 * Three looks (`variant`):
 *   "stream"  the field flows past the orb and bends around it (cold blue).
 *   "dipole"  arcs leave one pole and return to the other, a magnetosphere.
 *   "vortex"  the field spirals into the orb, blue with amber sparks.
 *   "nebula"  closest to the brief: a grainy, uneven, translucent shell of
 *             thousands of sparkling cyan grains with a frayed edge and dotted
 *             rings around it, inside silky white-blue strands and blue smoke.
 *             Monochrome, no gold.
 *   "flare"   the dipole field with a slow twist and amber sparks, and the
 *             orb erupts like a star: plasma loops rise from its rim and
 *             fall back, jets of hot plasma are thrown out into space.
 *
 * Decorative only. The caller pauses it off screen; reduced motion draws a
 * still frame.
 */

export type OrbVariant = "stream" | "dipole" | "vortex" | "flare" | "nebula";

type RGB = [number, number, number];

interface Palette {
  core: RGB[];
  field: RGB[];
  glow: RGB;
  spark?: RGB;
}

const PALETTES: Record<OrbVariant, Palette> = {
  nebula: {
    core: [[120, 220, 255], [170, 240, 255], [80, 185, 255], [225, 250, 255]],
    field: [[200, 222, 255], [150, 200, 255], [110, 165, 255]],
    glow: [30, 110, 255],
  },
  flare: {
    core: [[110, 210, 255], [170, 235, 255], [140, 160, 255], [230, 248, 255]],
    field: [[90, 170, 255], [140, 130, 255], [110, 230, 255], [255, 180, 80]],
    glow: [70, 110, 255],
    spark: [255, 200, 110],
  },
  stream: {
    core: [[90, 200, 255], [140, 225, 255], [210, 245, 255], [60, 150, 255]],
    field: [[70, 150, 255], [120, 200, 255], [180, 225, 255]],
    glow: [40, 120, 255],
  },
  dipole: {
    core: [[110, 210, 255], [170, 235, 255], [140, 160, 255], [230, 248, 255]],
    field: [[90, 170, 255], [140, 130, 255], [110, 230, 255]],
    glow: [70, 110, 255],
  },
  vortex: {
    core: [[80, 190, 255], [150, 225, 255], [225, 245, 255], [255, 205, 120]],
    field: [[70, 150, 255], [120, 205, 255], [255, 190, 90]],
    glow: [40, 110, 240],
    spark: [255, 200, 110],
  },
};

/* ---------- 3D simplex noise (standard algorithm, compact) ---------- */
const GRAD3 = [
  [1, 1, 0], [-1, 1, 0], [1, -1, 0], [-1, -1, 0], [1, 0, 1], [-1, 0, 1],
  [1, 0, -1], [-1, 0, -1], [0, 1, 1], [0, -1, 1], [0, 1, -1], [0, -1, -1],
];
function makeNoise(seed = 7) {
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i += 1) p[i] = i;
  let s = seed;
  for (let i = 255; i > 0; i -= 1) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    const t = p[i];
    p[i] = p[j];
    p[j] = t;
  }
  const perm = new Uint8Array(512);
  for (let i = 0; i < 512; i += 1) perm[i] = p[i & 255];
  const F3 = 1 / 3;
  const G3 = 1 / 6;
  return (x: number, y: number, z: number) => {
    const s0 = (x + y + z) * F3;
    const i = Math.floor(x + s0);
    const j = Math.floor(y + s0);
    const k = Math.floor(z + s0);
    const t0 = (i + j + k) * G3;
    const x0 = x - (i - t0);
    const y0 = y - (j - t0);
    const z0 = z - (k - t0);
    let i1, j1, k1, i2, j2, k2;
    if (x0 >= y0) {
      if (y0 >= z0) { i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 1; k2 = 0; }
      else if (x0 >= z0) { i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 0; k2 = 1; }
      else { i1 = 0; j1 = 0; k1 = 1; i2 = 1; j2 = 0; k2 = 1; }
    } else if (y0 < z0) { i1 = 0; j1 = 0; k1 = 1; i2 = 0; j2 = 1; k2 = 1; }
    else if (x0 < z0) { i1 = 0; j1 = 1; k1 = 0; i2 = 0; j2 = 1; k2 = 1; }
    else { i1 = 0; j1 = 1; k1 = 0; i2 = 1; j2 = 1; k2 = 0; }
    const x1 = x0 - i1 + G3, y1 = y0 - j1 + G3, z1 = z0 - k1 + G3;
    const x2 = x0 - i2 + 2 * G3, y2 = y0 - j2 + 2 * G3, z2 = z0 - k2 + 2 * G3;
    const x3 = x0 - 1 + 0.5, y3 = y0 - 1 + 0.5, z3 = z0 - 1 + 0.5;
    const ii = i & 255, jj = j & 255, kk = k & 255;
    let n = 0;
    const corner = (tx: number, ty: number, tz: number, g: number) => {
      let t = 0.6 - tx * tx - ty * ty - tz * tz;
      if (t < 0) return 0;
      const gr = GRAD3[g % 12];
      t *= t;
      return t * t * (gr[0] * tx + gr[1] * ty + gr[2] * tz);
    };
    n += corner(x0, y0, z0, perm[ii + perm[jj + perm[kk]]]);
    n += corner(x1, y1, z1, perm[ii + i1 + perm[jj + j1 + perm[kk + k1]]]);
    n += corner(x2, y2, z2, perm[ii + i2 + perm[jj + j2 + perm[kk + k2]]]);
    n += corner(x3, y3, z3, perm[ii + 1 + perm[jj + 1 + perm[kk + 1]]]);
    return 32 * n;
  };
}

/** Soft round glow sprite, drawn once per colour. */
function sprite(c: RGB, size: number) {
  const cv = document.createElement("canvas");
  cv.width = cv.height = size;
  const g = cv.getContext("2d")!;
  const r = size / 2;
  const gr = g.createRadialGradient(r, r, 0, r, r, r);
  gr.addColorStop(0, `rgba(255,255,255,1)`);
  gr.addColorStop(0.18, `rgba(${c[0]},${c[1]},${c[2]},0.95)`);
  gr.addColorStop(0.45, `rgba(${c[0]},${c[1]},${c[2]},0.25)`);
  gr.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
  g.fillStyle = gr;
  g.fillRect(0, 0, size, size);
  return cv;
}

/** Heartbeat: a strong beat, a softer echo, then rest. 0..1. */
function heartbeat(t: number, period = 2.4) {
  const ph = (t % period) / period;
  const beat = (c: number, w: number) => Math.exp(-((ph - c) * (ph - c)) / (2 * w * w));
  return Math.min(1, beat(0.08, 0.035) + 0.6 * beat(0.24, 0.045));
}

export interface OrbOptions {
  variant: OrbVariant;
  /** Fewer particles (phones). */
  lite?: boolean;
  /** Orb radius as a share of min(width, height). */
  scale?: number;
}

export interface OrbHandle {
  start: () => void;
  stop: () => void;
  resize: () => void;
  /** Draw one settled frame (reduced motion). */
  still: () => void;
  /** Advance by dt seconds and draw (for recording previews). */
  step: (dt: number) => void;
  destroy: () => void;
}

export function createOrb(field: HTMLCanvasElement, core: HTMLCanvasElement, opts: OrbOptions): OrbHandle {
  const fctx = field.getContext("2d")!;
  const cctx = core.getContext("2d")!;
  const pal = PALETTES[opts.variant];
  const noise = makeNoise({ stream: 11, dipole: 23, vortex: 37, flare: 23, nebula: 23 }[opts.variant]);
  const lite = !!opts.lite;
  const scale = opts.scale ?? 0.26;

  const coreSprites = pal.core.map((c) => sprite(c, 32));
  const sparkSprite = pal.spark ? sprite(pal.spark, 32) : null;

  let W = 0;
  let H = 0;
  let dpr = 1;
  let R = 100;
  let cx = 0;
  let cy = 0;

  // Sphere points: unit vectors + per-point jitter.
  const nShell = lite ? 1100 : 2600;
  const nInner = lite ? 260 : 700;
  const pts: Array<{ x: number; y: number; z: number; r: number; c: number; s: number }> = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < nShell; i += 1) {
    const y = 1 - (i / (nShell - 1)) * 2;
    const rr = Math.sqrt(1 - y * y);
    const th = golden * i;
    // small jitter so the lattice does not read as a pattern
    let ux = Math.cos(th) * rr + (Math.random() - 0.5) * 0.05;
    let uy = y + (Math.random() - 0.5) * 0.05;
    let uz = Math.sin(th) * rr + (Math.random() - 0.5) * 0.05;
    const ul = Math.hypot(ux, uy, uz);
    ux /= ul; uy /= ul; uz /= ul;
    pts.push({ x: ux, y: uy, z: uz, r: 1, c: i % pal.core.length, s: 0.6 + Math.random() * 0.8 });
  }
  for (let i = 0; i < nInner; i += 1) {
    const u = Math.random() * 2 - 1;
    const th = Math.random() * Math.PI * 2;
    const rr = Math.sqrt(1 - u * u);
    const rad = Math.cbrt(Math.random()) * 0.85;
    pts.push({ x: Math.cos(th) * rr, y: u, z: Math.sin(th) * rr, r: rad, c: (i + 1) % pal.core.length, s: 0.4 + Math.random() * 0.6 });
  }

  // Field tracers.
  const neb = opts.variant === "nebula";
  const nTr = neb ? (lite ? 260 : 620) : lite ? 200 : 440;
  const TAIL = neb ? (lite ? 80 : 110) : lite ? 70 : 100;
  type Tracer = { x: number; y: number; hx: Float32Array; hy: Float32Array; head: number; len: number; age: number; life: number; c: number; w: number };
  const tr: Tracer[] = [];

  const spawn = (t: Tracer | null) => {
    const o: Tracer = t ?? { x: 0, y: 0, hx: new Float32Array(TAIL), hy: new Float32Array(TAIL), head: 0, len: 0, age: 0, life: 0, c: 0, w: 1 };
    const v = opts.variant;
    if (v === "stream") {
      // Enter from the left edge region or anywhere, flow to the right.
      const roll = Math.random();
      if (roll < 0.4) {
        // just upstream of the orb, so many lines hug it
        o.x = cx - R * (1.3 + Math.random() * 2.2);
        o.y = cy + (Math.random() - 0.5) * R * 3.2;
      } else if (roll < 0.7) {
        o.x = -W * 0.05 + Math.random() * W * 0.2;
        o.y = Math.random() * H;
      } else {
        o.x = Math.random() * W;
        o.y = Math.random() * H;
      }
    } else if (v === "dipole" || v === "flare" || v === "nebula") {
      // Leave from near a pole of the orb.
      const a = Math.random() * Math.PI * 2;
      const rr = R * (1.12 + Math.random() * 0.3);
      o.x = cx + Math.cos(a) * rr * 0.6;
      o.y = cy + (Math.random() < 0.5 ? -1 : 1) * rr * (0.55 + Math.random() * 0.3);
      if (Math.random() < 0.35) {
        o.x = cx + (Math.random() - 0.5) * W;
        o.y = cy + (Math.random() - 0.5) * H;
      }
    } else {
      // Vortex: start on a wide ring and spiral in.
      const a = Math.random() * Math.PI * 2;
      const rr = Math.max(W, H) * (0.25 + Math.random() * 0.45);
      o.x = cx + Math.cos(a) * rr;
      o.y = cy + Math.sin(a) * rr * 0.62;
    }
    o.head = 0;
    o.len = 0;
    o.age = 0;
    o.life = 160 + Math.random() * 280;
    o.c = Math.floor(Math.random() * pal.field.length);
    if (pal.spark && Math.random() < 0.12) o.c = pal.field.length - 1;
    else if (pal.spark) o.c = Math.floor(Math.random() * (pal.field.length - 1));
    o.w = neb ? 0.3 + Math.random() * 0.6 : 0.4 + Math.random() * 0.9;
    return o;
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = field.clientWidth;
    H = field.clientHeight;
    for (const cv of [field, core]) {
      cv.width = Math.max(1, Math.floor(W * dpr));
      cv.height = Math.max(1, Math.floor(H * dpr));
    }
    fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    R = Math.min(W, H) * scale;
    cx = W / 2;
    cy = H / 2;
    tr.length = 0;
    for (let i = 0; i < nTr; i += 1) {
      const o = spawn(null);
      tr.push(o);
    }
    // let the field run a little so it opens already flowing
    for (let i = 0; i < TAIL + 20; i += 1) stepField(0.2);
    for (const o of tr) o.age = Math.random() * o.life * 0.8;
    fctx.clearRect(0, 0, W, H);
  };

  /** Flow velocity at (x, y), time t, pulse p. */
  const flow = (x: number, y: number, t: number, p: number): [number, number] => {
    const dx = x - cx;
    const dy = y - cy;
    const r2 = dx * dx + dy * dy + 1;
    const r = Math.sqrt(r2);
    const n1 = noise(x * 0.0022, y * 0.0022, t * 0.09);
    const n2 = noise(x * 0.0022 + 40, y * 0.0022 - 17, t * 0.09);
    const v = opts.variant;
    const Rf = R * 1.18;
    let vx = 0;
    let vy = 0;
    if (v === "stream") {
      // Potential flow past a cylinder, the stream swaying slowly.
      const sway = 0.35 * Math.sin(t * 0.17);
      const ux = Math.cos(sway);
      const uy = Math.sin(sway);
      // rotate into stream frame
      const lx = dx * ux + dy * uy;
      const ly = -dx * uy + dy * ux;
      const k = (Rf * Rf) / r2;
      const cos2 = (lx * lx - ly * ly) / r2;
      const sin2 = (2 * lx * ly) / r2;
      const fx = 1 - k * cos2;
      const fy = -k * sin2;
      vx = fx * ux - fy * uy;
      vy = fx * uy + fy * ux;
      // a gentle swirl near the orb and noisy wisps
      const sw = (0.9 * Rf * Rf) / (r2 + Rf * Rf);
      vx += (-dy / r) * sw + n1 * 0.55;
      vy += (dx / r) * sw * 0.6 + n2 * 0.55;
    } else if (v === "dipole" || v === "flare" || v === "nebula") {
      // Field of a vertical dipole, tilted slowly: B ~ (3(m·r̂)r̂ - m) / r³
      const tilt = 0.25 * Math.sin(t * 0.13);
      const mx = Math.sin(tilt);
      const my = -Math.cos(tilt);
      const rx = dx / r;
      const ry = dy / r;
      const md = mx * rx + my * ry;
      let bx = 3 * md * rx - mx;
      let by = 3 * md * ry - my;
      const bl = Math.hypot(bx, by) + 1e-6;
      bx /= bl;
      by /= bl;
      // always flow away from the north pole side
      const nz = v === "nebula" ? 1.0 : 0.45;
      vx = bx + n1 * nz;
      vy = by + n2 * nz;
      if (r < Rf && v !== "nebula") {
        vx += (dx / r) * 0.8;
        vy += (dy / r) * 0.8;
      }
      if (v === "flare" || v === "nebula") {
        // a slow twist of the field around the orb (from the vortex look)
        const tw = (1.2 * Rf * Rf) / (r2 + Rf * Rf * 0.6);
        vx += (-dy / r) * tw * 0.8;
        vy += (dx / r) * tw * 0.5;
      }
    } else {
      // Spiral in, with an elliptical (tilted disc) look.
      const ey = dy / 0.62;
      const re = Math.hypot(dx, ey) + 1;
      const tx = -ey / re;
      const ty = (dx / re) * 0.62;
      const inward = re > Rf * 1.1 ? 0.35 : -0.6;
      vx = tx * 1.1 - (dx / re) * inward + n1 * 0.4;
      vy = ty * 1.1 - ((ey * 0.62) / re) * inward + n2 * 0.4;
    }
    const sp = 2.1 * (1 + 0.5 * p);
    return [vx * sp, vy * sp];
  };

  /* ---------- eruptions ("flare" only) ---------- */
  const flare = opts.variant === "flare";
  const hotSprites = flare ? [sprite([255, 245, 220], 32), sprite([255, 200, 100], 32), sprite([255, 120, 50], 32)] : [];
  // A loop: plasma flowing along an arch between two footpoints on the rim.
  type Loop = { a: number; w: number; h: number; t0: number; life: number; n: number; seed: number };
  // A jet: hot blobs thrown out from the rim, falling back under the orb's pull or escaping.
  type Blob = { x: number; y: number; vx: number; vy: number; px: number; py: number; age: number; life: number; s: number };
  const loops: Loop[] = [];
  const blobs: Blob[] = [];
  const flashes: Array<{ a: number; t0: number; k: number }> = [];
  let nextErupt = 1.2;

  const erupt = () => {
    const a = Math.random() * Math.PI * 2;
    const big = Math.random() < 0.3;
    flashes.push({ a, t0: t, k: big ? 1.4 : 1 });
    if (Math.random() < 0.6 || big) {
      loops.push({ a, w: 0.18 + Math.random() * 0.22, h: 0.35 + Math.random() * (big ? 0.7 : 0.4), t0: t, life: 3.5 + Math.random() * 2.5, n: lite ? 70 : 160, seed: Math.random() * 100 });
    }
    if (Math.random() < 0.5 || big) {
      const cnt = (lite ? 50 : 120) * (big ? 1.8 : 1);
      const a2 = a + (Math.random() - 0.5) * 0.2;
      for (let i = 0; i < cnt; i += 1) {
        const spread = (Math.random() - 0.5) * 0.45;
        const dir = a2 + spread;
        const sp = (1.6 + Math.random() * 4.2) * (big ? 1.3 : 1) * (R / 140);
        const x = cx + Math.cos(a2) * R;
        const y = cy + Math.sin(a2) * R;
        blobs.push({ x, y, px: x, py: y, vx: Math.cos(dir) * sp, vy: Math.sin(dir) * sp, age: 0, life: 110 + Math.random() * 140, s: 5 + Math.random() * 9 });
      }
    }
  };

  const drawPlasma = (p: number, dt: number) => {
    if (!flare) return;
    if (t > nextErupt) {
      erupt();
      nextErupt = t + 0.7 + Math.random() * 1.6;
    }
    cctx.globalCompositeOperation = "lighter";
    // flashes on the rim
    for (let i = flashes.length - 1; i >= 0; i -= 1) {
      const f = flashes[i];
      const age = t - f.t0;
      if (age > 1.6) { flashes.splice(i, 1); continue; }
      const k = Math.exp(-age * 2.2) * f.k * 1.3;
      const x = cx + Math.cos(f.a) * R;
      const y = cy + Math.sin(f.a) * R;
      const rad = R * (0.35 + 0.5 * (1 - Math.exp(-age * 3)));
      const g = cctx.createRadialGradient(x, y, 0, x, y, rad);
      g.addColorStop(0, `rgba(255,240,210,${(0.85 * k).toFixed(3)})`);
      g.addColorStop(0.3, `rgba(255,170,80,${(0.45 * k).toFixed(3)})`);
      g.addColorStop(1, "rgba(255,120,50,0)");
      cctx.fillStyle = g;
      cctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    // loops
    for (let i = loops.length - 1; i >= 0; i -= 1) {
      const L = loops[i];
      const age = t - L.t0;
      if (age > L.life) { loops.splice(i, 1); continue; }
      const grow = Math.min(1, age / 0.9);
      const fade = Math.min(1, (L.life - age) / 1.2);
      for (let k = 0; k < 3; k += 1) {
        const hk = L.h * grow * (0.8 + k * 0.17) * (1 + 0.15 * p);
        cctx.beginPath();
        for (let q = 0; q <= 24; q += 1) {
          const sq = q / 24;
          const th = L.a - L.w + 2 * L.w * sq;
          const rr = R * (1 + hk * Math.sin(Math.PI * sq));
          const x = cx + Math.cos(th) * rr;
          const y = cy + Math.sin(th) * rr;
          if (q === 0) cctx.moveTo(x, y);
          else cctx.lineTo(x, y);
        }
        cctx.strokeStyle = `rgba(255,${150 + k * 30},${70 + k * 30},${(0.22 * fade).toFixed(3)})`;
        cctx.lineWidth = 6 - k * 1.6;
        cctx.stroke();
      }
      for (let j = 0; j < L.n; j += 1) {
        // each grain runs along the arch; a few strands of slightly different height
        const strand = (j % 4) / 4;
        const s0 = ((j * 0.6180339) % 1 + age * (0.18 + strand * 0.08)) % 1;
        const th = L.a - L.w + 2 * L.w * s0;
        const h = L.h * grow * (0.8 + strand * 0.35) * (1 + 0.15 * p);
        const wob = noise(L.seed + j * 0.3, age * 0.8, strand * 3) * 0.06;
        const rr = R * (1 + (h + wob) * Math.sin(Math.PI * s0));
        const x = cx + Math.cos(th) * rr;
        const y = cy + Math.sin(th) * rr;
        const hot = Math.sin(Math.PI * s0); // hottest at the top of the arch
        const spr = hotSprites[hot > 0.9 ? 0 : hot > 0.4 ? 1 : 2];
        const size = (5 + 7 * hot) * (0.8 + 0.4 * p);
        cctx.globalAlpha = Math.min(1, (0.45 + 0.55 * hot) * fade);
        cctx.drawImage(spr, x - size / 2, y - size / 2, size, size);
      }
    }
    cctx.globalAlpha = 1;
    // jets
    cctx.lineCap = "round";
    const g0 = R * R * 0.07 * (R / 140); // pull of the orb: most plasma falls back, the fastest escapes
    for (let i = blobs.length - 1; i >= 0; i -= 1) {
      const b = blobs[i];
      const dx = b.x - cx;
      const dy = b.y - cy;
      const r2 = dx * dx + dy * dy;
      const r = Math.sqrt(r2);
      b.px = b.x;
      b.py = b.y;
      const acc = g0 / (r2 * r + 1);
      b.vx -= dx * acc;
      b.vy -= dy * acc;
      // the field bends the plasma a little
      b.vx += (-dy / r) * 0.02;
      b.vy += (dx / r) * 0.02;
      b.x += b.vx * (dt / 0.016);
      b.y += b.vy * (dt / 0.016);
      b.age += 1;
      if (b.age > b.life || r < R * 0.97) { blobs.splice(i, 1); continue; }
      const f = b.age / b.life;
      const a = (1 - f) * (b.age < 6 ? b.age / 6 : 1);
      const c = f < 0.25 ? "255,240,210" : f < 0.6 ? "255,185,90" : "255,120,60";
      cctx.strokeStyle = `rgba(${c},${(a * 0.35).toFixed(3)})`;
      cctx.lineWidth = b.s * 0.28 * (1 - f * 0.6);
      cctx.beginPath();
      cctx.moveTo(b.x - b.vx * 1.6, b.y - b.vy * 1.6);
      cctx.lineTo(b.x, b.y);
      cctx.stroke();
      cctx.globalAlpha = a * 0.8;
      const sz = b.s * 1.5 * (1 - f * 0.5);
      cctx.drawImage(hotSprites[f < 0.25 ? 0 : f < 0.6 ? 1 : 2], b.x - sz / 2, b.y - sz / 2, sz, sz);
      cctx.globalAlpha = 1;
    }
    cctx.globalCompositeOperation = "source-over";
  };

  let t = 0;
  let last = 0;
  let raf = 0;
  let running = false;
  let rotY = 0;

  /** Move every tracer one step and record its position. */
  const stepField = (p: number) => {
    for (let k = 0; k < tr.length; k += 1) {
      const o = tr[k];
      const [vx, vy] = flow(o.x, o.y, t, p);
      o.x += vx;
      o.y += vy;
      o.age += 1;
      o.hx[o.head] = o.x;
      o.hy[o.head] = o.y;
      o.head = (o.head + 1) % TAIL;
      if (o.len < TAIL) o.len += 1;
      const rr = Math.hypot(o.x - cx, o.y - cy);
      const out = o.x < -60 || o.x > W + 60 || o.y < -60 || o.y > H + 60;
      const inside = rr < R * (opts.variant === "vortex" ? 0.85 : opts.variant === "stream" ? 0.95 : neb ? 1.2 : 1.06);
      if (o.age > o.life || out || inside) spawn(o);
    }
  };

  // Slow clouds of haze around the orb.
  const nClouds = neb ? (lite ? 7 : 12) : lite ? 5 : 8;
  const clouds = Array.from({ length: nClouds }, (_, i) => ({
    a: (i / nClouds) * Math.PI * 2 + Math.random() * 0.5,
    d: 1.3 + Math.random() * 1.1,
    s: 1.1 + Math.random() * 1.3,
    sp: (Math.random() < 0.5 ? -1 : 1) * (0.03 + Math.random() * 0.05),
    c: i % pal.field.length,
  }));

  const drawField = (p: number, dt: number) => {
    stepField(p);
    if (dt > 0.03) stepField(p);
    fctx.clearRect(0, 0, W, H);
    fctx.globalCompositeOperation = "lighter";

    for (const cl of clouds) {
      const a = cl.a + t * cl.sp;
      const wob = noise(cl.a * 3, t * 0.07, 5);
      const x = cx + Math.cos(a) * R * cl.d * (1 + 0.25 * wob) * 1.5;
      const y = cy + Math.sin(a) * R * cl.d * (0.75 + 0.2 * wob);
      const rad = R * cl.s * (neb ? 1.5 : 1) * (1 + 0.08 * p);
      const c = neb ? ([[25, 90, 255], [40, 130, 255], [20, 60, 200]] as RGB[])[cl.c % 3] : pal.field[pal.spark ? cl.c % (pal.field.length - 1) : cl.c];
      const al = (neb ? 0.05 + 0.08 * (wob + 1) : 0.05 + 0.04 * (wob + 1)) * (0.8 + 0.4 * p);
      const g = fctx.createRadialGradient(x, y, 0, x, y, rad);
      g.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${al.toFixed(3)})`);
      g.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
      fctx.fillStyle = g;
      fctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }

    fctx.lineCap = "round";
    fctx.lineJoin = "round";
    const SEG = 4; // tail drawn in chunks, dimmer toward the end
    for (let k = 0; k < tr.length; k += 1) {
      const o = tr[k];
      if (o.len < 3) continue;
      const lf = Math.min(1, o.age / 30) * Math.min(1, (o.life - o.age) / 40);
      const rr = Math.hypot(o.x - cx, o.y - cy);
      const near = Math.max(0, 1 - (rr - R) / (R * 2.6)) * Math.min(1, Math.max(0, (rr - R * 1.02) / (R * 0.3)));
      const base = (neb ? 0.14 + 0.5 * near : 0.2 + 0.55 * near) * lf * (0.7 + 0.55 * p);
      if (base < 0.01) continue;
      const c = pal.field[o.c];
      const chunk = Math.ceil(o.len / SEG);
      for (let sgi = 0; sgi < SEG; sgi += 1) {
        const from = sgi * chunk;
        const to = Math.min(o.len - 1, from + chunk);
        if (to <= from) break;
        const a = base * (1 - sgi / SEG);
        fctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`;
        fctx.lineWidth = o.w * (1 - sgi * 0.22);
        fctx.beginPath();
        for (let j = from; j <= to; j += 1) {
          const idx = (o.head - 1 - j + TAIL * 2) % TAIL;
          if (j === from) fctx.moveTo(o.hx[idx], o.hy[idx]);
          else fctx.lineTo(o.hx[idx], o.hy[idx]);
        }
        fctx.stroke();
      }
    }
    fctx.globalCompositeOperation = "source-over";
  };

  /* ---------- grainy shell ("nebula" only) ---------- */
  // kind: 0 shell grain, 1 frayed grain, 2 inner dust, 3 ring dot
  const G = neb ? (lite ? 4200 : 10000) : 0;
  const gx = new Float32Array(G), gy = new Float32Array(G), gz = new Float32Array(G);
  const gr = new Float32Array(G), gs = new Float32Array(G), gph = new Float32Array(G);
  const gk = new Uint8Array(G), gring = new Uint8Array(G);
  const rings: Array<{ ux: number; uy: number; uz: number; vx: number; vy: number; vz: number; w: number }> = [];
  const grainSprites = neb ? [sprite([140, 225, 255], 12), sprite([200, 245, 255], 12), sprite([90, 180, 255], 12)] : [];
  if (neb) {
    for (let k = 0; k < 4; k += 1) {
      // a random plane through the centre for each dotted ring
      const a = Math.random() * Math.PI, b = Math.random() * Math.PI * 2;
      const nx = Math.sin(a) * Math.cos(b), ny = Math.cos(a), nz = Math.sin(a) * Math.sin(b);
      let ux = -nz, uy = 0, uz = nx;
      const ul = Math.hypot(ux, uy, uz) || 1;
      ux /= ul; uy /= ul; uz /= ul;
      const vx = ny * uz - nz * uy, vy = nz * ux - nx * uz, vz = nx * uy - ny * ux;
      rings.push({ ux, uy, uz, vx, vy, vz, w: (Math.random() < 0.5 ? -1 : 1) * (0.05 + Math.random() * 0.12) });
    }
    const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    let i = 0;
    const nRing = Math.floor(G * 0.16), nInner = Math.floor(G * 0.12), nFray = Math.floor(G * 0.07);
    while (i < G - nRing - nInner - nFray) {
      const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, rr = Math.sqrt(1 - u * u);
      const x = Math.cos(th) * rr, y = u, z = Math.sin(th) * rr;
      // uneven density: clumps and thin patches
      const d = noise(x * 2.2, y * 2.2, z * 2.2) * 0.6 + noise(x * 5, y * 5, z * 5) * 0.4;
      if (Math.random() > 0.25 + 0.75 * Math.max(0, d + 0.45)) continue;
      gx[i] = x; gy[i] = y; gz[i] = z;
      gr[i] = 1 + gauss() * 0.035 + d * 0.05;
      gs[i] = 0.5 + Math.random() * Math.random() * 1.6;
      gph[i] = Math.random() * Math.PI * 2;
      gk[i] = 0;
      i += 1;
    }
    for (let n = 0; n < nFray; n += 1, i += 1) {
      // ragged edge: grains drifting off the surface, more on the lower side
      const u = Math.random() < 0.6 ? 0.2 + Math.random() * 0.8 : Math.random() * 2 - 1;
      const th = Math.random() * Math.PI * 2, rr = Math.sqrt(1 - u * u);
      gx[i] = Math.cos(th) * rr; gy[i] = u; gz[i] = Math.sin(th) * rr;
      gr[i] = 1.04 + Math.pow(Math.random(), 2) * 0.35;
      gs[i] = 0.4 + Math.random() * 0.9;
      gph[i] = Math.random() * Math.PI * 2;
      gk[i] = 1;
    }
    for (let n = 0; n < nInner; n += 1, i += 1) {
      const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, rr = Math.sqrt(1 - u * u);
      gx[i] = Math.cos(th) * rr; gy[i] = u; gz[i] = Math.sin(th) * rr;
      gr[i] = Math.cbrt(Math.random()) * 0.88;
      gs[i] = 0.4 + Math.random() * 0.8;
      gph[i] = Math.random() * Math.PI * 2;
      gk[i] = 2;
    }
    for (let n = 0; i < G; n += 1, i += 1) {
      const k = n % rings.length;
      let th = Math.random() * Math.PI * 2;
      // gaps along each ring
      while (noise(k * 7, Math.cos(th) * 2, Math.sin(th) * 2) < -0.25) th = Math.random() * Math.PI * 2;
      gx[i] = th; // angle along the ring
      gr[i] = 1.06 + k * 0.03 + gauss() * 0.012;
      gs[i] = 0.4 + Math.random() * 0.7;
      gph[i] = Math.random() * Math.PI * 2;
      gk[i] = 3;
      gring[i] = k;
    }
  }

  /*
   * "Speech": the shell swells and changes shape as if the system were
   * talking. Phrases of a few seconds with pauses between; inside a phrase,
   * syllable-rate peaks. Smoothed with a fast attack and slower release.
   */
  let vox = 0;
  const updateVoice = (dt: number) => {
    const phrase = noise(t * 0.22, 4.2, 1.7);
    const gate = Math.min(1, Math.max(0, (phrase + 0.05) * 3));
    const syll = Math.pow(0.5 + 0.5 * Math.sin(t * Math.PI * 2 * 3.6 + noise(t * 0.9, 2, 2) * 4), 2);
    const target = gate * (0.35 * syll + 0.65 * Math.min(1, Math.abs(noise(t * 5.5, 1.1, 0.3)) * 2.2));
    const k = target > vox ? Math.min(1, dt * 18) : Math.min(1, dt * 5);
    vox += (target - vox) * k;
  };

  const drawNebula = (p: number) => {
    cctx.clearRect(0, 0, W, H);
    const breath = 1 + 0.025 * Math.sin(t * 0.9) + 0.02 * p + 0.09 * vox;
    const Rb = R * breath;
    cctx.globalCompositeOperation = "lighter";
    const g = pal.glow;
    p = Math.max(p * 0.5, vox);
    const halo = cctx.createRadialGradient(cx, cy, Rb * 0.2, cx, cy, Rb * 2);
    halo.addColorStop(0, `rgba(${g[0]},${g[1]},${g[2]},${(0.22 + 0.16 * p).toFixed(3)})`);
    halo.addColorStop(0.5, `rgba(${g[0]},${g[1]},${g[2]},${(0.1 + 0.06 * p).toFixed(3)})`);
    halo.addColorStop(1, `rgba(${g[0]},${g[1]},${g[2]},0)`);
    cctx.fillStyle = halo;
    cctx.fillRect(cx - Rb * 2, cy - Rb * 2, Rb * 4, Rb * 4);
    // translucent inner cloud
    const inner = cctx.createRadialGradient(cx - Rb * 0.15, cy - Rb * 0.1, 0, cx, cy, Rb);
    inner.addColorStop(0, `rgba(120,215,255,${(0.26 + 0.16 * p).toFixed(3)})`);
    inner.addColorStop(0.75, "rgba(60,170,255,0.12)");
    inner.addColorStop(1, "rgba(60,150,255,0)");
    cctx.fillStyle = inner;
    cctx.beginPath();
    cctx.arc(cx, cy, Rb, 0, Math.PI * 2);
    cctx.fill();

    const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
    const tiltX = 0.32 + 0.06 * Math.sin(t * 0.21);
    const cosX = Math.cos(tiltX), sinX = Math.sin(tiltX);
    const wave = ((t % 2.4) / 2.4) * 2.6 - 1.3;
    const tw = t * 3.1;
    for (let i = 0; i < G; i += 1) {
      const k = gk[i];
      let x: number, y: number, z: number;
      if (k === 3) {
        const rg = rings[gring[i]];
        const th = gx[i] + t * rg.w;
        const c = Math.cos(th), s2 = Math.sin(th);
        x = (rg.ux * c + rg.vx * s2) * gr[i];
        y = (rg.uy * c + rg.vy * s2) * gr[i];
        z = (rg.uz * c + rg.vz * s2) * gr[i];
      } else {
        let rad = gr[i];
        if (k === 0) rad += noise(gx[i] * 1.3 + t * 0.2, gy[i] * 1.3, gz[i] * 1.3 - t * 0.15) * 0.03 + 0.02 * p;
        else if (k === 1) rad += 0.04 * Math.sin(t * 0.7 + gph[i]);
        else rad *= 1 + 0.1 * p;
        x = gx[i] * rad; y = gy[i] * rad; z = gz[i] * rad;
      }
      if (vox > 0.01 && k !== 2) {
        // talking: lobes of the shell bulge and sink, the pattern drifting
        const ln = Math.hypot(x, y, z) || 1;
        const d = noise(x / ln * 1.3 + t * 0.55, y / ln * 1.3 - t * 0.3, z / ln * 1.3 + 9) +
          0.3 * noise(x / ln * 2.6 - t * 0.9, y / ln * 2.6, z / ln * 2.6 + t * 0.4);
        const f = 1 + vox * (0.4 * d + 0.06);
        x *= f; y *= f; z *= f;
      }
      const x1 = x * cosY + z * sinY;
      const z1 = -x * sinY + z * cosY;
      const y1 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;
      const persp = 1 / (1 - z2 * 0.25);
      const sx = cx + x1 * Rb * persp;
      const sy = cy + y1 * Rb * persp;
      const depth = (z2 + 1) / 2;
      const twinkle = 0.55 + 0.45 * Math.sin(tw * (0.6 + (gph[i] % 1)) + gph[i] * 7);
      let a: number;
      if (k === 0) {
        const limb = Math.pow(1 - Math.min(1, Math.abs(z2)), 2.5);
        const band = Math.exp(-((gy[i] - wave) * (gy[i] - wave)) / 0.015);
        a = (0.1 + 0.35 * depth + 0.5 * limb + 0.5 * band) * twinkle;
      } else if (k === 1) a = (0.25 + 0.35 * depth) * twinkle;
      else if (k === 2) a = 0.18 + 0.2 * depth;
      else a = (0.25 + 0.5 * depth) * twinkle;
      a *= (0.75 + 0.45 * p) * 1.7;
      if (a < 0.03) continue;
      cctx.globalAlpha = Math.min(1, a);
      const size = (2.6 + 3 * gs[i]) * persp * (0.7 + 0.5 * depth);
      cctx.drawImage(grainSprites[i % 3], sx - size / 2, sy - size / 2, size, size);
    }
    cctx.globalAlpha = 1;
    cctx.globalCompositeOperation = "source-over";
  };

  const drawCore = (p: number) => {
    if (neb) {
      drawNebula(p);
      return;
    }
    cctx.clearRect(0, 0, W, H);
    const breath = 1 + 0.045 * Math.sin(t * 0.9) + 0.05 * p;
    const Rb = R * breath;

    // outer glow
    cctx.globalCompositeOperation = "lighter";
    const g = pal.glow;
    const gr = cctx.createRadialGradient(cx, cy, Rb * 0.1, cx, cy, Rb * 2.2);
    gr.addColorStop(0, `rgba(${g[0]},${g[1]},${g[2]},${(0.32 + 0.25 * p).toFixed(3)})`);
    gr.addColorStop(0.45, `rgba(${g[0]},${g[1]},${g[2]},${(0.12 + 0.1 * p).toFixed(3)})`);
    gr.addColorStop(1, `rgba(${g[0]},${g[1]},${g[2]},0)`);
    cctx.fillStyle = gr;
    cctx.fillRect(cx - Rb * 2.3, cy - Rb * 2.3, Rb * 4.6, Rb * 4.6);

    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const tiltX = 0.38 + 0.08 * Math.sin(t * 0.21);
    const cosX = Math.cos(tiltX);
    const sinX = Math.sin(tiltX);
    // a ring of light that sweeps over the surface on each beat
    const wave = ((t % 2.4) / 2.4) * 2.6 - 1.3;

    for (let i = 0; i < pts.length; i += 1) {
      const q = pts[i];
      const nz = noise(q.x * 1.1 + t * 0.22, q.y * 1.1, q.z * 1.1 - t * 0.18);
      const shell = q.r === 1;
      const rad = shell ? 1 + nz * 0.035 + 0.025 * p : q.r * (1 + 0.15 * p);
      let x = q.x * rad;
      let y = q.y * rad;
      let z = q.z * rad;
      // rotate Y then X
      const x1 = x * cosY + z * sinY;
      const z1 = -x * sinY + z * cosY;
      const y1 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;
      x = x1; y = y1; z = z2;
      const persp = 1 / (1 - z * 0.28);
      const sx = cx + x * Rb * persp;
      const sy = cy + y * Rb * persp;
      const depth = (z + 1) / 2; // 0 back .. 1 front
      const band = shell ? Math.exp(-((q.y - wave) * (q.y - wave)) / 0.02) : 0;
      // limb: points seen edge-on glow brighter, like a shell of light
      const limb = shell ? Math.pow(1 - Math.abs(z), 3) : 0;
      let a = shell ? 0.12 + 0.4 * depth + 0.55 * limb : 0.22 + 0.3 * depth;
      a *= 0.7 + 0.5 * p;
      a = Math.min(1, a + band * 0.7);
      const size = (shell ? 5.5 : 4.5) * q.s * persp * (0.6 + 0.6 * depth) * (1 + band * 0.8);
      cctx.globalAlpha = a;
      const spr = sparkSprite && i % 23 === 0 ? sparkSprite : coreSprites[q.c];
      cctx.drawImage(spr, sx - size / 2, sy - size / 2, size, size);
    }
    cctx.globalAlpha = 1;

    // bright heart
    const hr = Rb * (0.35 + 0.12 * p);
    const hg = cctx.createRadialGradient(cx, cy, 0, cx, cy, hr);
    hg.addColorStop(0, `rgba(220,245,255,${(0.25 + 0.35 * p).toFixed(3)})`);
    hg.addColorStop(1, `rgba(${g[0]},${g[1]},${g[2]},0)`);
    cctx.fillStyle = hg;
    cctx.fillRect(cx - hr, cy - hr, hr * 2, hr * 2);
    cctx.globalCompositeOperation = "source-over";
  };

  const advance = (dt: number) => {
    t += dt;
    rotY += dt * 0.18;
    const p = heartbeat(t);
    if (neb) updateVoice(dt);
    drawField(neb ? Math.max(p * 0.5, vox) : p, dt);
    drawCore(p);
    drawPlasma(p, dt);
  };

  const frame = (now: number) => {
    if (!running) return;
    advance(last ? Math.min(0.05, (now - last) / 1000) : 0.016);
    last = now;
    raf = requestAnimationFrame(frame);
  };

  const still = () => {
    drawField(0.3, 0.016);
    drawCore(0.4);
  };

  return {
    start: () => {
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(frame);
    },
    stop: () => {
      running = false;
      cancelAnimationFrame(raf);
    },
    resize,
    still,
    step: advance,
    destroy: () => {
      running = false;
      cancelAnimationFrame(raf);
    },
  };
}

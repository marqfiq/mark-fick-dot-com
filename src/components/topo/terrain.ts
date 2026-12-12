// Deterministic terrain shared by the build-time contour renderer and the
// client-side contour tracer, so both agree on the elevation at any point.

export type Feature = { u: number; v: number };

export type SheetLayout = {
  id: "wide" | "tall";
  width: number; // viewBox units
  height: number;
  cols: number; // terrain grid resolution
  rows: number;
  seed: number;
  summit: Feature & { size: number };
  lake: Feature & { rx: number; ry: number };
  /**
   * A window onto the wide sheet, in its viewBox units. A cropped sheet is the
   * same ground as the desktop map, seen closer, rather than its own terrain.
   */
  crop?: { x: number; y: number; w: number };
};

export const FEET_MAX = 3000;
export const INTERVAL = 100; // contour interval, feet
export const INDEX_EVERY = 5; // every 5th contour is an index contour

function mulberry32(a: number) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makePerlin(seed: number) {
  const rand = mulberry32(seed);
  const p = new Uint8Array(512);
  const base = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [base[i], base[j]] = [base[j], base[i]];
  }
  for (let i = 0; i < 512; i++) p[i] = base[i & 255];
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const grad = (h: number, x: number, y: number) => {
    switch (h & 7) {
      case 0: return x + y;
      case 1: return -x + y;
      case 2: return x - y;
      case 3: return -x - y;
      case 4: return x;
      case 5: return -x;
      case 6: return y;
      default: return -y;
    }
  };
  return (x: number, y: number) => {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;
    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);
    const u = fade(xf);
    const v = fade(yf);
    const aa = p[p[X] + Y], ab = p[p[X] + Y + 1];
    const ba = p[p[X + 1] + Y], bb = p[p[X + 1] + Y + 1];
    const x1 = grad(aa, xf, yf) + u * (grad(ba, xf - 1, yf) - grad(aa, xf, yf));
    const x2 = grad(ab, xf, yf - 1) + u * (grad(bb, xf - 1, yf - 1) - grad(ab, xf, yf - 1));
    return x1 + v * (x2 - x1); // roughly -1..1
  };
}

export function makeTerrain(layout: SheetLayout): {
  elevation: (u: number, v: number) => number;
  woodland: (u: number, v: number) => number;
} {
  if (layout.crop) {
    const base = makeTerrain(WIDE);
    const { x, y, w } = layout.crop;
    const h = (w * layout.height) / layout.width;
    const bu = (u: number) => (x + u * w) / WIDE.width;
    const bv = (v: number) => (y + v * h) / WIDE.height;
    return {
      elevation: (u, v) => base.elevation(bu(u), bv(v)),
      woodland: (u, v) => base.woodland(bu(u), bv(v)),
    };
  }
  const noise = makePerlin(layout.seed);
  const veg = makePerlin(layout.seed + 101);
  const aspect = layout.width / layout.height;
  const fbm = (x: number, y: number, n: typeof noise, oct = 5) => {
    let amp = 0.5, freq = 1, sum = 0;
    for (let i = 0; i < oct; i++) {
      sum += amp * n(x * freq, y * freq);
      amp *= 0.5;
      freq *= 2.03;
    }
    return sum;
  };
  const { summit, lake } = layout;

  /** Elevation in feet at normalized sheet coordinates (u, v in 0..1). */
  function elevation(u: number, v: number) {
    const x = u * aspect * 2.1;
    const y = v * 2.1;
    let h = 0.4 + 1.25 * fbm(x, y, noise);
    // A ridge rising toward the summit benchmark.
    const du = (u - summit.u) * aspect, dv = v - summit.v;
    h += 0.45 * Math.exp(-(du * du + dv * dv) / 0.05);
    // A basin that holds the lake.
    const lu = (u - lake.u) / lake.rx, lv = (v - lake.v) / lake.ry;
    h -= 0.75 * Math.exp(-(lu * lu + lv * lv) / 2.2);
    return Math.max(0, Math.min(1, h)) * FEET_MAX;
  }

  /** Woodland density, used for the green tint fields. */
  function woodland(u: number, v: number) {
    return fbm(u * aspect * 1.6 + 7, v * 1.6 + 3, veg, 4);
  }

  return { elevation, woodland };
}

export const WIDE: SheetLayout = {
  id: "wide",
  width: 1440,
  height: 860,
  cols: 192,
  rows: 115,
  seed: 31415,
  summit: { u: 0.635, v: 0.27, size: 212 },
  lake: { u: 0.57, v: 0.86, rx: 0.07, ry: 0.07 },
};

// The phone sheet is a closer view of the desktop map around the photo.
const TALL_CROP = { x: 730, y: 60, w: 640 };
const TALL_W = 400;
const TALL_H = 360;
const toTall = (f: { u: number; v: number }) => {
  const k = TALL_W / TALL_CROP.w;
  return { u: (f.u * WIDE.width - TALL_CROP.x) / TALL_CROP.w, v: ((f.v * WIDE.height - TALL_CROP.y) * k) / TALL_H };
};

export const TALL: SheetLayout = {
  id: "tall",
  width: TALL_W,
  height: TALL_H,
  cols: 100,
  rows: 90,
  seed: 31415,
  crop: TALL_CROP,
  summit: { ...toTall(WIDE.summit), size: Math.round((WIDE.summit.size * TALL_W) / TALL_CROP.w) },
  lake: { ...toTall(WIDE.lake), rx: 0, ry: 0 },
};

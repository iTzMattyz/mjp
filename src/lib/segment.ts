/**
 * Click-prompted segmentation: one point in, one mask out. No model involved.
 *
 * 1. Flood outward from the seed, always through the most similar pixel next.
 *    Each pixel records the "level" at which the flood first reached it.
 * 2. Every level is therefore a candidate mask, nested inside the next one.
 *    Keep the most stable: the one that barely changes when the threshold moves.
 *    Segment Anything ranks its masks with the same stability score.
 */

export interface LabImage {
  width: number;
  height: number;
  /** CIE L*a*b*, 3 floats per pixel. */
  lab: Float32Array;
}

export interface Mask {
  /** Flood level per pixel. A pixel is in the mask when level <= threshold. */
  levels: Uint8Array;
  threshold: number;
  /** IoU of the masks just inside and just outside the threshold, 0..1. */
  stability: number;
  /** Fraction of the image covered, 0..1. */
  area: number;
  /** Pixels in the mask at each threshold. */
  areas: Uint32Array;
}

const LEVELS = 120;
const UNREACHED = 255;
const LEVELS_PER_DELTA_E = 2;
const STABILITY_OFFSET = 5;
const MIN_AREA = 0.002;
const MAX_AREA = 0.3;

export const MIN_THRESHOLD = STABILITY_OFFSET;
export const MAX_THRESHOLD = LEVELS - STABILITY_OFFSET - 1;

/** Masks are nested, so IoU(inner, outer) is just inner area / outer area. */
export const stabilityAt = (areas: Uint32Array, t: number) =>
  areas[t - STABILITY_OFFSET] / areas[t + STABILITY_OFFSET];

/** A shape known in advance, spreading from the point so it animates like the others. */
export function fromShape(shape: Uint8Array, width: number, seedX: number, seedY: number): Mask {
  const reach = (i: number) => Math.hypot((i % width) - seedX, Math.floor(i / width) - seedY);
  const areas = new Uint32Array(LEVELS);
  let furthest = 1;
  shape.forEach((inside, i) => inside && (furthest = Math.max(furthest, reach(i))));

  const levels = Uint8Array.from(shape, (inside, i) =>
    inside ? Math.round((reach(i) / furthest) * MAX_THRESHOLD) : UNREACHED
  );
  levels.forEach((level) => level < LEVELS && areas[level]++);
  areas.forEach((n, i) => (areas[i] = n + (i > 0 ? areas[i - 1] : 0)));

  return {
    levels,
    threshold: MAX_THRESHOLD,
    stability: 1,
    area: areas[LEVELS - 1] / shape.length,
    areas,
  };
}

const linear = (v: number) => {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
// Math.hypot guards against overflow we cannot hit, and is several times slower.
const distance = (x: number, y: number, z: number) => Math.sqrt(x * x + y * y + z * z);
const labCurve = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);

export function toLab(rgba: ArrayLike<number>, width: number, height: number): LabImage {
  const lab = new Float32Array(width * height * 3);

  for (let i = 0; i < width * height; i++) {
    const r = linear(rgba[i * 4]);
    const g = linear(rgba[i * 4 + 1]);
    const b = linear(rgba[i * 4 + 2]);
    const x = labCurve((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.9505);
    const y = labCurve(0.2126 * r + 0.7152 * g + 0.0722 * b);
    const z = labCurve((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.089);
    lab[i * 3] = 116 * y - 16;
    lab[i * 3 + 1] = 500 * (x - y);
    lab[i * 3 + 2] = 200 * (y - z);
  }

  return { width, height, lab };
}

export function segment({ width, height, lab }: LabImage, seedX: number, seedY: number): Mask {
  const total = width * height;
  const levels = new Uint8Array(total).fill(UNREACHED);
  const counts = new Uint32Array(LEVELS);
  const queue: number[][] = Array.from({ length: LEVELS }, () => []);

  // Seed colour is a 3x3 mean, so one noisy pixel does not decide the mask.
  const seed = [0, 0, 0];
  let samples = 0;
  for (let y = Math.max(0, seedY - 1); y <= Math.min(height - 1, seedY + 1); y++) {
    for (let x = Math.max(0, seedX - 1); x <= Math.min(width - 1, seedX + 1); x++) {
      for (let c = 0; c < 3; c++) seed[c] += lab[(y * width + x) * 3 + c];
      samples++;
    }
  }
  const [sl, sa, sb] = seed.map((v) => v / samples);

  const visit = (from: number, to: number, level: number) => {
    if (levels[to] !== UNREACHED) return;
    const a = from * 3;
    const b = to * 3;
    const drift = distance(lab[b] - sl, lab[b + 1] - sa, lab[b + 2] - sb);
    const edge = distance(lab[b] - lab[a], lab[b + 1] - lab[a + 1], lab[b + 2] - lab[a + 2]);
    // Drift counts for less than an edge, so smooth gradients (sky) stay whole.
    const cost = Math.round((drift * 0.6 + edge * 0.6) * LEVELS_PER_DELTA_E);
    const next = Math.max(level, cost);
    if (next < LEVELS) queue[next].push(to);
  };

  queue[0].push(seedY * width + seedX);
  for (let level = 0; level < LEVELS; level++) {
    const bucket = queue[level];
    while (bucket.length > 0) {
      const p = bucket.pop()!;
      if (levels[p] !== UNREACHED) continue;
      levels[p] = level;
      counts[level]++;

      const x = p % width;
      if (x > 0) visit(p, p - 1, level);
      if (x < width - 1) visit(p, p + 1, level);
      if (p >= width) visit(p, p - width, level);
      if (p < total - width) visit(p, p + width, level);
    }
  }

  const areas = new Uint32Array(LEVELS);
  counts.forEach((n, i) => (areas[i] = n + (i > 0 ? areas[i - 1] : 0)));

  let threshold = STABILITY_OFFSET;
  let bestScore = 0;
  for (let t = MIN_THRESHOLD; t <= MAX_THRESHOLD; t++) {
    const area = areas[t] / total;
    if (area > MAX_AREA) break;
    // Until something scores, keep the largest mask that has not leaked everywhere.
    if (bestScore === 0) threshold = t;
    if (area < MIN_AREA) continue;
    // Big masks are usually leaks, so they have to be more stable to win.
    const score = stabilityAt(areas, t) * (1 - area);
    if (score > bestScore) {
      bestScore = score;
      threshold = t;
    }
  }

  return {
    levels,
    threshold,
    stability: stabilityAt(areas, threshold),
    area: areas[threshold] / total,
    areas,
  };
}

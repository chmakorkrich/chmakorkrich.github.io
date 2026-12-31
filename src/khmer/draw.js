// Khmer motifs drawn as SVG paths, so they stay sharp and can take any colour.
import { rng } from '../manga/shapes.js';
const n = (v) => +v.toFixed(1);
const poly = (pts) => `M${pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`;

/** Lotus-bud temple tower. `ink` is the silhouette, `cut` the carved lines inside it. */
function tower(cx, base, h, w, tiers = 9) {
  const bud = (t) => Math.pow(1 - Math.pow(t, 2.5), 0.82) * 0.92 + 0.06;
  const body = h * 0.24, top = h * 0.1, th = (h - body - top) / tiers;
  const right = [[w / 2, base], [w / 2, base - body * 0.82], [w * 0.57, base - body * 0.86], [w * 0.57, base - body]];
  let cut = '';
  for (let i = 0; i < tiers; i++) {
    const y = base - body - i * th, a = (w / 2) * bud(i / tiers), b = (w / 2) * bud((i + 1) / tiers);
    right.push([a, y], [a * 1.0, y - th * 0.45], [a * 1.07 + 1, y - th * 1.22], [b * 0.98, y - th * 0.74]);
    cut += `M${n(cx - a * 0.94)} ${n(y - th * 0.1)}H${n(cx + a * 0.94)}`;
    // a row of small flame-shaped antefixes on each tier
    const k = Math.max(1, Math.round(a / 7));
    for (let j = -k; j <= k; j++) {
      const x = cx + (j / (k + 0.6)) * a * 0.92, s = Math.min(3.2, a / k / 3);
      cut += `M${n(x - s)} ${n(y - th * 0.24)}Q${n(x - s)} ${n(y - th * 0.56)} ${n(x)} ${n(y - th * 0.8)}Q${n(x + s)} ${n(y - th * 0.56)} ${n(x + s)} ${n(y - th * 0.24)}`;
    }
  }
  const y = base - h + top, f = w * 0.07;
  right.push([f * 1.5, y], [f * 1.9, y - top * 0.22], [f * 0.8, y - top * 0.4], [f * 0.9, y - top * 0.55], [1, y - top]);
  const ink = poly([...right.map(([dx, py]) => [cx + dx, py]), ...right.reverse().map(([dx, py]) => [cx - dx, py])]);
  return { ink, cut };
}

/** Gallery: curved roof with a row of finials, over open columns. */
function gallery(x0, x1, base, h, step = 13) {
  const roof = base - h * 0.52, ridge = base - h;
  let ink = `M${x0 - 6} ${n(roof)}Q${x0 + 8} ${n(ridge + 4)} ${x0 + 20} ${n(ridge)}H${x1 - 20}Q${x1 - 8} ${n(ridge + 4)} ${x1 + 6} ${n(roof)}Z`;
  for (let x = x0 + 22; x < x1 - 20; x += 9) ink += `M${n(x - 2)} ${n(ridge + 1)}L${n(x)} ${n(ridge - 6)}L${n(x + 2)} ${n(ridge + 1)}Z`;
  const count = Math.round((x1 - x0) / step), s = (x1 - x0) / count;
  for (let i = 0; i <= count; i++) ink += `M${n(x0 + i * s - 2.4)} ${n(roof)}h4.800V${n(base)}h-4.800Z`;
  ink += `M${x0 - 6} ${n(base - h * 0.12)}H${x1 + 6}V${base}H${x0 - 6}Z`;
  return { ink, cut: `M${x0 + 4} ${n(roof - h * 0.16)}H${x1 - 4}M${x0 + 11} ${n(roof - h * 0.32)}H${x1 - 11}` };
}

/** Porch under a lobed Angkor pediment that rises to a leaf-shaped point. */
function porch(cx, base, h, w) {
  const e = base - h * 0.5, a = w / 2;
  const arch = (k, foot) => {
    const x = a * k, y = (v) => n(e - (h * 0.5) * v * k);
    return `M${n(cx - x)} ${n(e + foot)}C${n(cx - x * 1.08)} ${y(0.34)} ${n(cx - x * 0.86)} ${y(0.5)} ${n(cx - x * 0.6)} ${y(0.5)}C${n(cx - x * 0.5)} ${y(0.72)} ${n(cx - x * 0.24)} ${y(0.76)} ${n(cx)} ${y(1.06)}C${n(cx + x * 0.24)} ${y(0.76)} ${n(cx + x * 0.5)} ${y(0.72)} ${n(cx + x * 0.6)} ${y(0.5)}C${n(cx + x * 0.86)} ${y(0.5)} ${n(cx + x * 1.08)} ${y(0.34)} ${n(cx + x)} ${n(e + foot)}Z`;
  };
  const ink = `M${n(cx - a * 0.88)} ${base}V${n(e)}H${n(cx + a * 0.88)}V${base}Z${arch(1.1, 3)}`;
  const door = `M${n(cx - a * 0.3)} ${base}V${n(e + h * 0.14)}H${n(cx + a * 0.3)}V${base}Z`;
  return { ink, cut: arch(0.78, -1), door };
}

/** Sugar palm: thin trunk, round head of fan leaves. */
function palm(x, base, h, seed) {
  const r = rng(seed), lean = (r() - 0.5) * 16, cx = x + lean, cy = base - h, R = 15 + h * 0.075;
  let d = `M${n(x - 3.4)} ${base}Q${n(x - 2 + lean * 0.2)} ${n(base - h * 0.5)} ${n(cx - 1.8)} ${n(cy)}H${n(cx + 1.8)}Q${n(x + 2.4 + lean * 0.2)} ${n(base - h * 0.5)} ${n(x + 3.4)} ${base}Z`;
  const leaves = 15;
  for (let i = 0; i < leaves; i++) {
    const a = -Math.PI / 2 + ((i - (leaves - 1) / 2) / leaves) * Math.PI * 1.75 + (r() - 0.5) * 0.12;
    const len = R * (0.86 + r() * 0.24), hub = len * 0.5;
    const hx = cx + Math.cos(a) * hub, hy = cy + Math.sin(a) * hub;
    const pts = [[cx, cy]];
    for (let j = -3; j <= 3; j++) {
      const b = a + j * 0.3, l = len * 0.62 * (1 - Math.abs(j) * 0.07);
      pts.push([hx + Math.cos(b) * l, hy + Math.sin(b) * l]);
      if (j < 3) pts.push([hx + Math.cos(b + 0.15) * l * 0.6, hy + Math.sin(b + 0.15) * l * 0.6]);
    }
    d += poly(pts);
  }
  return d;
}

/** Angkor Wat from the west, centred on cx. 620 wide, 250 tall at scale 1. */
export function angkor(cx, base) {
  const parts = [
    tower(cx - 92, base - 58, 126, 50, 8), tower(cx + 92, base - 58, 126, 50, 8),
    tower(cx, base - 62, 190, 74, 10),
    tower(cx - 168, base - 44, 142, 60, 8), tower(cx + 168, base - 44, 142, 60, 8),
    gallery(cx - 196, cx + 196, base - 40, 42), gallery(cx - 306, cx + 306, base - 8, 38),
    porch(cx, base - 40, 74, 54), porch(cx, base - 8, 62, 66),
    porch(cx - 168, base - 40, 56, 34), porch(cx + 168, base - 40, 56, 34),
    porch(cx - 300, base - 8, 50, 30), porch(cx + 300, base - 8, 50, 30),
  ];
  const ground = `M${cx - 330} ${base - 9}H${cx + 330}V${base}H${cx - 330}Z`;
  return { ink: [...parts.map((p) => p.ink), ground], cut: parts.map((p) => p.cut), door: parts.map((p) => p.door ?? '') };
}

export const palms = (list) => list.map(([x, base, h]) => palm(x, base, h, `palm${x}`)).join('');

/** Sun as halftone dots that shrink towards the rim. */
export function sun(cx, cy, R, step = 9) {
  let d = '';
  for (let row = -Math.ceil(R / step); row <= R / step; row++)
    for (let col = -Math.ceil(R / step); col <= R / step; col++) {
      const x = (col + (row % 2 ? 0.5 : 0)) * step, y = row * step * 0.87, k = Math.hypot(x, y) / R;
      if (k > 1) continue;
      const r = step * 0.62 * Math.pow(1 - k, 0.42);
      if (r > 0.6) d += `M${n(cx + x - r)} ${n(cy + y)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0Z`;
    }
  return d;
}

/** The whole temple as SVG markup. */
export const temple = (cx, base, ink, line) => {
  const a = angkor(cx, base);
  return a.ink.map((d, i) => `<path d="${d}" fill="${ink}" stroke="${line}" stroke-width="1.500"/><path d="${a.cut[i] ?? ''}" fill="none" stroke="${line}"/><path d="${a.door[i] ?? ''}" fill="${line}"/>`).join('');
};

/** Same name in, same numbers out, so a drawing never changes between builds. */
export function rng(seed) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

/** Focus lines: spikes pointing from the edges at the middle of a W x H box. */
export function rays(seed, W, H, count = 110) {
  const r = rng(`${seed}!`);
  const R = Math.hypot(W, H) / 2 + 20;
  let d = '';
  for (let i = 0; i < count; i++) {
    const a = ((i + r() * 0.8) / count) * Math.PI * 2;
    const w = 0.004 + r() * 0.016;
    const reach = 0.72 + r() * 0.3;
    const at = (ang, k) => `${(W / 2 + Math.cos(ang) * R * k[0]).toFixed(1)} ${(H / 2 + Math.sin(ang) * R * k[1]).toFixed(1)}`;
    d += `M${at(a, [(W / 2 / R) * reach, (H / 2 / R) * reach])}L${at(a - w, [1, 1])}L${at(a + w, [1, 1])}Z`;
  }
  return d;
}

const GUTTER = 16, LINE = 4.5;

/** Moves every edge of a clockwise polygon inwards by d. */
function inset(poly, d) {
  const edges = poly.map(([x1, y1], i) => {
    const [x2, y2] = poly[(i + 1) % poly.length];
    const len = Math.hypot(x2 - x1, y2 - y1);
    const nx = -(y2 - y1) / len, ny = (x2 - x1) / len;
    return { x: x1 + nx * d, y: y1 + ny * d, dx: x2 - x1, dy: y2 - y1 };
  });
  return edges.map((b, i) => {
    const a = edges[(i + edges.length - 1) % edges.length];
    const t = ((b.x - a.x) * b.dy - (b.y - a.y) * b.dx) / (a.dx * b.dy - a.dy * b.dx);
    return [a.x + a.dx * t, a.y + a.dy * t];
  });
}

/**
 * A page is a list of rows. Each row ends on a line from height `l` (left edge) to `r` (right edge)
 * and may be cut into panels by lines running from x `top` to x `bottom`.
 */
function layout(W, rows) {
  const H = rows.at(-1).l;
  const g = GUTTER / 2;
  const panels = [];
  let top = { l: -g, r: -g };
  rows.forEach((row, n) => {
    const last = n === rows.length - 1;
    const bottom = { l: row.l + (last ? g : 0), r: row.r + (last ? g : 0) };
    const y = (line, x) => line.l + ((line.r - line.l) * x) / W;
    const cuts = [[-g, -g], ...(row.cuts ?? []), [W + g, W + g]];
    for (let i = 0; i < cuts.length - 1; i++) {
      const [[lt, lb], [rt, rb]] = [cuts[i], cuts[i + 1]];
      const outer = inset([[lt, y(top, lt)], [rt, y(top, rt)], [rb, y(bottom, rb)], [lb, y(bottom, lb)]], g);
      const inner = inset(outer, LINE);
      const xs = outer.map((p) => p[0]), ys = outer.map((p) => p[1]);
      const x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
      const pc = (n) => `${+n.toFixed(3)}%`;
      const clip = (p) => `polygon(${p.map(([a, b]) => `${pc(((a - x0) / w) * 100)} ${pc(((b - y0) / h) * 100)}`).join(',')})`;
      panels.push({
        box: `left:${pc((x0 / W) * 100)};top:${pc((y0 / H) * 100)};width:${pc((w / W) * 100)};height:${pc((h / H) * 100)}`,
        outer: clip(outer),
        inner: clip(inner),
        // room lost to the slants, so lettering stays inside the panel
        safe: [Math.max(inner[0][1], inner[1][1]) - y0, x0 + w - Math.min(inner[1][0], inner[2][0]), y0 + h - Math.min(inner[2][1], inner[3][1]), Math.max(inner[0][0], inner[3][0]) - x0].map((n) => pc((n / w) * 100)),
        // what is left for the title, in % of the panel's width
        room: [100 - ((Math.max(inner[0][0], inner[3][0]) - x0 + x0 + w - Math.min(inner[1][0], inner[2][0])) / w) * 100 - 7, (h / w) * 100],
        wide: w / W > 0.8,
      });
    }
    top = row;
  });
  return { W, H, panels };
}

const PAGES = {
  1: [{ l: 520, r: 520 }],
  2: [{ l: 480, r: 480, cuts: [[690, 560]] }],
  3: [{ l: 560, r: 480 }, { l: 960, r: 960, cuts: [[540, 660]] }],
  4: [{ l: 440, r: 520, cuts: [[540, 680]] }, { l: 940, r: 940, cuts: [[760, 610]] }],
  5: [{ l: 640, r: 550 }, { l: 1010, r: 1090, cuts: [[730, 590]] }, { l: 1540, r: 1540, cuts: [[480, 620]] }],
};

export const wide = (n) => layout(1240, PAGES[n]);
/** Phones: one panel per row, with the gutters tilting back and forth. */
export const tall = (n) =>
  layout(500, Array.from({ length: n }, (_, i) => {
    const y = (i + 1) * 400, tilt = i === n - 1 ? 0 : i % 2 ? -24 : 24;
    return { l: y + tilt, r: y - tilt };
  }));

/** 5 panels, then 4, then 5 again; whatever is left over fills the last page. */
export function paginate(items) {
  const pages = [];
  for (let i = 0, size = 5; i < items.length; i += size, size = size === 5 ? 4 : 5) pages.push(items.slice(i, i + size));
  return pages;
}

/** Largest lettering (in % of the panel's width) that fits the title in a width and height given in the same unit. */
export function lettering(title, width, height, max = 17) {
  const EM = 0.47; // average width of a Koulen letter
  const leading = /[\u1780-\u17FF]/.test(title) ? 1.32 : 1.05;
  const word = Math.max(...title.split(/\s+/).map((w) => w.length));
  const best = [1, 2, 3].map((lines) =>
    Math.min(((width * lines) / (EM * title.length)) * (lines > 1 ? 0.84 : 1), width / (EM * word), height / (lines * leading)));
  return Math.min(max, Math.max(...best));
}

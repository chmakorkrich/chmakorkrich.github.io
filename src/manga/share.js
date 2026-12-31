// The picture shown when a post is shared: its cover in manga dots, its title, and the cat.
import sharp from 'sharp';
import { resolve } from 'node:path';
import { rays } from './shapes.js';
import { halftone } from './halftone.js';
import { draw } from '../meow/cat.js';
import { mud } from '../meow/mud.js';
import { NAME, BOX } from '../meow/name.js';

const W = 1200, H = 630, INK = '#111214', STRAW = '#ecc565';
const font = resolve('src/assets/fonts/Koulen.ttf');
const svg = (body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${body}</svg>`);
const escape = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
// The font has no long dashes or curly quotes
const plain = (s) => s.replace(/[—–]/g, '-').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').toUpperCase();

/** One line of text in Koulen, cut to the ink. */
async function words(text, size, colour) {
  const { data, info } = await sharp({ text: { text: `<span foreground="${colour}">${escape(plain(text))}</span>`, font: `Koulen ${size}`, fontfile: font, rgba: true, dpi: 72 } })
    .png().toBuffer({ resolveWithObject: true });
  return { input: data, w: info.width, h: info.height };
}

/** Splits words over n lines so that the longest line is as short as possible. */
function split(list, n) {
  if (n === 1) return [list.join(' ')];
  let best;
  for (let i = 1; i <= list.length - n + 1; i++) {
    const lines = [list.slice(0, i).join(' '), ...split(list.slice(i), n - 1)];
    const longest = Math.max(...lines.map((l) => l.length));
    if (!best || longest < best.longest) best = { lines, longest };
  }
  return best.lines;
}

/** The title as large as it goes in a box, on one, two or three lines. */
async function headline(title, width, height, max) {
  const list = title.split(/\s+/), gap = 0.2;
  let best;
  for (let n = 1; n <= Math.min(3, list.length); n++) {
    const lines = split(list, n);
    const probe = await Promise.all(lines.map((l) => words(l, 100, INK)));
    const tall = probe.reduce((a, l) => a + l.h, 0) + 100 * gap * (n - 1);
    const size = Math.min(max, (width / Math.max(...probe.map((l) => l.w))) * 100, (height / tall) * 100);
    if (!best || size > best.size) best = { lines, size };
  }
  const size = Math.floor(best.size);
  const drawn = await Promise.all(best.lines.map((l) => words(l, size, INK)));
  let y = 0;
  const placed = drawn.map((l) => { const at = { ...l, y: Math.round(y) }; y += l.h + size * gap; return at; });
  return { lines: placed, w: Math.max(...drawn.map((l) => l.w)), h: Math.round(y - size * gap) };
}

export async function share(post, cover) {
  const { title, coverPosition } = post.data;
  const straw = post.number % 2 === 0;
  const [paper, dots] = straw ? [STRAW, INK] : [INK, '#ffffff'];
  const text = await headline(title, 740, 250, 180); // left of the cat
  const top = H - 46 - text.h, SLOPE = 54;
  const edge = Math.round(Math.min(top - 26 - (SLOPE * (44 + text.w)) / W, 400)); // where the white panel starts, at its left
  const label = await words(`Log ${post.number}`, 40, INK);

  const art = await sharp(await halftone(post.id, cover, coverPosition)).resize(W, edge + 90, { fit: 'cover' }).ensureAlpha().extractChannel(3).toBuffer();
  const tinted = await sharp({ create: { width: W, height: edge + 90, channels: 3, background: dots } }).joinChannel(art).png().toBuffer();
  const [x0, y0, x1, y1] = BOX, nw = 178, ns = nw / (x1 - x0);

  return sharp({ create: { width: W, height: H, channels: 3, background: paper } })
    .composite([
      { input: tinted, left: 0, top: 0 },
      { input: svg(`
        <path d="${rays(post.id, W, edge + 90)}" fill="${paper}"/>
        <path d="M0 ${edge}L${W} ${edge + SLOPE}V${H}H0Z" fill="#fff"/><path d="M0 ${edge}L${W} ${edge + SLOPE}" stroke="${INK}" stroke-width="9"/>
        <path d="M30 30h${label.w + 36}v${label.h + 30}h-${label.w + 36}z" fill="#fff" stroke="${INK}" stroke-width="6"/>
        <g transform="translate(${W - 408} ${H - 446}) rotate(4 200 220) scale(.7)">${draw()}${mud()}</g>
        <g transform="translate(${W - nw - 34} 34) scale(${ns}) translate(${-x0} ${-y0})" stroke-linejoin="round"><path d="${NAME}" fill="#fff" stroke="#fff" stroke-width="40"/><path d="${NAME}" fill="${INK}"/></g>
        <rect x="5" y="5" width="${W - 10}" height="${H - 10}" fill="none" stroke="${INK}" stroke-width="10"/>`), left: 0, top: 0 },
      { input: label.input, left: 48, top: 45 },
      ...text.lines.map((l) => ({ input: l.input, left: 44, top: top + l.y })),
    ])
    .jpeg({ quality: 86, chromaSubsampling: '4:4:4' }).toBuffer();
}

// Pictures of ឆ្មាកក្រិច from the drawing in src/meow/cat.js: the tab icon, and profile pictures in pictures/ (not part of the site).
// node scripts/cat-pictures.mjs
import sharp from 'sharp';
import { mkdirSync, readFileSync } from 'node:fs';
import { draw, HEAD, BODY, TAIL } from '../src/meow/cat.js';

mkdirSync('pictures', { recursive: true });
let seed = 77;
const rnd = (a, b) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); };
const blob = (x, y, r) => {
  const n = 12, p = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, q = r * rnd(0.76, 1.18); return [x + Math.cos(a) * q, y + Math.sin(a) * q]; });
  const mid = (a, b) => `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`;
  return `M${mid(p[n - 1], p[0])}` + p.map((c, i) => `Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${mid(c, p[(i + 1) % n])}`).join('') + 'Z';
};
const many = (list) => list.map((a) => blob(...a)).join('');
const mud = (tail) => {
  const soft = many([[182, 296, 44], [270, 92, 34], [420, 318, 40], [150, 130, 24], [330, 300, 26], [200, 470, 50], [400, 470, 46], [300, 560, 60], [520, 560, 40]]);
  const dark = many([[158, 300, 30], [262, 84, 18], [446, 306, 24], [172, 556, 62], [424, 580, 66], [304, 606, 50], [566, 462, 30]]);
  const dots = many(Array.from({ length: 34 }, () => [rnd(130, 480), rnd(60, 600), rnd(2, 7)]));
  const shapes = tail ? [TAIL, BODY, HEAD] : [BODY, HEAD];
  return `<defs><mask id="all" maskUnits="userSpaceOnUse" x="0" y="0" width="660" height="660"><g fill="#fff">${shapes.map((d) => `<path d="${d}"/>`).join('')}</g></mask></defs>
  <g mask="url(#all)" style="mix-blend-mode:multiply"><rect x="30" width="600" height="650" fill="#d6cab9"/><path d="${soft}" fill="#a88f72"/><path d="${dark}" fill="#6f5236"/><path d="${dots}" fill="#5f452b"/></g>`;
};
const svg = (box, size, body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="${size}" height="${size}">${body}</svg>`);
const png = (buf) => sharp(buf).png({ compressionLevel: 9 });

// Square, and safe to crop to a circle
const FACE = '2 -52 596 596', face = (dirty) => draw({ tail: false }) + (dirty ? mud(false) : '');
const shadow = '<defs><filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="9" stdDeviation="9" flood-opacity=".5"/></filter></defs>';
const mat = `<image href="data:image/png;base64,${(await sharp(readFileSync(new URL('../src/assets/meow/mat.webp', import.meta.url))).png().toBuffer()).toString('base64')}" x="2" y="-52" width="596" height="596"/>`;
await sharp(svg(FACE, 1024, `${shadow}${mat}<g filter="url(#sh)">${face(true)}</g>`)).flatten().jpeg({ quality: 92, chromaSubsampling: '4:4:4' }).toFile('pictures/chmakorkrich-pfp-mat.jpg');
await png(svg(FACE, 1024, `<rect x="2" y="-52" width="596" height="596" fill="#a4dded"/>${face(true)}`)).toFile('pictures/chmakorkrich-pfp-blue.png');
await png(svg('0 0 660 660', 1024, `<g transform="translate(0 6)">${draw()}${mud(true)}</g>`)).toFile('pictures/chmakorkrich-sticker.png');

// The tab icon: only his head and the krama, no whiskers, so it still reads at 16 pixels
const icon = draw({ tail: false, whiskers: false, edge: 34 });
await png(svg('72 14 456 456', 96, icon)).toFile('public/favicon.png');
await png(svg('40 -20 520 520', 180, `<rect x="40" y="-20" width="520" height="520" fill="#a4dded"/>${icon}`)).toFile('public/apple-touch-icon.png');

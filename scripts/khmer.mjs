// Writes the repeating motifs used by the stylesheet. Run after changing them: node scripts/khmer.mjs
import { writeFileSync } from 'node:fs';
const out = (name, w, h, body) => writeFileSync(new URL(`../src/assets/khmer/${name}.svg`, import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>\n`);

// Lotus petals (ត្របកឈូក) standing on a beaded band
const petal = (cx, b, w, h) => `M${cx} ${b - h}C${cx + w * 0.16} ${b - h * 0.74} ${cx + w / 2} ${b - h * 0.62} ${cx + w / 2} ${b - h * 0.28}C${cx + w / 2} ${b - h * 0.1} ${cx + w * 0.4} ${b} ${cx + w * 0.34} ${b}H${cx - w * 0.34}C${cx - w * 0.4} ${b} ${cx - w / 2} ${b - h * 0.1} ${cx - w / 2} ${b - h * 0.28}C${cx - w / 2} ${b - h * 0.62} ${cx - w * 0.16} ${b - h * 0.74} ${cx} ${b - h}Z`;
const dart = (cx) => `M${cx} 3C${cx + 2} 9 ${cx + 5} 11 ${cx + 5} 16L${cx} 25L${cx - 5} 16C${cx - 5} 11 ${cx - 2} 9 ${cx} 3Z`;
const beads = [5, 15, 25, 35].map((x) => `<circle cx="${x}" cy="35" r="2.600"/>`).join('');
out('lotus', 40, 42, `<path fill-rule="evenodd" d="${petal(20, 29, 35, 28)}${petal(20, 26.500, 25, 20)}${petal(20, 26.500, 15, 13)}"/><path d="${dart(0)}${dart(40)}"/><path d="M0 29.500h40v2H0zM0 38.500h40v3H0z"/>${beads}`);

// Four-petalled temple flower (ផ្កាចន្ទន៍) in a diamond lattice
const S = 72, c = S / 2;
const leaf = `M0 -5C-9 -9 -12 -17 -8 -23C-6 -21 -3 -22 0 -27C3 -22 6 -21 8 -23C12 -17 9 -9 0 -5ZM0 -10C-4 -12 -5 -16 -3.500 -18.500L0 -20.500L3.500 -18.500C5 -16 4 -12 0 -10Z`;
const sepal = 'M0 -8C-3 -12 -3 -16 0 -21C3 -16 3 -12 0 -8Z';
const flower = [0, 90, 180, 270].map((a) => `<path fill-rule="evenodd" d="${leaf}" transform="rotate(${a})"/><path d="${sepal}" transform="rotate(${a + 45})"/>`).join('');
const small = [0, 90, 180, 270].map((a) => `<path d="${sepal}" transform="rotate(${a}) scale(.62)"/>`).join('') + '<circle r="2.400"/>';
out('chan', S, S, `<g transform="translate(${c} ${c})">${flower}<path fill-rule="evenodd" d="M0-4.500A4.500 4.500 0 1 0 0 4.500A4.500 4.500 0 1 0 0-4.500ZM0-2A2 2 0 1 1 0 2A2 2 0 1 1 0-2Z"/></g>${[[0, 0], [S, 0], [0, S], [S, S]].map(([x, y]) => `<g transform="translate(${x} ${y})">${small}</g>`).join('')}`);

// Angkor far behind the avatar: white where the temple is, black elsewhere
import sharp from 'sharp';
import { temple } from '../src/khmer/draw.js';
await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="1280"><rect width="1280" height="1280"/><g transform="translate(1000 985) scale(1.32)">${temple(0, 0, '#fff', '#000')}</g></svg>`))
  .webp({ quality: 80 }).toFile(new URL('../src/assets/khmer/temple.webp', import.meta.url).pathname);

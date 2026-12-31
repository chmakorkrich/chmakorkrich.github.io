// Writes the repeating motifs used by the stylesheet. Run after changing them: node scripts/khmer.mjs
import { writeFileSync } from 'node:fs';
const out = (name, w, h, body) => writeFileSync(new URL(`../src/assets/khmer/${name}.svg`, import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>\n`);

// Krama (ក្រមា): solid where two dark threads cross, hatched where one does. Fringe and stripes at the ends.
const C = 8, ROWS = 5, K = C * ROWS;
const hatch = '<pattern id="h" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M-1 1L1 -1M0 4L4 0M3 5L5 3" stroke="#000" stroke-width="1.300"/></pattern>';
let weave = '';
for (let y = 0; y < ROWS; y++) for (let x = 0; x < 2; x++)
  if (!(x && y % 2)) weave += `<rect x="${x * C}" y="${y * C}" width="${C}" height="${C}" fill="${x || y % 2 ? 'url(#h)' : '#000'}"/>`;
out('krama', C * 2, K, hatch + weave);
const E = 56;
let fringe = '';
for (let i = 0; i < 10; i++) {
  const y = 2 + i * 4, s = i % 2 ? 1 : -1;
  fringe += `<path d="M26 ${y}C18 ${y + s} 12 ${y - s * 1.500} ${1 + (i * 7) % 5} ${y + s * 1.500}" fill="none" stroke="#000" stroke-width="2"/>`;
}
const stripes = [[26, 5], [34, 2], [39, 9], [51, 2]].map(([x, w]) => `<path d="M${x} 0h${w}v${K}h-${w}z"/>`).join('');
out('krama-left', E, K, fringe + stripes);
out('krama-right', E, K, `<g transform="matrix(-1 0 0 1 ${E} 0)">${fringe}${stripes}</g>`);

// Four-petalled temple flower (ផ្កាចន្ទន៍) in a diamond lattice
const S = 72, c = S / 2;
const leaf = `M0 -5C-9 -9 -12 -17 -8 -23C-6 -21 -3 -22 0 -27C3 -22 6 -21 8 -23C12 -17 9 -9 0 -5ZM0 -10C-4 -12 -5 -16 -3.500 -18.500L0 -20.500L3.500 -18.500C5 -16 4 -12 0 -10Z`;
const sepal = 'M0 -8C-3 -12 -3 -16 0 -21C3 -16 3 -12 0 -8Z';
const flower = [0, 90, 180, 270].map((a) => `<path fill-rule="evenodd" d="${leaf}" transform="rotate(${a})"/><path d="${sepal}" transform="rotate(${a + 45})"/>`).join('');
const small = [0, 90, 180, 270].map((a) => `<path d="${sepal}" transform="rotate(${a}) scale(.62)"/>`).join('') + '<circle r="2.400"/>';
out('chan', S, S, `<g transform="translate(${c} ${c})">${flower}<path fill-rule="evenodd" d="M0-4.500A4.500 4.500 0 1 0 0 4.500A4.500 4.500 0 1 0 0-4.500ZM0-2A2 2 0 1 1 0 2A2 2 0 1 1 0-2Z"/></g>${[[0, 0], [S, 0], [0, S], [S, S]].map(([x, y]) => `<g transform="translate(${x} ${y})">${small}</g>`).join('')}`);

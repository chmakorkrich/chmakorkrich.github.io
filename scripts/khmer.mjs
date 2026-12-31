// Writes the repeating motifs used by the stylesheet. Run after changing them: node scripts/khmer.mjs
import { writeFileSync } from 'node:fs';
const out = (name, w, h, body) => writeFileSync(new URL(`../src/assets/khmer/${name}.svg`, import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>\n`);

// Four-petalled temple flower (ផ្កាចន្ទន៍) in a diamond lattice
const S = 72, c = S / 2;
const leaf = `M0 -5C-9 -9 -12 -17 -8 -23C-6 -21 -3 -22 0 -27C3 -22 6 -21 8 -23C12 -17 9 -9 0 -5ZM0 -10C-4 -12 -5 -16 -3.500 -18.500L0 -20.500L3.500 -18.500C5 -16 4 -12 0 -10Z`;
const sepal = 'M0 -8C-3 -12 -3 -16 0 -21C3 -16 3 -12 0 -8Z';
const flower = [0, 90, 180, 270].map((a) => `<path fill-rule="evenodd" d="${leaf}" transform="rotate(${a})"/><path d="${sepal}" transform="rotate(${a + 45})"/>`).join('');
const small = [0, 90, 180, 270].map((a) => `<path d="${sepal}" transform="rotate(${a}) scale(.62)"/>`).join('') + '<circle r="2.400"/>';
out('chan', S, S, `<g transform="translate(${c} ${c})">${flower}<path fill-rule="evenodd" d="M0-4.500A4.500 4.500 0 1 0 0 4.500A4.500 4.500 0 1 0 0-4.500ZM0-2A2 2 0 1 1 0 2A2 2 0 1 1 0-2Z"/></g>${[[0, 0], [S, 0], [0, S], [S, S]].map(([x, y]) => `<g transform="translate(${x} ${y})">${small}</g>`).join('')}`);
// One flower on its own, for the divider in posts
const heart = '<path fill-rule="evenodd" d="M0-4.500A4.500 4.500 0 1 0 0 4.500A4.500 4.500 0 1 0 0-4.500ZM0-2A2 2 0 1 1 0 2A2 2 0 1 1 0-2Z"/>';
out('flower', 56, 40, `<g transform="translate(28 20) scale(.7)">${flower}${heart}</g>`);

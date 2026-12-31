// Mud for a still picture of the cat. On his own page src/scripts/meow.js throws it, so it can be washed off.
import { HEAD, BODY, TAIL } from './cat.js';

let seed;
const rnd = (a, b) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); };
const blob = (x, y, r) => {
  const n = 12, p = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, q = r * rnd(0.76, 1.18); return [x + Math.cos(a) * q, y + Math.sin(a) * q]; });
  const mid = (a, b) => `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`;
  return `M${mid(p[n - 1], p[0])}` + p.map((c, i) => `Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${mid(c, p[(i + 1) % n])}`).join('') + 'Z';
};
const many = (list) => list.map((a) => blob(...a)).join('');
export const mud = (tail = true) => {
  seed = 77;
  const soft = many([[182, 296, 44], [270, 92, 34], [420, 318, 40], [150, 130, 24], [330, 300, 26], [200, 470, 50], [400, 470, 46], [300, 560, 60], [520, 560, 40]]);
  const dark = many([[158, 300, 30], [262, 84, 18], [446, 306, 24], [172, 556, 62], [424, 580, 66], [304, 606, 50], [566, 462, 30]]);
  const dots = many(Array.from({ length: 34 }, () => [rnd(130, 480), rnd(60, 600), rnd(2, 7)]));
  const shapes = tail ? [TAIL, BODY, HEAD] : [BODY, HEAD];
  return `<defs><mask id="all" maskUnits="userSpaceOnUse" x="0" y="0" width="660" height="660"><g fill="#fff">${shapes.map((d) => `<path d="${d}"/>`).join('')}</g></mask></defs>
  <g mask="url(#all)" style="mix-blend-mode:multiply"><rect x="30" width="600" height="650" fill="#d6cab9"/><path d="${soft}" fill="#a88f72"/><path d="${dark}" fill="#6f5236"/><path d="${dots}" fill="#5f452b"/></g>`;
};

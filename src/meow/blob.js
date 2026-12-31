// Mud splashes for the name: the same seed always gives the same splashes
export const splasher = (seed = 11) => {
  const rnd = (a, b) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); };
  const blob = (x, y, r) => {
    const n = 11, p = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, q = r * rnd(0.74, 1.2); return [x + Math.cos(a) * q, y + Math.sin(a) * q]; });
    const mid = (a, b) => `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`;
    return `M${mid(p[n - 1], p[0])}` + p.map((c, i) => `Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${mid(c, p[(i + 1) % n])}`).join('') + 'Z';
  };
  return { rnd, blob };
};

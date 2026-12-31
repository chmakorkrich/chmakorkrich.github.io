import { weave } from '../meow/mat.js';
// The cat on the "not found" page watches the pointer
const box = document.querySelector('.lost'), light = weave(document.querySelector('#mat'));
const pupils = [...box.querySelectorAll('.pupil')];
addEventListener('pointermove', (e) => {
  const r = box.getBoundingClientRect();
  light(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
  for (const p of pupils) {
    const q = p.parentNode.getBoundingClientRect(), x = e.clientX - q.left - q.width / 2, y = e.clientY - q.top - q.height / 2, d = Math.hypot(x, y) || 1, m = Math.min(1, d / 220);
    p.style.transform = `translate(${(x / d) * 15 * m}px,${(y / d) * 9 * m}px)`;
  }
});

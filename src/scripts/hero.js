import { weave } from '../meow/mat.js';
// The mat under the name: its light, and the shine on the sticker, follow the pointer
const hero = document.querySelector('.hero'), light = weave(document.querySelector('#mat'));
const foil = hero.querySelector('.foil');
hero.addEventListener('pointermove', (e) => {
  const r = hero.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width) * 2 - 1, y = ((e.clientY - r.top) / r.height) * 2 - 1;
  light(x, y);
  foil.setAttribute('gradientTransform', `translate(${(x * 160).toFixed(1)} 0)`);
});

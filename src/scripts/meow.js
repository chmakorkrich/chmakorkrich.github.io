import { weave } from '../meow/mat.js';
import { SHAPES } from '../meow/cat.js';

const $ = (s) => document.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const stage = $('.stage'), sticker = $('.sticker'), mud = $('#mud'), say = $('#say'), prints = $('#prints');
const ctx = mud.getContext('2d', { willReadFrequently: true });
const X0 = 30, W = 600, H = 650, K = mud.width / W;
const shapes = SHAPES.map((d) => new Path2D(d));
// The three outlines overlap, so they are filled one by one into a stencil
const stencil = document.createElement('canvas'); stencil.width = mud.width; stencil.height = mud.height;
{ const c = stencil.getContext('2d'); c.setTransform(K, 0, 0, K, -X0 * K, 0); shapes.forEach((s) => c.fill(s)); }
const light = weave($('#mat'));
const lines = {
  dirty: ['Rub the cat to wash him.'],
  half: ['He does not like this.', 'Keep going. He is still judging you.'],
  clean: ['Clean. Enjoy it while it lasts.'],
  again: ['Nope. ឆ្មាកក្រិច stays ក្រិច.', 'He prefers it this way.', 'You cannot patch this.'],
};
const pick = (k) => { say.textContent = lines[k][Math.floor(Math.random() * lines[k].length)]; };
const rnd = (a, b) => a + Math.random() * (b - a);

/* mud */
function blob(x, y, r, tone) {
  ctx.fillStyle = tone;
  ctx.beginPath();
  const n = 14, wob = Array.from({ length: n }, () => rnd(0.72, 1.18));
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2, b = ((i + 0.5) / n) * Math.PI * 2, q = r * wob[i % n];
    ctx[i ? 'quadraticCurveTo' : 'moveTo'](...(i ? [x + Math.cos(a - Math.PI / n) * q * 1.12, y + Math.sin(a - Math.PI / n) * q * 1.12] : []), x + Math.cos(a) * q, y + Math.sin(a) * q);
  }
  ctx.fill();
}
function dirty() {
  ctx.setTransform(K, 0, 0, K, -X0 * K, 0);
  ctx.globalCompositeOperation = 'source-over';
  ctx.clearRect(X0, 0, W, H);
  ctx.save();
  ctx.globalAlpha = 0.34; ctx.fillStyle = '#8a6a43'; ctx.fillRect(X0, 0, W, H);
  ctx.globalAlpha = 0.5;
  for (let i = 0; i < 16; i++) blob(rnd(110, 560), rnd(60, 610), rnd(24, 62), '#7b5a36');
  ctx.globalAlpha = 0.86;
  for (const [x, y, r] of [[176, 548, 66], [420, 575, 70], [300, 600, 56], [170, 300, 36], [262, 98, 24], [420, 330, 34], [560, 470, 30]]) blob(x + rnd(-14, 14), y + rnd(-10, 10), r, '#5a3f25');
  for (let i = 0; i < 46; i++) blob(rnd(100, 580), rnd(50, 610), rnd(2, 8), '#4a321c');
  ctx.globalAlpha = 0.7; ctx.lineCap = 'round'; ctx.strokeStyle = '#4a321c';
  for (let i = 0; i < 7; i++) { const x = rnd(150, 450), y = rnd(400, 520); ctx.lineWidth = rnd(3, 7); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + rnd(-3, 3), y + rnd(20, 60)); ctx.stroke(); }
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'destination-in'; ctx.drawImage(stencil, X0, 0, W, H);
  ctx.restore();
}
const probe = document.createElement('canvas'); probe.width = 60; probe.height = 65;
const pc = probe.getContext('2d', { willReadFrequently: true });
function left() {
  pc.clearRect(0, 0, 60, 65); pc.drawImage(mud, 0, 0, 60, 65);
  const d = pc.getImageData(0, 0, 60, 65).data; let s = 0;
  for (let i = 3; i < d.length; i += 4) s += d[i] > 26;
  return s;
}
let full = 1, state = 'dirty', busy = false, seen = 0;
function start() { dirty(); full = left(); state = 'dirty'; sticker.dataset.state = state; }

/* washing */
let last = null;
function wash(x, y) {
  ctx.globalCompositeOperation = 'destination-out'; ctx.globalAlpha = 1; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [w, a] of [[92, 0.35], [70, 0.6], [46, 1]]) {
    ctx.strokeStyle = `rgba(0,0,0,${a})`; ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(...(last ?? [x, y])); ctx.lineTo(x, y + 0.01); ctx.stroke();
  }
  last = [x, y];
  if (++seen % 6) return;
  const r = left() / full;
  if (state === 'dirty' && r < 0.55) { state = 'half'; pick('half'); }
  if (r < 0.12) clean();
}
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
async function clean() {
  if (busy) return;
  busy = true; state = 'clean'; sticker.dataset.state = 'clean';
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, mud.width, mud.height);
  pick('clean'); $('#flag').hidden = false;
  await pause(4200);
  $('#flag').hidden = true;
  sticker.classList.add('shake'); meow(0.72);
  await pause(calm ? 100 : 520);
  start(); splat(); pick('again');
  await pause(700);
  sticker.classList.remove('shake'); busy = false;
}

/* what flies off him */
function bit(cls, x, y, dx, dy, ms, size) {
  if (calm) return;
  const b = document.createElement('i');
  b.className = cls; b.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${size}px`;
  stage.append(b);
  b.animate([{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 }, { transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(1)`, opacity: cls === 'soap' ? 0 : 1 }], { duration: ms, easing: 'cubic-bezier(.15,.7,.3,1)', fill: 'forwards' }).finished
    .then(() => (cls === 'soap' ? b.remove() : b.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 1600, delay: 1400, fill: 'forwards' }).finished.then(() => b.remove())));
}
function splat() {
  const r = sticker.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  for (let i = 0; i < 34; i++) { const a = rnd(0, Math.PI * 2), d = rnd(0.35, 1.05) * Math.max(r.width, 300); bit('clod', x, y, Math.cos(a) * d, Math.sin(a) * d, rnd(280, 620), rnd(8, 46)); }
}

/* sound, made on the spot: a falling note through a mouth that opens and closes */
let audio;
function meow(rate = 1) {
  try {
    audio ??= new AudioContext(); audio.resume();
    const t = audio.currentTime + 0.01, len = rnd(0.5, 0.75) / rate, o = audio.createOscillator(), v = audio.createOscillator(), vg = audio.createGain(), g = audio.createGain();
    const f = 560 * rate * rnd(0.92, 1.1);
    o.type = 'sawtooth'; o.frequency.setValueAtTime(f * 0.8, t); o.frequency.linearRampToValueAtTime(f * 1.35, t + len * 0.28); o.frequency.exponentialRampToValueAtTime(f * 0.7, t + len);
    v.frequency.value = 24; vg.gain.value = f * 0.025; v.connect(vg).connect(o.frequency);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.16, t + 0.06); g.gain.setValueAtTime(0.16, t + len * 0.55); g.gain.exponentialRampToValueAtTime(0.0008, t + len);
    for (const [a, b, c, q, lv] of [[420, 1050, 480, 5, 1], [1900, 1500, 900, 7, 0.7], [2900, 2700, 2300, 9, 0.3]]) {
      const p = audio.createBiquadFilter(), l = audio.createGain();
      p.type = 'bandpass'; p.Q.value = q; l.gain.value = lv * 2;
      p.frequency.setValueAtTime(a, t); p.frequency.linearRampToValueAtTime(b, t + len * 0.35); p.frequency.linearRampToValueAtTime(c, t + len);
      o.connect(p).connect(l).connect(g);
    }
    g.connect(audio.destination); o.start(t); v.start(t); o.stop(t + len + 0.05); v.stop(t + len + 0.05);
  } catch {}
}

/* hands */
const toCat = (e) => { const r = mud.getBoundingClientRect(); return [X0 + ((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H]; };
const onCat = ([x, y]) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const hit = shapes.some((s) => ctx.isPointInPath(s, x, y)); ctx.restore(); return hit; };
let down = null, moved = 0;
stage.addEventListener('pointerdown', (e) => {
  if (e.target.closest('a, button')) return;
  const p = toCat(e); down = onCat(p) ? 'cat' : 'mat'; moved = 0; last = null;
  if (down === 'cat') { e.preventDefault(); stage.setPointerCapture(e.pointerId); }
  else paw(e.clientX, e.clientY);
});
stage.addEventListener('pointermove', (e) => {
  const x = (e.clientX / innerWidth) * 2 - 1, y = (e.clientY / innerHeight) * 2 - 1;
  light(x, y); look(e.clientX, e.clientY);
  sticker.style.setProperty('--gx', `${50 + x * 60}%`);
  if (down !== 'cat' || busy) return;
  moved += Math.abs(e.movementX) + Math.abs(e.movementY);
  if (moved > 6) { wash(...toCat(e)); if (Math.random() < 0.4) bit('soap', e.clientX, e.clientY, rnd(-50, 50), rnd(-90, -20), rnd(600, 1100), rnd(10, 26)); }
});
const up = () => { if (down === 'cat' && moved <= 6) { meow(); sticker.animate([{ scale: 1 }, { scale: '1.04 .95' }, { scale: 1 }], { duration: 260 }); } down = null; last = null; };
stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', () => { down = null; last = null; });
$('#wash').addEventListener('click', () => { if (!busy) clean(); });

let side = 1;
function paw(x, y) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 64 64'); s.innerHTML = '<use href="#paw"/>';
  side = -side; s.style.cssText = `left:${x + scrollX}px;top:${y + scrollY}px;rotate:${side * 14 + rnd(-8, 8)}deg`;
  prints.append(s); if (prints.children.length > 40) prints.firstChild.remove();
}
const pupils = [...document.querySelectorAll('.pupil')];
function look(cx, cy) {
  for (const p of pupils) {
    const r = p.parentNode.getBoundingClientRect(), dx = cx - r.left - r.width / 2, dy = cy - r.top - r.height / 2, d = Math.hypot(dx, dy) || 1, m = Math.min(1, d / 220);
    p.style.transform = `translate(${(dx / d) * 15 * m}px,${(dy / d) * 9 * m}px)`;
  }
}
start();
stage.classList.add('ready');

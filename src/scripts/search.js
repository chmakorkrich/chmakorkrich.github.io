const dialog = document.querySelector('#search');
const input = dialog.querySelector('input');
const list = dialog.querySelector('ol');
const status = dialog.querySelector('.status');
const HINT = 'Looks through posts, the glossary and resources.';
let index;

// Khmer is often typed with invisible spaces between words, so ignore them
const norm = (s) => s.replace(/[\u200b-\u200d\ufeff]/g, '').toLowerCase();
const load = () => (index ??= fetch('/search.json').then((r) => {
  if (!r.ok) throw new Error(r.status);
  return r.json();
}).then((docs) => docs.map((d) => ({ ...d, all: norm([d.title, d.about, d.extra, ...d.parts.flat()].join(' ')) }))).catch((e) => {
  index = undefined;
  throw e;
}));

function rank(doc, words, whole) {
  if (!words.every((w) => doc.all.includes(w))) return null;
  const title = norm(doc.title), about = norm(doc.about), extra = norm(doc.extra);
  let score = title === whole ? 200 : title.includes(whole) ? 80 : 0;
  for (const w of words) score += (title.includes(w) ? 40 : 0) + (extra.includes(w) ? 25 : 0) + (about.includes(w) ? 15 : 0);
  let best, bestScore = 0;
  for (const part of doc.parts) {
    const head = norm(part[0]), text = norm(part[2]);
    let s = 0;
    for (const w of words) s += (head.includes(w) ? 12 : 0) + Math.min(text.split(w).length - 1, 6);
    if (s > bestScore) [best, bestScore] = [part, s];
  }
  return { doc, best, score: score + bestScore, top: title.includes(words[0]) || !best?.[1] };
}

function marked(text, words) {
  const low = text.toLowerCase();
  const out = document.createDocumentFragment();
  for (let i = 0; i < text.length; ) {
    let at = -1, len = 0;
    for (const w of words) {
      const j = low.indexOf(w, i);
      if (j >= 0 && (at < 0 || j < at || (j === at && w.length > len))) [at, len] = [j, w.length];
    }
    if (at < 0) { out.append(text.slice(i)); break; }
    out.append(text.slice(i, at));
    const m = document.createElement('mark');
    m.textContent = text.slice(at, at + len);
    out.append(m);
    i = at + len;
  }
  return out;
}

function snippet(text, words) {
  const hits = words.map((w) => text.toLowerCase().indexOf(w)).filter((i) => i >= 0);
  if (!hits.length) return text.slice(0, 150);
  const from = Math.max(0, Math.min(...hits) - 50);
  // start on a space where there is one, so a word or a Khmer cluster is not cut in half
  const space = from ? text.indexOf(' ', from) : 0;
  const start = from && space >= 0 && space < Math.min(...hits) ? space + 1 : from;
  return (start ? '… ' : '') + text.slice(start, start + 170) + (text.length > start + 170 ? ' …' : '');
}

const el = (tag, className, ...kids) => {
  const e = document.createElement(tag);
  if (className) e.className = className;
  e.append(...kids);
  return e;
};

async function run() {
  const whole = norm(input.value).trim().replace(/\s+/g, ' ');
  if (!whole) { list.replaceChildren(); status.textContent = HINT; return; }
  let docs;
  try { docs = await load(); } catch { status.textContent = 'Search could not load. Check your connection and try again.'; return; }
  if (whole !== norm(input.value).trim().replace(/\s+/g, ' ')) return; // typed on while loading
  const words = [...new Set(whole.split(' '))];
  const found = docs.map((d) => rank(d, words, whole)).filter(Boolean).sort((a, b) => b.score - a.score);
  status.textContent = found.length ? `${found.length} result${found.length > 1 ? 's' : ''}` : 'Nothing found. Try a shorter word, or the other language.';
  list.replaceChildren(...found.slice(0, 20).map(({ doc, best, top }) => {
    const a = el('a', '', el('span', 'kind', doc.kind), el('strong', '', marked(doc.title, words)));
    a.href = top ? doc.url : `${doc.url}#${best[1]}`;
    if (!top) a.append(el('em', '', marked(best[0], words)));
    const inAbout = words.some((w) => norm(doc.about).includes(w));
    a.append(el('p', '', marked(snippet(best && !(inAbout && top) ? best[2] : doc.about, words), words)));
    a.addEventListener('click', () => dialog.close());
    return el('li', '', a);
  }));
}

const open = () => {
  if (dialog.open) return;
  dialog.showModal();
  input.select();
  load().catch(() => {});
  run();
};
for (const b of document.querySelectorAll('[data-search]')) {
  b.hidden = false;
  b.addEventListener('click', open);
}
input.addEventListener('input', run);
dialog.addEventListener('click', (e) => e.target === dialog && dialog.close());
addEventListener('keydown', (e) => {
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
  if ((e.key === '/' && !typing) || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) { e.preventDefault(); open(); }
});
dialog.addEventListener('keydown', (e) => {
  const links = [...list.querySelectorAll('a')];
  const at = links.indexOf(document.activeElement);
  if (e.key === 'Enter' && document.activeElement === input) { e.preventDefault(); links[0]?.click(); }
  if (e.key === 'ArrowDown' && links.length) { e.preventDefault(); links[Math.min(at + 1, links.length - 1)].focus(); }
  if (e.key === 'ArrowUp' && at >= 0) { e.preventDefault(); (at ? links[at - 1] : input).focus(); }
});

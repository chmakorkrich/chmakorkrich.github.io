// Glossary cards turn over. Without this script both sides simply show, one under the other.
const box = document.querySelector('.words');
box.classList.add('js-cards');
const turn = (card, open = !card.classList.contains('open')) => {
  card.classList.toggle('open', open);
  const b = card.querySelector('button');
  b.setAttribute('aria-expanded', String(open));
};
box.querySelectorAll('.word').forEach((c) => { c.querySelector('button').hidden = false; turn(c, false); });
box.addEventListener('click', (e) => {
  const card = e.target.closest('.word');
  if (!card || e.target.closest('a') || String(getSelection())) return; // let people copy the text
  turn(card);
});
// A link to a term (from a post, the search or the list above) shows its meaning straight away
const show = () => { const c = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (c?.classList.contains('word')) turn(c, true); };
addEventListener('hashchange', show);
document.querySelector('.jump').addEventListener('click', (e) => { if (e.target.closest('a')) setTimeout(show); });
show();

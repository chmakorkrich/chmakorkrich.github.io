// Shows a term's short meaning in a speech bubble while pointing at it. A tap or click opens the glossary.
const terms = document.querySelectorAll('.term');
if (terms.length) {
  const tip = document.createElement('div');
  tip.className = 'tip';
  tip.id = 'tip';
  tip.setAttribute('role', 'tooltip');
  tip.hidden = true;
  const name = document.createElement('strong');
  const text = document.createElement('p');
  text.lang = 'km';
  tip.append(name, text);
  document.body.append(tip);
  const hide = () => { tip.hidden = true; };
  const show = (e) => {
    if (e.pointerType === 'touch') return;
    const a = e.currentTarget;
    name.textContent = a.dataset.term;
    text.textContent = a.dataset.tip;
    a.setAttribute('aria-describedby', 'tip');
    tip.hidden = false;
    const r = a.getClientRects()[0], w = tip.offsetWidth, h = tip.offsetHeight;
    const left = Math.max(12, Math.min(r.left - 30, document.documentElement.clientWidth - w - 12));
    const above = r.top > h + 30;
    tip.classList.toggle('below', !above);
    tip.style.left = `${left + scrollX}px`;
    tip.style.top = `${(above ? r.top - h - 18 : r.bottom + 18) + scrollY}px`;
    tip.style.setProperty('--tail', `${Math.max(18, Math.min(r.left + r.width / 2 - left - 10, w - 46))}px`);
  };
  for (const a of terms) {
    a.addEventListener('pointerenter', show);
    a.addEventListener('focus', show);
    a.addEventListener('pointerleave', hide);
    a.addEventListener('blur', hide);
  }
  addEventListener('keydown', (e) => e.key === 'Escape' && hide());
}

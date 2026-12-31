// Finds glossary terms inside posts.
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Short forms like SSRF must match exactly; words match in any case. Longer names win over shorter ones. */
export function matcher(entries) {
  const names = entries.flatMap((e) => [e.data.term, ...e.data.aliases].map((name) => ({ name, id: e.id })));
  names.sort((a, b) => b.name.length - a.name.length);
  const re = new RegExp(`(?<![\\w/.-])(?:${names.map((n) => escapeRe(n.name).replace(/ /g, '[\\s-]')).join('|')})(?![\\w/-]|\\.\\w)`, 'gi');
  const key = (s) => s.toLowerCase().replace(/[\s-]/g, ' ');
  const byName = new Map(names.map((n) => [key(n.name), n]));
  return (text, visit) =>
    text.replace(re, (found) => {
      const hit = byName.get(key(found));
      const isShort = /^[A-Z0-9]+$/.test(hit.name);
      return isShort && found !== hit.name ? found : visit(hit.id, found);
    });
}

const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const SKIP = /^(a|code|pre|h[1-6]|button|svg|script|style)$/;

/** Links the first mention of each term in a piece of rendered HTML. */
export function linkTerms(html, entries) {
  if (!entries.length) return html;
  const match = matcher(entries);
  const byId = new Map(entries.map((e) => [e.id, e.data]));
  const done = new Set();
  let skipping = 0;
  return html
    .split(/(<[^>]+>)/)
    .map((part) => {
      const tag = part.match(/^<(\/?)([a-z][a-z0-9]*)/i);
      if (part.startsWith('<')) {
        if (tag && SKIP.test(tag[2].toLowerCase()) && !part.endsWith('/>')) skipping += tag[1] ? -1 : 1;
        return part;
      }
      if (skipping) return part;
      return match(part, (id, found) => {
        if (done.has(id)) return found;
        done.add(id);
        const { term, full, short } = byId.get(id);
        return `<a class="term" href="/glossary/#${id}" data-term="${attr(full ? `${term}: ${full}` : term)}" data-tip="${attr(short)}">${found}</a>`;
      });
    })
    .join('');
}

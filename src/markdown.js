// Small Markdown extensions so notes written in Obsidian render as expected.

const EMBED = /!\[\[([^\]|]+?)(?:\|([^\]]*))?\]\]/g;

/** ![[picture.png]] or ![[picture.png|alt text]] -> an image from posts/images/ */
export const obsidianEmbeds = {
  name: 'obsidian-embeds',
  text(node, ctx) {
    if (!node.value.includes('![[')) return;
    const out = [];
    let last = 0;
    for (const m of node.value.matchAll(EMBED)) {
      if (m.index > last) out.push({ type: 'text', value: node.value.slice(last, m.index) });
      const file = m[1].trim().split('/').pop();
      const alt = /^\d+(x\d+)?$/.test(m[2] ?? '') ? '' : (m[2] ?? '');
      out.push({ type: 'image', url: `./images/${encodeURI(file)}`, alt, title: null });
      last = m.index + m[0].length;
    }
    if (!out.length) return;
    if (last < node.value.length) out.push({ type: 'text', value: node.value.slice(last) });
    const final = out.pop();
    for (const n of out) ctx.insertBefore(node, n);
    return final;
  },
};

const CALLOUT = /^\s*\[!(\w+)\][+-]?[ \t]*([^\n]*)\n?/;
const el = (tagName, className, children) => ({
  type: 'element',
  tagName,
  properties: { className: [className] },
  children,
});

/** > [!note] Optional title -> a styled callout */
export const callouts = {
  name: 'callouts',
  element: {
    filter: ['blockquote'],
    visit(node) {
      const kids = [...node.children];
      const at = kids.findIndex((c) => c.type === 'element' && c.tagName === 'p');
      const first = kids[at]?.children?.[0];
      const m = first?.type === 'text' && first.value.match(CALLOUT);
      if (!m) return;
      const rest = first.value.slice(m[0].length);
      const inline = [...kids[at].children].slice(1);
      if (rest) inline.unshift({ type: 'text', value: rest });
      const body = [...kids];
      if (inline.length) body[at] = { type: 'element', tagName: 'p', properties: {}, children: inline };
      else body.splice(at, 1);
      const title = m[2].trim();
      return el('aside', `callout callout-${m[1].toLowerCase()}`, [
        ...(title ? [el('p', 'callout-title', [{ type: 'text', value: title }])] : []),
        ...body,
      ]);
    },
  },
};

export const externalLinks = {
  name: 'external-links',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      if (/^https?:/.test(node.properties?.href ?? '')) ctx.setProperty(node, 'rel', 'noopener');
    },
  },
};

/** Wide tables scroll inside their own box on phones */
export const scrollTables = {
  name: 'scroll-tables',
  element: {
    filter: ['table'],
    visit(node, ctx) {
      ctx.wrapNode(node, el('div', 'table-scroll', []));
    },
  },
};

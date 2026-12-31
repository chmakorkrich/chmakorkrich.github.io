// Everything the search box looks through, split by section so a result can open at the right heading.
import { render } from 'astro:content';
import { getPosts, getGlossary, getResources, postUrl } from '../site.js';

const plain = (md) =>
  md
    .replace(/[\u200b-\u200d\ufeff]/g, '')
    .replace(/!\[\[[^\]]*\]\]|!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s*(```.*|>+|[-*+] |\|?[\s|:-]+\|?$)/gm, ' ')
    .replace(/\*\*|__|`/g, '')
    .replace(/\s+/g, ' ')
    .trim();

async function sections(entry) {
  const { headings } = await render(entry);
  const out = [['', '', '']];
  let code = false, n = 0;
  for (const line of entry.body.split('\n')) {
    if (/^\s*```/.test(line)) code = !code;
    if (!code && /^#{1,6}\s/.test(line) && headings[n]) {
      out.push([headings[n].text, headings[n].slug, '']);
      n++;
    } else out.at(-1)[2] += `${line}\n`;
  }
  if (n !== headings.length) console.warn(`search: headings of ${entry.id} did not line up`);
  return out.map(([heading, slug, text]) => [heading, slug, plain(text)]).filter(([h, , t]) => h || t);
}

export async function GET() {
  const posts = (await getPosts()).map(async (p) => ({
    kind: `Chapter ${p.number}`, title: p.data.title, url: postUrl(p), about: plain(p.data.description), extra: [p.data.category, ...p.data.tags].join(' '), parts: await sections(p),
  }));
  const terms = (await getGlossary()).map((e) => ({
    kind: 'Glossary', title: e.data.term, url: `/glossary/#${e.id}`, about: plain(e.data.short), extra: [e.data.full, ...e.data.aliases].filter(Boolean).join(' '), parts: [['', '', plain(e.body)]],
  }));
  const resources = (await getResources()).map((r) => ({
    kind: 'Resource', title: r.data.title, url: `/resources/#${r.id}`, about: plain(r.data.description), extra: r.data.kind, parts: [['', '', plain(r.body)]],
  }));
  return new Response(JSON.stringify([...terms, ...(await Promise.all(posts)), ...resources]), { headers: { 'Content-Type': 'application/json' } });
}

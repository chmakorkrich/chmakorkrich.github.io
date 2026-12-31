// pnpm term "Path traversal"
import { writeFile } from 'node:fs/promises';

const term = process.argv[2];
const slug = term?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
if (!slug) {
  console.error('Usage: pnpm term "Path traversal"');
  process.exit(1);
}
await writeFile(new URL(`../src/content/glossary/${slug}.md`, import.meta.url), `---
term: ${JSON.stringify(term)}
full: ""
aliases: []
short: ""
draft: true
---

`, { flag: 'wx' });
console.log(`Created src/content/glossary/${slug}.md`);

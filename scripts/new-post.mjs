// pnpm new "My post title"
import { writeFile } from 'node:fs/promises';

const [title] = process.argv.slice(2);
if (!title) {
  console.error('Usage: pnpm new "My post title"');
  process.exit(1);
}
const slug = title.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `post-${Date.now()}`;
const now = new Date();
const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
const file = new URL(`../src/content/posts/${slug}.md`, import.meta.url);
await writeFile(file, `---
title: ${JSON.stringify(title)}
date: ${date}
category: Web
description: ""
tags: []
draft: true
---

`, { flag: 'wx' });
console.log(`Created src/content/posts/${slug}.md`);

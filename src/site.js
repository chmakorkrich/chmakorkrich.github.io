// Everything about you that is not a post or a resource lives in this file.
import { getCollection } from 'astro:content';

export const links = {
  github: 'https://github.com/chmakorkrich',
  x: 'https://x.com/chmakorkrich',
  htb: 'https://app.hackthebox.com/public/users/1644296',
  email: 'besgaming15@gmail.com',
};

export const description =
  'Yun Mony is a student of the security craft from Cambodia, writing about web exploitation, Hack The Box and certifications.';

export const about = [
  'I’m Mony, also known as chmakorkrich. I work in security, specialized in web, API and OS testing.',
  'I enjoy offensive security, minimalism, anime and video games, and I keep digging further into web applications and adversarial techniques.',
  'I write in Khmer and English, often both in the same post.',
];

// The card on the About page, under the first line of `about`.
export const profile = [
  ['From', 'Cambodia'],
  ['Likes', 'Offensive security, minimalism, anime and video games'],
  ['Digging into', 'Web applications and adversarial techniques'],
  ['Writes in', 'Khmer and English, often both in the same post'],
];

export const certs = [
  { short: 'CWEE', name: 'Certified Web Exploitation Expert', by: 'Hack The Box' },
  { short: 'CPTS', name: 'Certified Penetration Testing Specialist', by: 'Hack The Box' },
  { short: 'CEH v13', name: 'Certified Ethical Hacker', by: 'EC-Council' },
  { short: 'CRTA', name: 'Certified Red Teaming Analyst', by: 'Cyber Warfare' },
];

export const results = [
  { place: 5, event: 'CNCC 2026', note: 'Team competition' },
  { place: 17, event: 'CNCC 2025', note: 'Individual competition' },
  { place: 30, event: 'Cyber Arena 2026', note: 'Qualified for National CTF 2026' },
];

/** Khmer needs taller lines, so any text containing Khmer script is marked as such. */
export const langOf = (text = '') => (/[\u1780-\u17FF]/.test(text) ? 'km' : 'en');
export const postUrl = (post) => `/posts/${post.id}/`;
export const isoDate = (d) => d.toISOString().slice(0, 10);
export const fmtDate = (d, month = 'long') =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month, year: 'numeric', timeZone: 'UTC' }).format(d);

// Drafts show in `pnpm dev` only.
const published = (e) => import.meta.env.DEV || !e.data.draft;
/** Newest first. `number` counts up from your first post. */
export const getPosts = async () => {
  const posts = (await getCollection('posts', published)).sort((a, b) => b.data.date - a.data.date || a.id.localeCompare(b.id));
  return posts.map((p, i) => Object.assign(p, { number: posts.length - i }));
};
export const getGlossary = async () =>
  (await getCollection('glossary', published)).sort((a, b) => a.data.term.localeCompare(b.data.term, 'en', { numeric: true }));
export const getResources = async () =>
  (await getCollection('resources', published)).sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));

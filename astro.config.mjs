import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { obsidianEmbeds, callouts, externalLinks, scrollTables } from './src/markdown.js';
import inkTheme from './src/ink-theme.js';

export default defineConfig({
  site: 'https://chmakorkrich.github.io',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/meow/') })],
  image: { layout: 'constrained' },
  // Index pages of the old Hexo site
  redirects: {
    '/categories': '/writing/',
    '/tags': '/writing/',
    '/archives': '/writing/',
  },
  markdown: {
    processor: satteri({
      features: { smartPunctuation: false },
      mdastPlugins: [obsidianEmbeds],
      hastPlugins: [callouts, externalLinks, scrollTables],
    }),
    shikiConfig: { theme: inkTheme },
  },
});

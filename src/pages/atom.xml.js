import rss from '@astrojs/rss';
import { getPosts, postUrl } from '../site.js';

// Kept at the old feed's address so existing subscribers carry on.
export const GET = async (context) =>
  rss({
    title: 'chmakorkrich',
    description: 'Offensive security, writeups and practical notes.',
    site: context.site,
    items: (await getPosts()).map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      description: p.data.description,
      categories: [p.data.category, ...p.data.tags],
      link: postUrl(p),
    })),
  });

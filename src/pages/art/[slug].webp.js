import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { getPosts } from '../../site.js';
import { halftone } from '../../manga/halftone.js';

export const getStaticPaths = async () => (await getPosts()).map((post) => ({ params: { slug: post.id }, props: { post } }));

export async function GET({ props: { post } }) {
  // The collection hands out a processed image, so look up the original file in the post's own fields
  const source = await readFile(post.filePath, 'utf8');
  const cover = source.split(/^---$/m)[1].match(/^cover:\s*["']?(.+?)["']?\s*$/m)?.[1];
  const file = cover && resolve(dirname(post.filePath), cover);
  return new Response(await halftone(post.id, file, post.data.coverPosition), { headers: { 'Content-Type': 'image/webp' } });
}

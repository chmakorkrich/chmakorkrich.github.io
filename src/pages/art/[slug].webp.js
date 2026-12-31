import { getPosts } from '../../site.js';
import { halftone } from '../../manga/halftone.js';
import { coverFile } from '../../manga/cover.js';

export const getStaticPaths = async () => (await getPosts()).map((post) => ({ params: { slug: post.id }, props: { post } }));

export async function GET({ props: { post } }) {
  return new Response(await halftone(post.id, await coverFile(post), post.data.coverPosition), { headers: { 'Content-Type': 'image/webp' } });
}

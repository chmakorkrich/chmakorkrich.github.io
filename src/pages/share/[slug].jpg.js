import { getPosts } from '../../site.js';
import { share } from '../../manga/share.js';
import { coverFile } from '../../manga/cover.js';

export const getStaticPaths = async () => (await getPosts()).map((post) => ({ params: { slug: post.id }, props: { post } }));
export const GET = async ({ props: { post } }) => new Response(await share(post, await coverFile(post)), { headers: { 'Content-Type': 'image/jpeg' } });

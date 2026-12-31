import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

/** The original cover file of a post. The collection hands out a processed image, so look in the post's own fields. */
export async function coverFile(post) {
  const source = await readFile(post.filePath, 'utf8');
  const cover = source.split(/^---$/m)[1].match(/^cover:\s*["']?(.+?)["']?\s*$/m)?.[1];
  return cover && resolve(dirname(post.filePath), cover);
}

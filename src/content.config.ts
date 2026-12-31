import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      category: z.string(),
      description: z.string(),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      /** Which part of the cover to keep when it is cropped */
      coverPosition: z.string().default('center'),
      draft: z.boolean().default(false),
    }),
});

const resources = defineCollection({
  loader: glob({ base: './src/content/resources', pattern: '*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      kind: z.string(),
      description: z.string(),
      /** A web address, or /files/name.zip for a file in public/files/ */
      link: z.string(),
      image: image().optional(),
      imageAlt: z.string().default(''),
      /** Lower numbers come first */
      order: z.number().default(100),
      draft: z.boolean().default(false),
    }),
});

const glossary = defineCollection({
  loader: glob({ base: './src/content/glossary', pattern: '*.md' }),
  schema: z.object({
    term: z.string(),
    /** What the letters stand for */
    full: z.string().optional(),
    /** Other spellings to recognise in posts */
    aliases: z.array(z.string()).default([]),
    /** One or two sentences, shown in the bubble inside posts */
    short: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts, resources, glossary };

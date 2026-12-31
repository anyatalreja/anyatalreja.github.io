import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const text = z.string().trim().min(1);
const entry = z.object({
  title: text,
  image: text,
  alt: text,
  draft: z.boolean().default(false),
  sample: z.boolean().default(false),
});

const projects = defineCollection({
  loader: glob({ base: './content/projects', pattern: '*.md' }),
  schema: entry.extend({
    category: text,
    year: z.union([text, z.number().int()]).transform(String),
    order: z.number().default(1000),
  }),
});

const posts = defineCollection({
  loader: glob({ base: './content/posts', pattern: '*.md' }),
  schema: entry.extend({
    date: z.coerce.date(),
    summary: text,
    tags: z.array(text).default([]),
  }),
});

export const collections = { projects, posts };

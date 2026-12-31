import { z } from 'astro:content';
import { parse } from 'smol-toml';
import raw from '../site.toml?raw';

const text = z.string().trim().min(1);
const settings = z.object({
  site: z.object({
    lang: text, name: text, description: text, url: z.string().url(),
    favicon: text, copyright: text, logo: z.string().default(''), customCSS: z.string().default(''),
  }),
  rss: z.object({
    enabled: z.boolean().default(false),
    title: z.string().default(''), description: z.string().default(''),
  }).default({}),
  gallery: z.object({
    columns: z.number().int().positive(), ratio: text, categories: z.array(text).default([]),
  }),
  style: z.object({
    font: text, mono: text, background: text, ink: text, muted: text, accent: text,
    underlines: z.array(text).min(1), night: text, nightInk: text, nightMuted: text,
    edge: text, gutter: text, rail: text,
  }),
  labels: z.object({
    all: text, blog: text, random: text, rss: text, tags: text, showAll: text,
    back: text, light: text, dark: text, close: text, next: text, previous: text,
    sampleProject: text, samplePost: text, empty: text, emptyBlog: text, notFound: text,
  }),
});

export const config = settings.parse(parse(raw));

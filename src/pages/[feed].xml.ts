import rss from '@astrojs/rss';
import { config } from '../config';
import { getPosts, postPath } from '../lib/content';

// An empty path list keeps the feed out of the static output altogether.
export function getStaticPaths() {
  return config.rss.enabled ? [{ params: { feed: 'rss' } }] : [];
}

export async function GET() {
  const { site, rss: settings } = config;
  return rss({
    site: site.url,
    title: settings.title || site.name,
    description: settings.description || site.description,
    items: (await getPosts()).map(post => ({
      link: postPath(post),
      title: post.data.title,
      description: post.data.summary,
      pubDate: post.data.date,
      categories: post.data.tags,
    })),
  });
}

import { getCollection, type CollectionEntry } from 'astro:content';
import { config } from '../config';

export type Project = CollectionEntry<'projects'>;
export type Post = CollectionEntry<'posts'>;

export async function getProjects() {
  const items = await getCollection('projects', ({ data }) => !data.draft);
  const ordered = items.sort((a,b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
  // Use the spelling from site.toml for filters, even if an editor enters “cad”.
  const names = new Map(config.gallery.categories.map(name => [name.toLowerCase(), name]));
  return ordered.map(item => {
    const key = item.data.category.toLowerCase();
    const category = names.get(key) ?? item.data.category;
    names.set(key, category);
    return { ...item, data: { ...item.data, category } };
  });
}

export async function getPosts() {
  const items = await getCollection('posts', ({ data }) => !data.draft);
  return items.sort((a,b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id));
}

export function categorySlug(category: string) {
  return category.toLowerCase().replace(/[^\p{Letter}\p{Number}]+/gu, '-').replace(/^-|-$/g, '');
}

export function getCategories(projects: Project[]) {
  const used = new Set(projects.map(p => p.data.category));
  // Keep links in the introduction valid while all work in a category is drafted.
  const names = [...new Set([...config.gallery.categories, ...used])];
  const slugs = names.map(categorySlug);
  if (slugs.includes('') || new Set(slugs).size !== slugs.length) {
    throw new Error('Project categories must have distinct URL names. Check the category fields in content/projects/.');
  }
  return names;
}

export const categoryPath = (name: string) => '/work/' + categorySlug(name) + '/';
export const postPath = (post: Post) => '/blog/' + post.id + '/';
export const displayDate = (date: Date) => date.toLocaleDateString(config.site.lang, {
  month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
});

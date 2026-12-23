import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/utils';
import { defaultLang } from '../i18n/ui';

/** Profile for a language, falling back to the default language. */
export async function getProfile(lang: Lang): Promise<CollectionEntry<'profile'>> {
  const entry =
    (await getEntry('profile', `${lang}/about`)) ??
    (await getEntry('profile', `${defaultLang}/about`));
  if (!entry) throw new Error('Profile content entry not found!');
  return entry;
}

/** Projects for a language in display order, falling back to the default language. */
export async function getProjects(lang: Lang) {
  const all = await getCollection('projects');
  const localized = all.filter((p) => p.id.startsWith(`${lang}/`));
  const projects = localized.length > 0 ? localized : all.filter((p) => p.id.startsWith(`${defaultLang}/`));
  return projects.sort((a, b) => a.data.order - b.data.order);
}

/** Entry id without its language folder: `en/first-post` -> `first-post`. */
export function getSlug(id: string) {
  return id.replace(/^[^/]+\//, '');
}

/** Published posts for a language, newest first. */
export async function getPosts(lang: Lang) {
  const posts = await getCollection('blog', ({ id, data }) => !data.draft && id.startsWith(`${lang}/`));
  return posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

/** getStaticPaths() result for one language's blog posts. */
export async function getPostPaths(lang: Lang) {
  const otherSlugs = new Set((await getPosts(lang === 'en' ? 'id' : 'en')).map((p) => getSlug(p.id)));
  return (await getPosts(lang)).map((post) => {
    const slug = getSlug(post.id);
    return { params: { id: slug }, props: { post, hasAlternate: otherSlugs.has(slug) } };
  });
}

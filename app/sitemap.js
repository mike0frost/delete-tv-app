import { client } from '../sanity/lib/client';
import { allSlugsQuery, newsItemsQuery } from '../sanity/lib/queries';
import { SITE_URL } from './lib/site';

export const revalidate = 3600;

export default async function sitemap() {
  const [seasons, news] = await Promise.all([
    client.fetch(allSlugsQuery),
    client.fetch(newsItemsQuery),
  ]);
  const newest = [...seasons, ...news].map((doc) => doc._updatedAt).sort().at(-1);

  // lastModified is only given where Sanity records a real edit date.
  return [
    { url: SITE_URL, lastModified: newest, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/open-call-2027`, changeFrequency: 'weekly', priority: 0.9 },
    ...seasons.map((s) => ({
      url: `${SITE_URL}/broadcast/${s.slug}`,
      lastModified: s._updatedAt,
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
  ];
}

import { createClient } from 'contentful';

import { env } from '../constants';

const createClientFunc = createClient;

// Only create the client when credentials exist so importing this module
// during builds without env (e.g. typecheck-only CI) does not throw
// "Expected parameter accessToken" at module evaluation time.
const client =
  env.contentful.spaceId && env.contentful.accessToken
    ? createClientFunc({
        space: env.contentful.spaceId,
        accessToken: env.contentful.accessToken,
      })
    : null;

const safeGetEntries = async (query: Record<string, unknown>) => {
  if (!client) return [];
  try {
    const entries: any = await (client as any).getEntries(query);
    return Array.isArray(entries?.items) ? entries.items : [];
  } catch (error) {
    console.error(error);
    return [];
  }
};

export async function getAllPosts({
  order,
  limit,
}: {
  order?: string;
  limit?: number;
}) {
  return safeGetEntries({
    content_type: 'ajarwicara',
    order: [order === 'asc' ? 'sys.createdAt' : '-sys.createdAt'],
    limit: limit,
  });
}

export async function getPostBySlug(slug: string) {
  const items = await safeGetEntries({
    content_type: 'ajarwicara',
    'fields.slug': slug,
  });
  return items[0];
}

export async function getPostByTag(tag: string) {
  return safeGetEntries({
    content_type: 'ajarwicara',
    'metadata.tags.sys.id[in]': tag,
    order: ['-sys.createdAt'],
  });
}

export async function getAllSongs() {
  return safeGetEntries({
    content_type: 'discography',
    order: ['-sys.createdAt'],
  });
}

export async function getSongBySlug(slug: string) {
  const items = await safeGetEntries({
    content_type: 'discography',
    'fields.slug': slug,
  });
  return items[0];
}

export async function getAbout() {
  if (!client) return undefined;
  try {
    return await client.getEntry('5pI4xoVOFQ1jrblGoRGlWy');
  } catch (error) {
    console.error(error);
    return undefined;
  }
}

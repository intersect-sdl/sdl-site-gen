import { error } from '@sveltejs/kit';
import type { EntryGenerator } from './$types';
import { getPageBySlug, getEntries } from '@sdl/doc-gen';

export const prerender = true;

export const load = async ({ params }) => {
  console.log('docs / server_load: ', params);
  const post = await getPageBySlug('../../../docs/', params.slug);
  if (!post) {
    console.error(`No post with slug "${params.slug}" found.`);
    throw error(404, `No post with slug "${params.slug}" found.`);
  }

  return { post };
};

export const entries: EntryGenerator = () => {
  const entries = getEntries('../../../docs');
	return entries;
};
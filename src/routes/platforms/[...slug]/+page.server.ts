import { error } from '@sveltejs/kit';
import type { EntryGenerator } from './$types';
import { getPageBySlug, getEntries } from '@sdl/doc-gen';

export const prerender = true;

export const load = async ({ params }) => {
  const post = await getPageBySlug('../../../platforms/', params.slug);
  if (!post) {
    console.error(`No post with slug "${params.slug}" found.`);
    throw error(404, `No post with slug "${params.slug}" found.`);
  }

  return { post };
};

export const entries: EntryGenerator = () => {
  const entries = getEntries('../../../platforms');
  return entries;
};
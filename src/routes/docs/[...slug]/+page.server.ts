import { error } from '@sveltejs/kit';
import type { EntryGenerator } from './$types';
import { getPageBySlug, getEntries } from '@sdl/doc-gen';
import path from 'path';

export const prerender = true;

export const load = async ({ params }) => {
  console.log('docs / server_load: ', params);
  
  const post = await getPageBySlug('../documentation/docs/', params.slug);
  if (!post) {
    console.error(`No post with slug "${params.slug}" found.`);
    throw error(404, `No post with slug "${params.slug}" found.`);
  }

  return { post };
};

export const entries: EntryGenerator = () => {
  const pathConfig = {
		basePath: '/Users/x8q/Projects/INTERSECT/SDL/documentation',
		contentRoots: ['docs'],
		slugPrefixes: ['/docs/'],
		fileExtensions: ['md']
	};

  // Full generation
  const entries = getEntries('./documentation/docs/', pathConfig);
  return entries;
};

import { error } from '@sveltejs/kit';
import type { EntryGenerator } from './$types';
import { getPageBySlug, getEntries } from '@sdl/doc-gen';
import { buildManager } from '../../../../../sdl-site/src/lib/incremental-build';
import path from 'path';

export const prerender = true;

export const load = async ({ params }) => {
  console.log('docs / server_load: ', params);
  
  // Track route dependencies for incremental builds
  const routePath = `/docs/${params.slug}`;
  const contentFile = path.resolve(`../../../docs/${params.slug}.md`);
  
  const post = await getPageBySlug('../../../docs/', params.slug);
  if (!post) {
    console.error(`No post with slug "${params.slug}" found.`);
    throw error(404, `No post with slug "${params.slug}" found.`);
  }

  // Register this route's dependencies for incremental builds
  // if (typeof window === 'undefined') { // Only on server
  //   try {
  //     buildManager.registerRoute(routePath, [contentFile]);
  //   } catch (e) {
  //     // Ignore errors during development
  //   }
  // }

  return { post };
};

export const entries: EntryGenerator = () => {
  // Check if we should only generate specific routes for incremental builds
  const affectedRoutes = process.env.INCREMENTAL_AFFECTED_ROUTES;
  
  // if (affectedRoutes) {
  //   try {
  //     const routes = JSON.parse(affectedRoutes);
  //     const docsRoutes = routes
  //       .filter(route => route.startsWith('/docs/'))
  //       .map(route => ({ slug: route.replace('/docs/', '') }));
      
  //     if (docsRoutes.length > 0) {
  //       console.log(`🔄 Incremental build: generating ${docsRoutes.length} docs routes`);
  //       return docsRoutes;
  //     }
  //   } catch (e) {
  //     console.warn('Failed to parse incremental routes, falling back to full generation');
  //   }
  // }
  const pathConfig = {
		basePath: '/Users/x8q/Projects/INTERSECT/ACL',
		contentRoots: ['docs'],
		slugPrefixes: ['/docs/'],
		fileExtensions: ['md']
	};

  // Full generation
  const entries = getEntries('../../../docs', pathConfig);
  return entries;
};

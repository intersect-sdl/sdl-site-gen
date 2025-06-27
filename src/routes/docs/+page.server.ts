import type { PageServerLoad } from '../$types';
import { getAllSites } from '@sdl/doc-gen';

export const prerender = true;

export const load: PageServerLoad = (async () => {
	// 	console.log('server load 1');
	const posts = await getAllSites('../../../docs');
	// 	console.log('server load 2');

	return { posts: posts };
});

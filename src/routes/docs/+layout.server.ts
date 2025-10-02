export const prerender = true;
import { building } from '$app/environment';
import { getSiteToc, getEntries } from '@sdl/doc-gen';
import type { PageMeta } from '@sdl/doc-gen';
import type { LayoutServerLoad } from '../$types.js';

export const load: LayoutServerLoad = async ({ fetch }) => {
	try {
		const pathConfig = {
			basePath: '/Users/x8q/Projects/INTERSECT/SDL/documentation',
			contentRoots: ['/docs'],
			slugPrefixes: ['/docs/'],
			fileExtensions: ['md']
		};
		const response = await getSiteToc('../documentation/docs', pathConfig);
		return { toc: await response };
	} catch (error) {
		console.error(`Error in load function for /: ${error}`);
	}
};

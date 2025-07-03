export const prerender = true;
import { building } from '$app/environment';
import { getSiteToc, getEntries } from '@sdl/doc-gen';
import type { EntryGenerator } from './$types';

export const load = async ({ fetch }) => {
	try {
		const response = await getSiteToc('../../../docs');
		return { posts: await response };
	} catch (error) {
		console.error(`Error in load function for /: ${error}`);
	}
};

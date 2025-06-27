export const prerender = true;
import { getAllSites } from '@sdl/doc-gen';

export const load = async ({ fetch }) => {
    try {
        const response = await getAllSites('../../../docs');
        return { posts: await response };
    } catch (error) {
        console.error(`Error in load function for /: ${error}`);
    }
};
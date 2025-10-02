import adapter from '@sveltejs/adapter-static';
import { doc_gen } from '@sdl/doc-gen';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const config = {
	preprocess: [
		vitePreprocess({ script: true }),
		doc_gen({
			paths: {
				basePath: process.env.PROJECT_ROOT || '/Users/x8q/Projects/INTERSECT/SDL/documentation',
				contentRoots: ['docs', 'platforms'],
				slugPrefixes: ['/docs/', '/platforms/'],
				fileExtensions: ['md', 'mdx']
			}
		})
	],
	kit: {
		alias: {
			//	"$libs": ""
			$documentation: '../documentation/'
			// 	"platforms/": "../../platforms/"
		},
		adapter: adapter({
			// default options are shown. On some platforms
			// these options are set automatically — see below
			pages: 'build',
			assets: 'build',
			fallback: undefined,
			precompress: false,
			strict: false
		}),
		prerender: {
			handleHttpError: ({ status, path, referrer, referenceType }) => {
				if (path.startsWith('/docs') || path.startsWith('/platforms')) {
					// Skip prerendering for missing doc pages
					if (status === 404 || status === 500) {
						console.warn(`Skipping prerender for ${status} ${path}${referrer ? ` (${referenceType} from ${referrer})` : ''}`);
						return;
					}
				}
				throw new Error(`${status} ${path}${referrer ? ` (${referenceType} from ${referrer})` : ''}`);
			}
		}
	},
	extensions: ['.svelte', '.md'],
	onError: ({ status, path, referrer, referenceType }) => {
		if (path.startsWith('/docs/') || path.startsWith('/platforms/')) {
			// Skip prerendering for missing doc pages
			if (status === 404 || status === 500) {
				console.warn(`Skipping prerender for ${status} ${path}${referrer ? ` (${referenceType} from ${referrer})` : ''}`);
				return;
			}
		}
		throw new Error(`${status} ${path}${referrer ? ` (${referenceType} from ${referrer})` : ''}`);
	}
};

export default config;

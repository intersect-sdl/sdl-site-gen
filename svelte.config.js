import adapter from '@sveltejs/adapter-static';
import { doc_gen } from '@sdl/doc-gen';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const config = {
	preprocess: [doc_gen(), vitePreprocess()],
	kit: {
		alias: {
			"docs/": "../../docs/",
			"platforms/": "../../platforms/"
		},
		adapter: adapter({
			// default options are shown. On some platforms
			// these options are set automatically — see below
			pages: 'build',
			assets: 'build',
			fallback: undefined,
			precompress: false,
			strict: true
		})
	},
	extensions: ['.svelte', '.md']
};

export default config;

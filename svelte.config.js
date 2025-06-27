import { mdsvex } from 'mdsvex';
import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

// import remarkDefinitionList from 'remark-definition-list';
// import remarkDirective from "remark-directive";
// import remarkGfm from 'remark-gfm';

const remarkPlugins = [
	// remarkDirective,
	// remarkDefinitionList,
	// remarkGfm,
]

const config = {
	//preprocess: [vitePreprocess(), mdsvex()],
	preprocess: [vitePreprocess()],
	kit: {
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
	extensions: ['.svelte', '.svx', '.md']
};

export default config;

import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [sveltekit(), tailwindcss()],
	define: {
		global: 'globalThis',
		__filename: '"__filename"',
		__dirname: '"__dirname"'
	},
	build: {
		// Optimize bundle size
		minify: 'terser',
		terserOptions: {
			compress: {
				drop_console: true,
				drop_debugger: true
			}
		},
	},
	// Enable asset inlining for small files
	assetsInclude: ['**/*.svg', '**/*.png', '**/*.jpg', '**/*.jpeg'],
 	ssr: {
		noExternal: ['@sdl/doc-gen'],
		external: ['bpmn-js', '@sdl/ui']
	}
});

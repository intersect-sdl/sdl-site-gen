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
		// Code splitting
		rollupOptions: {
			output: {
				manualChunks: {
					'flowbite': ['flowbite-svelte', 'flowbite-svelte-icons'],
					'vendor': ['svelte', '@sveltejs/kit']
				}
			}
		}
	},
	// Enable asset inlining for small files
	assetsInclude: ['**/*.svg', '**/*.png', '**/*.jpg', '**/*.jpeg'],
	// Performance optimizations
	optimizeDeps: {
		include: ['flowbite-svelte', 'flowbite-svelte-icons'],
		force: true
	},
	ssr: {
		noExternal: ['@sdl/doc-gen'],
		external: ['bpmn-js']
	}
});

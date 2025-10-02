<script lang="ts">
	import { page } from '$app/state';
	import '../app.css';
	import githubLogo from '$lib/assets/github-mark.svg';

	let activeUrl = $derived(page.url.pathname);

	let headerClass =
		'z-60 sticky top-0 w-full border-b border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-900 mx-0 px-0';
</script>

<header class={headerClass}>
	<div class="bg-header w-full">
		<div class="p-2">
			<a href="/" class="flex flex-col">
				<h1 class="mb-2 text-2xl font-bold">Scientific Data Layer (SDL)</h1>
				<p class="text-md font-bold">
					Connecting scientific data with meaning – A flexible and semantic ecosystem for modern
					science.
				</p>
			</a>
		</div>
	</div>

	<div class="flex justify-between items-center p-0 m-0 bg-nav">
		<ul class="flex flex-row gap-0 p-0 m-0 text-sm font-medium text-primary-800">
			<li class={`nav-item ${activeUrl === '/' ? 'nav-item-active' : ''}`}>
				<a class="flex" href="/">Home</a>
			</li>
			<li class={`nav-item ${activeUrl === '/docs' ? 'nav-item-active' : ''}`}>
				<a class="flex"  href="/docs">Documentation</a>
			</li>
			<li class={`nav-item ${activeUrl === '/platforms' ? 'nav-item-active' : ''}`}>
				<a class="flex"  href="/platforms">Platforms</a>
			</li>
			<li class={`nav-item ${activeUrl === '/team' ? 'nav-item-active' : ''}`}>
				<a class="flex"  href="/team">Team</a>
			</li>
		</ul>
		<div class="flex items-center">
			<a href="https://github.com/intersect-sdl/" target="_blank" rel="noopener noreferrer" class="p-2">
				<img src={githubLogo} alt="GitHub Logo" class="h-5 w-5" />
			</a>
		</div>
	</div>
</header>

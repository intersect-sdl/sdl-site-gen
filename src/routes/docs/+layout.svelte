<script lang="ts">
	import '../../app.css';
	import '@sdl/ui/styles';
	
	import type { PageMeta } from '@sdl/doc-gen/'
	// Use modular import to only bring in the Sidebar component
	import Sidebar from './Sidebar.svelte';

	let { data, children } = $props();
	console.log(data.toc as PageMeta[]);
</script>

<div class="flex w-full">
	<Sidebar navItems={data.toc} />
	
	<main class="flex flex-1">
		{@render children()}
	</main>
</div>
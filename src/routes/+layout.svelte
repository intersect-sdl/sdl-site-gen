<script lang="ts">
	import '../app.css';
	import Footer from './footer.svelte';
	import Header from './header.svelte';

	let { children } = $props();
</script>

<div class="min-h-screen max-w-screen flex flex-col w-full">
	<!-- Skip to main content link for screen readers -->
	<a href="#main-content" class="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 bg-blue-600 text-white p-2 z-50">
		Skip to main content
	</a>
	
	<Header />
	
	<div id="main-content" class="flex w-full max-w-screen">
		{@render children()}
	</div>

	<Footer />
</div>

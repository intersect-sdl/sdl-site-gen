<script lang="ts">
	import '../app.css';
	import Header from './header.svelte';

	let { children } = $props();
</script>

<Header />

{@render children()}

<footer class="py-6 text-center text-slate-500">
	&copy; 2025 INTERSECT Scientific Data Layer (SDL) Team & Oak Ridge National Laboratory. All rights
	reserved.
</footer>

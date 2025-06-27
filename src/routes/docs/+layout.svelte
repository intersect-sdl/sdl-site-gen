<script lang="ts">
	import '../../app.css';

	import Sidebar from './sidebar.svelte';

	let { data, children } = $props();
</script>

<Sidebar {data} />

{@render children()}

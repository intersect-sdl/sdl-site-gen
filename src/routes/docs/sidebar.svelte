<script lang="ts">
	import { page } from '$app/state';
	import { Sidebar, SidebarGroup, SidebarItem, SidebarButton, uiHelpers } from 'flowbite-svelte';
	import { ChartOutline, BookOutline, MailBoxSolid, UserSolid } from 'flowbite-svelte-icons';

	let { data } = $props();

	let activeUrl = $derived(page.url.pathname);
	const sidebarUi = uiHelpers();
	let isOpen = $state(false);
	const closeSidebar = sidebarUi.close;
	const itemClass = 'flex-1';

	let docGroups = [];
</script>

<div class="relative">
	<Sidebar
		{activeUrl}
		backdrop={false}
		{isOpen}
		{closeSidebar}
		class="top-88px w-90 z-50 overflow-x-hidden overflow-y-clip"
		position="absolute"
		activeClass="p-2"
		nonActiveClass="p-2"
	>
		<SidebarGroup>
			<SidebarItem label="Documentation" href="/docs">
				{#snippet icon()}
					<BookOutline
						class="h-5 w-5 text-gray-500 transition duration-75 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-white"
					/>
				{/snippet}
			</SidebarItem>

			{#each data.posts as post}
				{#if post.meta && post.meta.published}
					<SidebarItem
						label={post.meta.title}
						class={itemClass}
						spanClass="ms-3 overvlow-crop"
						href={post.meta.slug}
					/>
				{/if}
			{/each}
		</SidebarGroup>
	</Sidebar>
</div>

<style>
</style>

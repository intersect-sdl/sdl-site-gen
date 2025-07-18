<script lang="ts">
	import { page } from '$app/state';
	import { goto } from '$app/navigation'
	import {
		Sidebar,
		SidebarGroup,
		SidebarItem,
		SidebarButton,
		SidebarDropdownWrapper,
		uiHelpers
	} from 'flowbite-svelte';
	import {
		ChartOutline,
		BookOutline,
		MailBoxSolid,
		UserSolid,
		ObjectsColumnOutline
	} from 'flowbite-svelte-icons';
	import type { stringify } from 'querystring';

	let { data } = $props();

	type PageEntry = {
		content: string;
		metadata: {
			title: string;
			slug: string;
		};
	};

	type GroupedPageEntries = Record<string, FileEntry[]>;

	function groupPathsByDirectory(posts: PageEntry[]): GroupedPageEntries {
		const groups: GroupedPageEntries = {};
		for (const post of posts) {
			const parts = post.meta.slug.slice(6).split('/');
			const dir = parts.length > 1 ? parts[0] : '__root__';
			if (!groups[dir]) {
				groups[dir] = [];
			}
			groups[dir].push(post);
		}
		return groups;
	}

	let nav_groups = $derived(groupPathsByDirectory(data.posts));

	let activeUrl = $derived(page.url.pathname);
	const sidebarUi = uiHelpers();
	let isOpen = $state(false);
	const closeSidebar = sidebarUi.close;
	const itemClass = 'flex-1';

	const handleClick = () => {
		alert("Hello from SidebarDropdownWrapper.");
		goto("/docs/entity_overview");
	};
</script>

<div class="relative">
	<Sidebar
		{activeUrl}
		backdrop={false}
		{isOpen}
		{closeSidebar}
		class="z-50 lg:w-96"
		position="absolute"
		activeClass="p-2"
		nonActiveClass="p-2"
	>
		<SidebarGroup>
			<SidebarDropdownWrapper label="SDL Documentation" btnClass="p-2">
				{#snippet icon()}
					<BookOutline
						class="h-5 w-5 text-gray-500 transition duration-75 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-white"
					/>
				{/snippet}
				{#each nav_groups.__root__ as entry}
					{#if entry && entry.meta && entry.meta.title && entry.meta.slug}
						<SidebarItem
							label={entry.meta.title}
							class={itemClass}
							spanClass="ms-3 overvlow-crop"
							href={entry.meta.slug}
						/>
					{/if}
				{/each}
			</SidebarDropdownWrapper>

			<SidebarDropdownWrapper label="SDL Entities" btnClass="p-2" onclick={handleClick}>
				{#snippet icon()}
					<ObjectsColumnOutline
						class="h-5 w-5 text-gray-500 transition duration-75 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-white"
					/>
				{/snippet}
				{#each nav_groups.entities as entry}
					<SidebarItem
						label={entry.meta.title}
						class={itemClass}
						spanClass="ms-3 overvlow-crop"
						href={entry.meta.slug}
					/>
				{/each}
			</SidebarDropdownWrapper>
		</SidebarGroup>
	</Sidebar>
</div>

<style>
</style>

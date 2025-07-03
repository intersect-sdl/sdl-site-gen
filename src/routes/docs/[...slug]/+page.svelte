<script lang="ts">
	import '../../../app.css';
	import type { PageData } from './$types';
	import { MetaTags } from 'svelte-meta-tags';
	import { Sidebar, SidebarBrand, SidebarGroup, SidebarItem } from 'flowbite-svelte';
	let { data }: { data: PageData } = $props();

	let title = data.post.meta.title;
	let description = data.post.meta.description;
	let sidebarClass = "top-0 right-0 left-auto lg:w-96";
</script>

<!-- SEO -->
<svelte:head>
	<title>{data.post.meta.title}</title>
	<meta property="og:type" content="article" />
	<meta property="og:title" content={data.post.meta.title} />
</svelte:head>

<MetaTags {title} {description} />

<main>
	{#if data.post.meta.toc}
	<div class="relative">
	<Sidebar
		backdrop={false}
		class={sidebarClass}
		position="absolute"
		activeClass="p-2"
		nonActiveClass="p-2"
	>
		<SidebarGroup>
			<SidebarBrand>
				<span class="ml-2 self-center text-xl font-semibold whitespace-nowrap dark:text-white">On this Page:</span>
			  </SidebarBrand>
			{#each data.post.meta.toc as tocEntry}
					<SidebarItem
						label={tocEntry.value}
						spanClass="ms-3 overvlow-crop"
						href={tocEntry.value}
					/>
			{/each}
		</SidebarGroup>
	</Sidebar>
	</div>
	{/if}
	<article class="prose prose-slate dark:prose-invert max-w-none mr-64 ml-64 lg:mr-96 lg:ml-96 p-4">
		<!-- Title -->
		<hgroup>
			<h1>{data.post.meta.title}</h1>
		</hgroup>

		<!-- Tags -->
		{#if data.post.meta.tags}
			<div class="tags">
				{#each data.post.meta.tags as category}
					<span class="surface-4">&num;{category}</span>
				{/each}
			</div>
		{/if}

		<!-- Post -->
		{@html data.post.content}
	</article>
</main>

<style>
</style>

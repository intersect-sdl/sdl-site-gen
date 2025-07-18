<script lang="ts">
	import '../../../app.css';
	import type { PageData } from './$types';
	import { MetaTags } from 'svelte-meta-tags';
	import { Sidebar, SidebarBrand, SidebarGroup, SidebarItem } from 'flowbite-svelte';
	let { data }: { data: PageData } = $props();

	let title = data.post.meta.title;
	let description = data.post.meta.description;
	let sidebarClass = 'top-0 right-0 left-auto lg:w-96';

	export const RDF_PREFIXES = {
		dct: 'http://purl.org/dc/terms/',
		spar: 'http://purl.org/spar/',
		doco: 'http://purl.org/spar/doco/',
		schema: 'http://schema.org/'
	};

	export function prefixAttributes() {
		return Object.entries(RDF_PREFIXES)
			.map(([prefix, uri]) => `${prefix}: "${uri}"`)
			.join(' ');
	}

	let _attr = prefixAttributes();

	console.log(data.post.meta.toc)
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
						<span class="ml-2 self-center whitespace-nowrap text-xl font-semibold dark:text-white"
							>On this Page:</span
						>
					</SidebarBrand>
					{#each data.post.meta.toc as tocEntry}
						<SidebarItem
							label={tocEntry.value}
							spanClass="ms-3 overvlow-crop"
							href={tocEntry.href}
						/>
					{/each}
				</SidebarGroup>
			</Sidebar>
		</div>
	{/if}
	<article
		typeof="doco:Document"
		resource="http://purl.org/spar/doco/"
		class="prose prose-slate dark:prose-invert ml-64 mr-64 max-w-none p-4 p-4 lg:ml-96 lg:mr-96"
		prefix={_attr}
	>
		<!-- Title -->
		<hgroup>
			<h1 property="dct:title">{data.post.meta.title}</h1>
		</hgroup>

		<!-- Tags -->
		{#if data.post.meta.tags}
			<div class="tags">
				{#each data.post.meta.tags as category}
					<span class="mr-1 rounded-lg bg-gray-200 px-2 py-1">&num;{category}</span>
				{/each}
			</div>
		{/if}

		<!-- Post -->
		{@html data.post.content}
	</article>
</main>

<style>
</style>

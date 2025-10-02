<script lang="ts">
	import '../../../app.css';
	import type { PageData } from './$types';
	import { MetaTags } from 'svelte-meta-tags';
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
			.map(([prefix, uri]) => `${prefix}: ${uri}`)
			.join(' ');
	}

	let _attr = prefixAttributes();
</script>

<!-- SEO -->
<svelte:head>
	<title>{data.post.meta.title}</title>
	<meta property="og:type" content="article" />
	<meta property="og:title" content={data.post.meta.title} />
</svelte:head>

<MetaTags {title} {description} />

<main class="flex w-full max-w-screen">
	<article
		typeof="doco:Document"
		resource="http://purl.org/spar/doco/"
		class="prose prose-slate dark:prose-invert ml-64 max-w-none p-4 lg:mr-96 lg:ml-96"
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
					<span class="surface-4">&num;{category}</span>
				{/each}
			</div>
		{/if}

		<!-- Post -->
		{@html data.post.content}
	</article>
	{#if data.post.meta.toc}
		<div class="m-0 w-64 flex-none p-4">
			<span class="self-center text-xl font-semibold whitespace-nowrap dark:text-white"
				>On this Page:</span
			>
			<ul class="">
				{#each data.post.meta.toc as tocEntry}
					<li>
						<a href={tocEntry.href} class="text-primary-700 ms-3 overflow-clip hover:underline"
							>{tocEntry.value}</a
						>
					</li>
				{/each}
			</ul>
		</div>
	{/if}
</main>

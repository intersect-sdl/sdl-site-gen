<script lang="ts">
	import '../../../app.css';
	import type { PageData } from './$types';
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

	console.log(data.post.meta.toc);
</script>

<!-- SEO -->
<svelte:head>
	<title>{data.post.meta.title}</title>
	<meta property="og:type" content="article" />
	<meta property="og:title" content={data.post.meta.title} />
</svelte:head>
<article
	typeof="doco:Document"
	resource="http://purl.org/spar/doco/"
	class="prose prose-slate max-w-none p-4"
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
{#if data.post.meta.toc}
	<div class="m-0 w-64 flex-none p-4">
		<span class="self-center text-xl font-semibold whitespace-nowrap dark:text-white"
			>On this Page:</span
		>
		<ul class="">
			{#each data.post.meta.toc as tocEntry}
				<li>
					<a href={tocEntry.href} class="ms-3 overflow-clip text-primary-700 hover:underline"
						>{tocEntry.value}</a
					>
				</li>
			{/each}
		</ul>
	</div>
{/if}

<script lang="ts">
	import '../../../app.css';
	import type { PageData } from './$types';
	import { MetaTags } from 'svelte-meta-tags';
	let { data }: { data: PageData } = $props();

	let title = data.post.meta.title;
	let description = data.post.meta.description;
</script>

<!-- SEO -->
<svelte:head>
	<title>{data.post.meta.title}</title>
	<meta property="og:type" content="article" />
	<meta property="og:title" content={data.post.meta.title} />
</svelte:head>

<MetaTags {title} {description} />

<main
	class="ml-96 h-full min-w-0 flex-auto divide-y p-2 lg:static lg:max-h-full lg:overflow-visible dark:divide-gray-700"
>
	<article id="mainContent" class="prose prose-slate dark:prose-invert max-w-none">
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

		{#if data.post.meta.toc}
			<aside class="page-toc" style="">
				<nav>
					<ul>
						{#each data.post.meta.toc as tocEntry}
							<li><a href={tocEntry.href}>{tocEntry.value}</a></li>
						{/each}
					</ul>
				</nav>
			</aside>
		{/if}

		<!-- Post -->
		{@html data.post.content}
	</article>
</main>

<style>
</style>

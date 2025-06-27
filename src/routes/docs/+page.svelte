<script lang="ts">
	import '../../app.css';
	import type { PageData } from './$types';
	import { Li, List, Heading } from 'flowbite-svelte';
	import { MetaTags } from 'svelte-meta-tags';

	let { data }: { data: PageData } = $props();

	let title = 'Scientific Data Layer Documentation';
	let description =
		'The Scientific Data Layer (SDL) is a modular, ontology-driven platform for managing, cataloging, and publishing scientific data using FAIR principles, Linked Data standards, and microservice-based architecture.';
</script>

<MetaTags {title} {description} />

<main
	class="ml-96 h-full min-w-0 flex-auto divide-y p-2 lg:static lg:max-h-full lg:overflow-visible dark:divide-gray-700"
>
	{#if data.posts}
		<List
			tag="ul"
			class="space-y-1 text-gray-500 dark:text-gray-400"
			data-sveltekit-preload-data="hover"
		>
			{#each data.posts as post}
				<Li>
					<Heading
						tag="h2"
						class="mb-2 text-lg text-lg font-semibold font-semibold text-gray-900 dark:text-white"
					>
						<a href={post.meta.slug}>
							{post.meta.title}
						</a>
					</Heading>
				</Li>
			{/each}
		</List>
	{/if}
</main>

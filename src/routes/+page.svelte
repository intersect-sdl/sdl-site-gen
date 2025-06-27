<script lang="ts">
	import type { PageProps } from './$types';
	import { Card, Li, List, Heading } from 'flowbite-svelte';
	import { MetaTags } from 'svelte-meta-tags';

	let title = 'Scientific Data Layer';
	let description =
		'The Scientific Data Layer (SDL) is a modular, ontology-driven platform for managing, cataloging, and publishing scientific data using FAIR principles, Linked Data standards, and microservice-based architecture.';

	//let mainStyle = "min-w-0 flex-auto divide-y md:ml-64 lg:static lg:ml-96 lg:max-h-full lg:overflow-visible dark:divide-gray-700";
</script>

<MetaTags {title} {description} />

<svelte:head>
	<title>Scientific Data Layer (SDL)</title>
</svelte:head>

<main class="mx-auto h-full max-w-5xl px-4 py-12">
	<section class="mb-16">
		<h2 class="mb-4 text-2xl font-semibold">What is SDL?</h2>
		<p>
			The Scientific Data Layer (SDL) is a system-of-systems architecture that enables seamless
			scientific data management using semantic web technologies. Built with a microservices
			approach and linked data principles, SDL empowers researchers, developers, and institutions to
			manage, explore, and interlink scientific knowledge with precision and purpose.
		</p>
	</section>

	<section class="mb-16 grid grid-cols-1 gap-8 md:grid-cols-2">
		<Card class="p-4 sm:p-6 md:p-8">
			<h3 class="mb-2 text-xl font-semibold">Frontend Overview</h3>
			<p>
				The SDL frontend is a modern, workspace-driven interface built with
				<strong>SvelteKit</strong>. Inspired by tools like Notion, it supports semantic blocks,
				multiple workspaces, and dynamic UI rendering based on RDF data types. It integrates
				Storybook for component documentation and supports visual workflows and ontology-guided
				interfaces.
			</p>
		</Card>

		<Card class="p-4 sm:p-6 md:p-8"
			><h3 class="mb-2 text-xl font-semibold">Backend Overview</h3>
			<p>
				The backend architecture is composed of Python microservices following the Linked Data
				Platform (LDP) standard. Key services include a <strong>catalog</strong>,
				<strong>registry</strong>, <strong>repository</strong>,
				<strong>storage</strong>, and <strong>workspace service</strong>. It supports RDF, JSON-LD,
				and Turtle, and utilizes Blazegraph, MinIO, and SQL/NoSQL stores.
			</p>
		</Card>
	</section>

	<section>
		<h2 class="mb-4 text-2xl font-semibold">Documentation</h2>
		<div class="mb-16 grid grid-cols-1 gap-8 md:grid-cols-2">
			<Card class="p-4 sm:p-6 md:p-8">
				<h3 class="mb-2 text-lg font-semibold">For Users</h3>
				<ul class="list-inside list-disc space-y-1">
					<li>
						<a href="/docs/user/user_guide" class="text-blue-600 hover:underline">User Guide</a>
					</li>
					<li>
						<a href="/docs/user/workspaces_navigation" class="text-blue-600 hover:underline"
							>Workspaces & Navigation</a
						>
					</li>
					<li>
						<a href="/docs/user/semantic_editing" class="text-blue-600 hover:underline"
							>Semantic Content Blocks</a
						>
					</li>
				</ul>
			</Card>

			<Card class="p-4 sm:p-6 md:p-8">
				<ul class="list-inside list-disc space-y-1">
					<li>
						<a href="/docs/architecture" class="text-blue-600 hover:underline"
							>Architecture Overview</a
						>
					</li>
					<li><a href="/docs/api" class="text-blue-600 hover:underline">API Reference</a></li>
					<li>
						<a href="/docs/ontology_integration" class="text-blue-600 hover:underline"
							>Ontology Integration</a
						>
					</li>
					<li>
						<a href="/storybook" target="_blank" rel="external" class="text-blue-600 hover:underline"
							>Component Library (Storybook)</a
						>
					</li>
				</ul>
			</Card>
		</div>
	</section>
</main>

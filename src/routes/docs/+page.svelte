<script lang="ts">
	import '../../app.css';
	import Header from '../header.svelte';
	import type { PageData } from './$types';
	import { Li, List, Heading, P } from 'flowbite-svelte';
	import { MetaTags } from 'svelte-meta-tags';

	let { data }: { data: PageData } = $props();

	let title = 'Scientific Data Layer Documentation';
	let description =
		'The Scientific Data Layer (SDL) is a modular, ontology-driven platform for managing, cataloging, and publishing scientific data using FAIR principles, Linked Data standards, and microservice-based architecture.';
</script>

<MetaTags {title} {description} />

<main class="ml-96 h-full min-w-0 flex-auto divide-y p-2 lg:static lg:max-h-full lg:overflow-visible dark:divide-gray-700">
	<article class="prose prose-slate dark:prose-invert">
		<Heading tag="h2">Welcome to the SDL Documentation</Heading>
		<P>The Scientific Data Layer (SDL) provides a flexible and extensible ecosystem for managing scientific data using linked data principles, semantic web technologies, and modular microservices. This documentation is your guide to understanding, using, and extending SDL as a platform for FAIR data and collaborative research.</P>

		<section>
			<Heading tag="h3">Overview</Heading>
			<P>SDL helps</P>
			<List>
				<Li>Organize data and metadata semantically using RDF and standard ontologies</Li>
				<Li>Track provenance, workflows, and content structure</Li>
				<Li>Enable collaborative editing within workspaces</Li>
				<Li>Deploy modular services for cataloging, storage, and content management</Li>
				<Li>Build reusable and dynamic UIs with semantic awareness</Li>
			</List>
			<P>Whether you're a researcher, data curator, developer, or administrator, this documentation provides targeted guidance for your role.
			</P>
		</section>
		<section>
			<Heading tag="h3">👤 User Documentation</Heading>
			<P>For researchers, authors, data stewards, and other users working within the SDL interface.</P>
			<List>
				<Li>[User Guide](/docs/user/user-guide): Learn how to log in, create content, and navigate workspaces</Li>
				<Li>[Workspaces & Navigation](/docs/user/workspaces): Organize your projects and data semantically</Li>
				<Li>[Semantic Content Blocks](/docs/user/semantic-editing): Use and annotate typed blocks of content</Li>
				<Li>[Searching and Filtering Data](/docs/user/searching): Find what you need across semantic layers</Li>
				<Li>[Importing and Exporting](/docs/user/import-export): Work with external formats like Turtle, CSV, or JSON-LD</Li>
			</List>
		</section>
		<section>
			<Heading tag="h3">👨‍💻 Developer Documentation</Heading>
			<P>For platform engineers, backend developers, UI integrators, and data engineers contributing to or building on SDL.</P>
			<List>
				<Li>[Architecture Overview](/docs/dev-architecture): Understand the modular design and service boundaries</Li>
				<Li>[API Reference](/docs/api): Endpoints for interacting with SDL services</Li>
				<Li>[Ontology Integration](/docs/ontology): Use, extend, and align domain ontologies</Li>
				<Li>[RDF Namespaces](/docs/rdf-namespaces): Overview of core and extended vocabularies</Li>
				<Li>[Semantic Classes](/docs/semantic-classes): Common resource types and how they shape the UI</Li>
			</List>
		</section>
		<section>
			<Heading tag="h3">Need Help?</Heading>
			<List>
				<Li>Visit the [FAQ](/docs/user/user-faq) or [Community Forum](https://community.sdl.example.org)</Li>
				<Li>Report bugs or suggest improvements on [GitHub](https://github.com/sdl-project)</Li>
				<Li>Contact [support@example.org](mailto:support@example.org)</Li>
			</List>
			<P>We’re glad you’re here. Let’s build better science, together.</P>
		</section>
	</article>
</main>

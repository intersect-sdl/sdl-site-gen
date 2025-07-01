<script lang="ts">
	import '../../app.css';
	import type { PageData } from './$types';
	import { Li, List, Heading, P } from 'flowbite-svelte';
	import { MetaTags } from 'svelte-meta-tags';

	let { data }: { data: PageData } = $props();

	let title = 'Scientific Data Layer Documentation';
	let description =
		'The Scientific Data Layer (SDL) is a modular, ontology-driven platform for managing, cataloging, and publishing scientific data using FAIR principles, Linked Data standards, and microservice-based architecture.';
</script>

<MetaTags {title} {description} />

<main
	class="ml-96"
>
	<article class="prose lg:prose-xl prose-slate dark:prose-invert">
		<Heading tag="h2">Welcome to the SDL Documentation</Heading>
		<P
			>The Scientific Data Layer (SDL) provides a flexible and extensible ecosystem for managing
			scientific data using linked data principles, semantic web technologies, and modular
			microservices. This documentation is your guide to understanding, using, and extending SDL as
			a platform for FAIR data and collaborative research.</P
		>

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
			<P
				>Whether you're a researcher, data curator, developer, or administrator, this documentation
				provides targeted guidance for your role.
			</P>
		</section>
		<section>
			<Heading tag="h3">👤 User Documentation</Heading>
			<P
				>For researchers, authors, data stewards, and other users working within the SDL interface.</P
			>
			<List>
				<Li
					><a href="/docs/user/user_guide">User Guide</a>: Learn how to log in, create content, and
					navigate workspaces</Li
				>
				<Li
					><a href="/docs/user/workspaces_navigation">Workspaces & Navigation</a>: Organize your
					projects and data semantically</Li
				>
				<Li
					><a href="/docs/user/semantic_editing">Semantic Content Blocks</a>: Use and annotate typed
					blocks of content</Li
				>
				<!-- <Li><a href=/docs/user/searching>Searching and Filtering Data</a>: Find what you need across semantic layers</Li> -->
				<!-- <Li><a href=/docs/user/import-export>Importing and Exporting</a>: Work with external formats like Turtle, CSV, or JSON-LD</Li> -->
			</List>
		</section>
		<section>
			<Heading tag="h3">📦 Deployment</Heading>
			<P>For everyone...</P>
			<List>
				<Li><a href="/docs/surveys/platform_survey">Platform Survey</a>: Learn how to gather the information necessary to create a new platform</Li>
			</List>
		</section>
		<section>
			<Heading tag="h3">👨‍💻 Developer Documentation</Heading>
			<P
				>For platform engineers, backend developers, UI integrators, and data engineers contributing
				to or building on SDL.</P
			>
			<List>
				<Li
					><a href="/docs/architecture">Architecture Overview</a>: Understand the modular design and
					service boundaries</Li
				>
				<Li
					><a href="/docs/backend/architecture">Backend Architecture Overview</a>:Overview of scalable scientific data management across a system-of-systems (SoS) architecture</Li
				>
				<Li><a href="/docs/api">API Reference</a>: Endpoints for interacting with SDL services</Li>
				<Li
					><a href="/docs/ontology_integration">Ontology Integration</a>: Use, extend, and align
					domain ontologies</Li
				>
				<Li
					><a href="/docs/namespace">RDF Namespaces</a>: Overview of core and extended vocabularies</Li
				>
				<Li
					><a href="/docs/entity_overview">Semantic Classes</a>: Common resource types and how they
					shape the UI</Li
				>
			</List>
		</section>
		<section>
			<Heading tag="h3">Need Help?</Heading>
			<List>
				<Li
					>Visit the <a href="/docs/user/user_faq">FAQ</a> or
					<a href="https://community.sdl.example.org" rel="external">Community Forum</a></Li
				>
				<Li
					>Report bugs or suggest improvements on <a
						href="https://code.ornl.gov/intersect/data/acl"
						rel="external">GitLab</a
					></Li
				>
			</List>
			<P>We're glad you're here. Let's build better science, together.</P>
		</section>
	</article>
</main>

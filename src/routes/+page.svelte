<script lang="ts">
	import '../app.css';
	import { Card, Heading, Li, List, P } from 'flowbite-svelte';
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

<main class="mx-auto max-w-5xl">
	<article class="prose prose-slate dark:prose-invert max-w-none">
		<section>
			<Heading tag="h2">What is SDL?</Heading>
			<P>
				The INTERSECT Scientific Data Layer (SDL) is a system-of-systems architecture that enables
				seamless scientific data management using semantic web technologies. Built with a
				microservices approach and linked data principles, SDL empowers researchers, developers, and
				institutions to manage, explore, and interlink scientific knowledge with precision and
				purpose.
			</P>
			<section>
				<Heading tag="h3">Why Scientific Data Management Is Challenging</Heading>
				<P>
					Modern scientific research generates vast, heterogeneous, and often siloed datasets. These
					datasets vary in structure, format, and provenance, making them hard to:
				</P>
				<List tag="ul">
					<Li>Discover and access across domains</Li>
					<Li>Reuse or reproduce reliably</Li>
					<Li>Integrate into collaborative workflows</Li>
					<Li>Annotate with consistent metadata</Li>
					<Li>Track across evolving experiments or publications</Li>
				</List>
				<P
					>Traditional data repositories often fail to meet the needs of interdisciplinary teams
					working with complex data life cycles and distributed infrastructures.
				</P>
			</section>
			<section>
				<Heading tag="h3">How SDL Improves the Current Situation</Heading>
				<P>SDL introduces a semantic foundation for managing scientific data:</P>
				<List tag="ul">
					<Li><b>Linked Data</b> Every resource is URI-addressable, typed, and queryable</Li>
					<Li
						><b>Ontologies</b> SDL supports domain-specific vocabularies (e.g., DCAT, SSN, PROV, DoCO)for
						meaningful classification
					</Li>
					<Li
						><b>Modular Microservices</b> Each capability (cataloging, storage, provenance, content management)
						is handled by a dedicated service
					</Li>
					<Li>
						<b>Workspace Model</b> Researchers organize content semantically within shareable, customizable
						spaces
					</Li>
					<Li
						><b>Dynamic UI</b> Interfaces render data and metadata based on RDF types, enabling flexible,
						reusable tools
					</Li>
				</List>
				<P>These features bridge the gap between raw data and curated knowledge.</P>
			</section>
			<section>
				<Heading tag="h3">Supporting FAIR Data Principles</Heading>
				<P>SDL is designed to support the FAIR data principles:</P>
				<List tag="ul">
					<Li><b>Findable</b>: Rich metadata with persistent URIs, indexed by class and context</Li>
					<Li>
						<b>Accessible</b> Content is served through HTTP using standard RDF serializations and APIs
					</Li>
					<Li>
						<b>Interoperable</b> Data is aligned with shared ontologies and stored in machine-readable
						formats
					</Li>
					<Li>
						<b>Reusable</b> Provenance, annotations, and versioning support reproducibility and long-term
						value
					</Li>
				</List>
				<P
					>By embedding FAIR principles into the platform’s architecture, SDL enables more
					collaborative, transparent, and durable science.
				</P>
			</section>
		</section>

		<section class="grid grid-cols-1 gap-8 md:grid-cols-2">
			<Card class="px-8">
				<Heading tag="h3" class="mt-0">Frontend Overview</Heading>
				<p class="mb-0">
					The SDL frontend is a modern, workspace-driven interface built with
					<strong>SvelteKit</strong>. Inspired by tools like Notion, it supports semantic blocks,
					multiple workspaces, and dynamic UI rendering based on RDF data types. It integrates
					Storybook for component documentation and supports visual workflows and ontology-guided
					interfaces.
				</p>
			</Card>

			<Card class="px-8">
				<Heading tag="h3" class="mt-0">Backend Overview</Heading>
				<p class="mb-0">
					The backend architecture is composed of Python microservices following the Linked Data
					Platform (LDP) standard. Key services include a <strong>catalog</strong>,
					<strong>registry</strong>, <strong>repository</strong>,
					<strong>storage</strong>, and <strong>workspace service</strong>. It supports RDF,
					JSON-LD, and Turtle, and utilizes Blazegraph, MinIO, and SQL/NoSQL stores.
				</p>
			</Card>
		</section>

		<section>
			<h2>Documentation</h2>
			<div class="grid grid-cols-1 gap-8 md:grid-cols-2">
				<Card class="px-8">
					<h3 class="mt-0">For Users</h3>
					<List tag="ul" class="mb-0">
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
					</List>
				</Card>
				<Card class="px-8">
					<h3 class="mt-0">For Developers</h3>
					<List tag="ul" class="mb-0">
						<li>
							<a href="/docs/architecture" class="text-blue-600 hover:underline"
								>Architecture Overview</a
							>
						</li>
						<li>
							<a href="/docs/sdl_services" class="text-blue-600 hover:underline"
								>Architecture Services</a
							>
						</li>
						<li><a href="/docs/api" class="text-blue-600 hover:underline">API Reference</a></li>
						<li>
							<a href="/docs/ontology_integration" class="text-blue-600 hover:underline"
								>Ontology Integration</a
							>
						</li>
						<li>
							<a
								href="/storybook"
								target="_blank"
								rel="external"
								class="text-blue-600 hover:underline">Component Library (Storybook)</a
							>
						</li>
					</List>
				</Card>
			</div>
		</section>
	</article>
</main>

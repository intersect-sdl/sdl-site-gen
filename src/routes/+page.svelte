<script lang="ts">
	import '../app.css';
</script>

<main class="mx-auto max-w-5xl">
	<article class="prose prose-slate dark:prose-invert max-w-none">
		<section>
			<h2>What is SDL?</h2>
			<p>
				The INTERSECT Scientific Data Layer (SDL) is a system-of-systems architecture that enables
				seamless scientific data management using semantic web technologies. Built with a
				microservices approach and linked data principles, SDL empowers researchers, developers, and
				institutions to manage, explore, and interlink scientific knowledge with precision and
				purpose.
			</p>
			<section>
				<h3>Why Scientific Data Management Is Challenging</h3>
				<p>
					Modern scientific research generates vast, heterogeneous, and often siloed datasets. These
					datasets vary in structure, format, and provenance, making them hard to:
				</p>
				<ul>
					<li>Discover and access across domains</li>
					<li>Reuse or reproduce reliably</li>
					<li>Integrate into collaborative workflows</li>
					<li>Annotate with consistent metadata</li>
					<li>Track across evolving experiments or publications</li>
				</ul>
				<p>Traditional data repositories often fail to meet the needs of interdisciplinary teams
					working with complex data life cycles and distributed infrastructures.
				</p>
			</section>
			<section>
				<h3>How SDL Improves the Current Situation</h3>
				<p>SDL introduces a semantic foundation for managing scientific data:</p>
				<ul>
					<li><b>Linked Data</b> Every resource is URI-addressable, typed, and queryable</li>
					<li><b>Ontologies</b> SDL supports domain-specific vocabularies (e.g., DCAT, SSN, PROV, DoCO)for
						meaningful classification
					</li>
					<li><b>Modular Microservices</b> Each capability (cataloging, storage, provenance, content management)
						is handled by a dedicated service
					</li>
					<li>
						<b>Workspace Model</b> Researchers organize content semantically within shareable, customizable
						spaces
					</li>
					<li><b>Dynamic UI</b> Interfaces render data and metadata based on RDF types, enabling flexible,
						reusable tools
					</li>
				</ul>
				<p>These features bridge the gap between raw data and curated knowledge.</p>
			</section>
			<section>
				<h3>Supporting FAIR Data Principles</h3>
				<p>SDL is designed to support the FAIR data principles:</p>
				<ul>
					<li><b>Findable</b>: Rich metadata with persistent URIs, indexed by class and context</li>
					<li>
						<b>Accessible</b> Content is served through HTTP using standard RDF serializations and APIs
					</li>
					<li>
						<b>Interoperable</b> Data is aligned with shared ontologies and stored in machine-readable
						formats
					</li>
					<li>
						<b>Reusable</b> Provenance, annotations, and versioning support reproducibility and long-term
						value
					</li>
				</ul>
				<p>By embedding FAIR principles into the platform's architecture, SDL enables more
					collaborative, transparent, and durable science.
				</p>
			</section>
		</section>

		<section class="grid grid-cols-1 gap-8 md:grid-cols-2">
			<div class="px-8">
				<h3 class="mt-0">Frontend Overview</h3>
				<p class="mb-0">
					The SDL frontend is a modern, workspace-driven interface built with
					<strong>SvelteKit</strong>. Inspired by tools like Notion, it supports semantic blocks,
					multiple workspaces, and dynamic UI rendering based on RDF data types. It integrates
					Storybook for component documentation and supports visual workflows and ontology-guided
					interfaces.
				</p>
			</div>

			<div class="px-8">
				<h3 class="mt-0">Backend Overview</h3>
				<p class="mb-0">
					The backend architecture is composed of Python microservices following the Linked Data
					Platform (LDP) standard. Key services include a <strong>catalog</strong>,
					<strong>registry</strong>, <strong>repository</strong>,
					<strong>storage</strong>, and <strong>workspace service</strong>. It supports RDF,
					JSON-LD, and Turtle, and utilizes Blazegraph, MinIO, and SQL/NoSQL stores.
				</p>
			</div>
		</section>

		<section>
			<h2>Documentation</h2>
			<div class="grid grid-cols-1 gap-8 md:grid-cols-2">
				<div class="px-8">
					<h3 class="mt-0">For Users</h3>
					<ul class="mb-0">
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
				</div>
				<div class="px-8">
					<h3 class="mt-0">For Developers</h3>
					<ul class="mb-0">
						<li>
							<a href="/docs/architecture_overview" class="text-blue-600 hover:underline"
								>Architecture Overview</a
							>
						</li>
						<li>
							<a href="/docs/sdl_services" class="text-blue-600 hover:underline"
								>Architecture Services</a
							>
						</li>
						<li>
							<a href="/docs/api" class="text-blue-600 hover:underline">API Reference</a>
						</li>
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
					</ul>
				</div>
			</div>
		</section>
	</article>
</main>

<style>
</style>

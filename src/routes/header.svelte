<script lang="ts">
	import { page } from '$app/state';
	import {
		DarkMode,
		Navbar,
		NavBrand,
		NavLi,
		NavUl,
		NavHamburger,
		Dropdown,
		DropdownItem,
		DropdownDivider
	} from 'flowbite-svelte';
	import { ChevronDownOutline } from 'flowbite-svelte-icons';

	import headerBG from '$lib/assets/Hexagons.svg';

	let activeUrl = $derived(page.url.pathname);



	let headerClass =
		'z-60 sticky top-0 border-b border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-900';

	let isOpenDoc = $state(false);
	let isOpen = $state(false);

	// Close dropdowns when clicking outside or pressing Escape
	function closeDropdowns() {
		isOpenDoc = false;
		isOpen = false;
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			closeDropdowns();
		}
	}
</script>

<header class={headerClass}>
	<Navbar class="m-0 w-full p-0 sm:px-0" navContainerClass="max-w-full mx-0 flex flex-wrap lg:flex-none items-center justify-between">
		<div class="bg-header w-full">
			<NavBrand href="/" class="p-2">
				<span class="flex flex-col " >
					<h1 class="mb-2 text-2xl font-bold">Scientific Data Layer (SDL)</h1>
					<p class="text-md font-bold">
						Connecting scientific data with meaning – A flexible and semantic ecosystem for modern
						science.
					</p>
				</span>
			</NavBrand>
		</div>
		<div class="bg-nav w-full p-0">
			<NavUl
				{activeUrl}
				classes={{
					ul: 'flex flex-col lg:flex-row lg:ml-0 text-sm font-medium gap-4 p-0 m-0',
					active: 'nav-item-active',
				}}
			>
				<NavLi href="/">Home</NavLi>
				<NavLi>
					Documentation
					<ChevronDownOutline class="text-primary-800 ms-2 inline h-6 w-6" />
				</NavLi>
				<Dropdown simple class="w-44" bind:isOpen={isOpenDoc}>
					<DropdownItem href="/docs" onclick={() => (isOpenDoc = false)}>Overview</DropdownItem>
					<DropdownItem href="/docs/scientific_data" onclick={() => (isOpenDoc = false)}
						>Scientific Data</DropdownItem
					>
					<DropdownItem href="/docs/architecture_overview" onclick={() => (isOpenDoc = false)}
						>SDL Architecture</DropdownItem
					>
					<DropdownDivider />
					<DropdownItem href="/" onclick={() => (isOpenDoc = false)}
						>User Documentation</DropdownItem
					>
				</Dropdown>
				<NavLi class="lg:mb-0 lg:px-2">
					Platforms
					<ChevronDownOutline class="text-primary-800 ms-2 inline h-6 w-6 dark:text-white" />
				</NavLi>
				<Dropdown simple class="w-44" bind:isOpen>
					<DropdownItem href="/platforms" onclick={() => (isOpen = false)}>Platforms</DropdownItem>
					<DropdownItem href="/platforms/acl" onclick={() => (isOpen = false)}
						>Autonomous Chemistry Laboratory</DropdownItem
					>
					<DropdownItem href="/platforms/bessd" onclick={() => (isOpen = false)}>BESSD</DropdownItem
					>
				</Dropdown>
			</NavUl>
		</div>
	</Navbar>
</header>

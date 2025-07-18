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
	let activeUrl = $derived(page.url.pathname);

	let spanClass =
		'hidden self-center whitespace-nowrap text-2xl font-semibold text-gray-900 lg:block dark:text-white';

	let headerClass =
		'z-60 sticky top-0 border-b border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-900';

	let isOpenDoc = $state(false);
	let isOpen = $state(false);

</script>

<header class={headerClass}>
	<Navbar
		color="default"
		class="w-full px-4 py-2"
		navContainerClass="mx-0 flex w-full justify-between"
	>
		<NavBrand href="/" class="pl-0 lg:pl-0">
			<span class={spanClass}
				><h1 class="mb-2 text-4xl font-bold">Scientific Data Layer (SDL)</h1>
				<p class="text-lg font-bold">
					Connecting scientific data with meaning – A flexible and semantic ecosystem for modern
					science.
				</p>
			</span>
		</NavBrand>
		<NavHamburger class="m-0" />
		<NavUl
			{activeUrl}
			class="order-1 ml-0 w-full lg:order-none lg:block lg:w-auto"
			ulClass="flex flex-col lg:flex-row lg:ml-0 text-sm font-medium text-gray-900 dark:text-gray-300 gap-4"
		>
			<NavLi class="lg:mb-0 lg:px-2" href="/">Home</NavLi>
			<NavLi class="lg:mb-0 lg:px-2">
				Documentation
				<ChevronDownOutline class="text-primary-800 ms-2 inline h-6 w-6 dark:text-white" />
			</NavLi>
			<Dropdown simple class="w-44" bind:isOpen={isOpenDoc}>
				<DropdownItem href="/docs" onclick={() => (isOpenDoc = false)}>Overview</DropdownItem>
				<DropdownItem href="/docs/scientific_data" onclick={() => (isOpenDoc = false)}>Scientific Data</DropdownItem>
				<DropdownItem href="/docs/architecture" onclick={() => (isOpenDoc = false)}>SDL Architecture</DropdownItem>
				<DropdownDivider />
				<DropdownItem href="/" onclick={() => (isOpenDoc = false)}>User Documentation</DropdownItem>
			</Dropdown>
			<NavLi class="lg:mb-0 lg:px-2">
				Platforms
				<ChevronDownOutline class="text-primary-800 ms-2 inline h-6 w-6 dark:text-white" />
			</NavLi>
			<Dropdown simple class="w-44" bind:isOpen>
				<DropdownItem href="/platforms" onclick={() => (isOpen = false)}>Platforms</DropdownItem>
				<DropdownItem href="/platforms/acl" onclick={() => (isOpen = false)}>Autonomous Chemistry Laboratory</DropdownItem>
				<DropdownItem href="/platforms/bessd" onclick={() => (isOpen = false)}>BESSD</DropdownItem>
			</Dropdown>
		</NavUl>
	</Navbar>
</header>

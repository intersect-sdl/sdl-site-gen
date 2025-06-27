<script lang="ts">
	import { page } from '$app/state';
	import { DarkMode, Navbar, NavBrand, NavLi, NavUl, NavHamburger } from 'flowbite-svelte';
	let activeUrl = $derived(page.url.pathname);

	let spanClass =
		'hidden self-center whitespace-nowrap text-2xl font-semibold text-gray-900 lg:block dark:text-white';
</script>

<header
	class="z-60 sticky top-0 mx-auto w-full flex-none border-b border-gray-200 bg-white dark:border-gray-600 dark:bg-gray-900"
>
	<Navbar
		color="default"
		class="flex w-full items-center justify-between px-4 py-2"
		navContainerClass="m-0 flex w-full justify-between"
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
			<NavLi class="lg:mb-0 lg:px-2" href="/docs">Documentation</NavLi>
		</NavUl>
	</Navbar>
</header>

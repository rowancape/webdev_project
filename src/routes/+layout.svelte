<script>
	import '../app.css';
	import {
		PanelLeftOpen,
		PanelLeftClose,
		Menu,
		House,
		CookingPot,
		UtensilsCrossed,
		FilePlus2,
		ChevronDown
	} from 'lucide-svelte';
	import { fade, slide } from 'svelte/transition';
	import { page } from '$app/state';

	let { children } = $props();

	let isMenuOpen = $state(false);
	$inspect(isMenuOpen);
	let activeDropdown = $state('none');

	const menuItems = [
		{ isDropdown: false, icon: House, text: 'Home', href: '/' },
		{
			isDropdown: true,
			icon: CookingPot,
			text: 'Recipes',
			dropdownItems: [
				{ icon: UtensilsCrossed, text: 'Browse recipes', href: '/recipes' },
				{ icon: FilePlus2, text: 'Add recipe', href: '/recipes/new' }
			]
		}
	];

	function toggleMenu() {
		isMenuOpen = !isMenuOpen;
		activeDropdown = 'none';
	}
</script>

<header
	class="sticky top-0 left-0 z-5 h-14 w-[100dvw] bg-dark shadow-[5px_0_1.5rem] shadow-black/40 md:fixed
    {isMenuOpen ? 'shadow-none' : ''}
    transition-[box-shadow] duration-250 md:invisible"
>
	<button
		type="button"
		class="visible flex aspect-square h-full items-center justify-center rounded-br-xl shadow-black/30
      md:shadow-[5px_5px_1.5rem] {isMenuOpen
			? 'shadow-none md:shadow-none'
			: ''} bg-dark transition-[box-shadow] duration-250
      lg:shadow-none"
		onclick={toggleMenu}
	>
		{#if isMenuOpen}
			<PanelLeftClose size={20} class="hidden md:block" />
			<Menu size={20} class="block md:hidden" />
		{:else}
			<PanelLeftOpen size={20} class="hidden md:block" />
			<Menu size={20} class="block md:hidden" />
		{/if}
	</button>
	<a
		class="absolute top-[50%] left-[50%] flex h-full -translate-[50%] flex-row items-center px-4"
		href="/"
	>
		<h1>Volde</h1>
		<h1 class="text-accent">mort</h1>
	</a>
</header>

<!--Clickable overlay for closing sidebar menu-->
{#if isMenuOpen}
	<div
		class="fixed inset-0 z-4 bg-black/50"
		transition:fade={{ duration: 250 }}
		onclick={toggleMenu}
		aria-hidden="true"
	></div>
{/if}

<div class="flex flex-row">
	<nav
		class="fixed top-0 left-0 z-4 h-full w-full bg-dark md:h-[100dvh] md:w-80 lg:sticky lg:w-14
      {isMenuOpen ? 'lg:w-80' : '-translate-x-[100%] lg:translate-x-0'} shrink-0
      overflow-hidden shadow-black/40 transition-all duration-250 md:shadow-[5px_0_1.5rem]"
	>
		<a
			class="flex h-14 w-full items-center justify-center {isMenuOpen ? 'opacity-100' : 'opacity-0'}
        transition-opacity duration-300"
			href="/"
		>
			<h1>Volde</h1>
			<h1 class="text-accent">mort</h1>
		</a>

		<ul class="mx-1 flex flex-col gap-1">
			{#each menuItems as item}
				{#if !item.isDropdown}
					<li>
						<a
							href={item.href}
							class="flex h-12 items-center rounded-md transition-colors duration-200
                hover:bg-accent hover:text-dark
                {item.href === page.url.pathname ? 'bg-black/40 text-accent' : 'bg-black/20'}"
							onclick={isMenuOpen ? toggleMenu : ''}
						>
							<div class="flex aspect-square h-full items-center justify-center">
								<item.icon size={20} class="shrink-0 object-none" />
							</div>
							<span class="m-3 text-nowrap">{item.text}</span>
						</a>
					</li>
				{:else}
					<li>
						<button
							class="flex h-12 w-full cursor-pointer items-center rounded-md
                transition-colors duration-200 hover:bg-accent hover:text-dark
                {item.dropdownItems?.some((d) => d.href === page.url.pathname)
								? 'bg-black/40'
								: 'bg-black/20'}"
							type="button"
							onclick={() => {
								isMenuOpen = true;
								activeDropdown = activeDropdown === item.text ? 'none' : item.text;
							}}
						>
							<div class="flex aspect-square h-full items-center justify-center">
								<item.icon size={20} class="shrink-0 object-none" />
							</div>
							<span class="m-3 mr-auto text-nowrap">{item.text}</span>
							<div class="flex aspect-square h-full items-center justify-center self-end">
								<ChevronDown size={20} class="shrink-0 object-none" />
							</div>
						</button>
						{#if activeDropdown === item.text}
							<div class="mt-1 ml-1 flex gap-2">
								<div class="w-1 rounded-r-md bg-black/20"></div>
								<ul class="flex w-full flex-col gap-1" transition:slide={{ duration: 200 }}>
									{#each item.dropdownItems as dropdownItem}
										<li>
											<a
												href={dropdownItem.href}
												class="flex h-12 items-center rounded-md transition-colors duration-200
                          hover:bg-accent hover:text-dark
                          {dropdownItem.href === page.url.pathname
													? 'bg-black/40 text-accent'
													: 'bg-black/20'}"
												onclick={isMenuOpen ? toggleMenu : ''}
											>
												<div class="flex aspect-square h-full items-center justify-center">
													<dropdownItem.icon size={20} class="shrink-0 object-none" />
												</div>
												<span class="m-3 text-nowrap">{dropdownItem.text}</span>
											</a>
										</li>
									{/each}
								</ul>
							</div>
						{/if}
					</li>
				{/if}
			{/each}
		</ul>
	</nav>
	<div class="flex flex-1">
		{@render children?.()}
	</div>
</div>

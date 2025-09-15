<script>
	import RecipeCard from '$lib/components/RecipeCard.svelte';
  import { slugify } from '$lib/helpers/func';
  
  let { data } = $props();
</script>

<main class="w-full">
	<section
		class="mx-auto my-10 grid w-[95%] auto-rows-[300px] grid-cols-[repeat(auto-fit,_minmax(300px,_1fr))] 
      gap-4 md:gap-6 md:w-[75%]"
	>
		{#each data.recipes as recipe}
      <a href="/recipes/{slugify(recipe.name)}">
        <RecipeCard {recipe} />
      </a>
		{/each}
	</section>
</main>

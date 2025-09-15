<script>
	import { Timer, Star } from 'lucide-svelte';

	let { recipe } = $props();
</script>

<div
	class="flex h-full w-full flex-col overflow-hidden rounded-2xl bg-dark-600 shadow-[0_5px_20px] shadow-black
    transition-all hover:-translate-y-1 hover:shadow-[0_10px_25px]"
>
	<div class="flex flex-col gap-1 pt-3 pb-2 pl-4">
		<h1 class="text-2xl font-semibold">{recipe.name}</h1>
		<div class="flex flex-wrap gap-6">
			<span class="flex items-center gap-2 font-light">
				<Timer size={18} class="text-accent" />
				{recipe.time}
			</span>
			<span class="flex items-center gap-2">
				<Star size={18} class="text-accent" />
				{recipe.stars}
			</span>
		</div>
	</div>
	<div class="relative flex-grow">
		<img src={recipe.image} alt="Food" class="absolute h-full w-full object-cover object-center" />
	</div>
</div>

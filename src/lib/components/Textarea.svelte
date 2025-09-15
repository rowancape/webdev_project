<script>
	let { label, class: cls = '', id } = $props();
</script>

<div class={['relative', cls]}>
	<textarea
		{id}
		class="peer h-full w-full resize-none rounded-md border-2 border-transparent bg-black/15
    p-3 ring-1 ring-light/20 transition-colors placeholder:text-light/50 hover:border-light/10 focus:ring-accent"
	></textarea>
	<label
		for={id}
		class="absolute left-2 -translate-y-[55%] rounded-md bg-dark px-1 text-sm font-light
      text-light/70 opacity-100 transition-all duration-100 peer-focus:text-accent"
	>
		{label}
	</label>
</div>

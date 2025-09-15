<script>
	let { label, class: cls = '', id } = $props();
</script>

<div class={['relative', cls]}>
	<input
		type="text"
		{id}
		class="peer h-full w-full rounded-md border-2 border-transparent bg-black/15 ring-1
      ring-light/20 transition-colors hover:border-light/10 focus:ring-accent"
		placeholder=" "
		autocomplete="off"
	/>
	<label
		for={id}
		class="pointer-events-none absolute top-1/2 left-2 z-2 -translate-y-[50%] rounded-md bg-transparent px-1
      text-lg font-light text-light/70 transition-all duration-100 not-peer-placeholder-shown:top-0
      not-peer-placeholder-shown:-translate-y-[60%] not-peer-placeholder-shown:bg-dark not-peer-placeholder-shown:text-sm
      peer-focus:top-0 peer-focus:-translate-y-[60%] peer-focus:bg-dark
      peer-focus:text-sm peer-focus:text-accent"
	>
		{label}
	</label>
</div>

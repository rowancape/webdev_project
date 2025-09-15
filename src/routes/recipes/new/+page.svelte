<script>
	import { 
    ImageUp, 
    Link, 
    Plus, 
    Minus,
    ChevronDown,
    Trash2, 
    Upload,
    Vegan, 
    WheatOff, 
    Wine, 
    Beer, 
    Cake, 
    Dessert,
  } from 'lucide-svelte';
  import { looksLikeImageUrl, validateImageUrl } from '$lib/helpers/func';

	let ingredients = 
    $state(['', '', '', '', '', '', '', '']);
	let instructions = $state([
    { text: "", links: [] },
    { text: "", links: [] }
  ]);
  
  let is_image_link_valid = $state(null);
  let image_url = $state("");
  let image_input = $state();
  let image_focus = $state({ x: 50, y: 50 });

  function handleImgFilePick(event) {
    const file = event.target.files[0];
    if (file) {
      image_file = file;
      image_url = URL.createObjectURL(file);
      is_last_used_img_link = false;
    }
  }
  function handleImgFileDrop(event) {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file) {
      image_file = file;
      image_url = URL.createObjectURL(file);
      is_last_used_img_link = false;
    }
  }
  async function handleImgLinkInput(event) {
    event.preventDefault();
    is_image_link_valid = await validateImageUrl(event.target.value);

    if (is_image_link_valid) {
      image_url = event.target.value;
      is_last_used_img_link = true;
    }
  }

  function handleFocus(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    image_focus = {
      x: Math.max(0, ((event.clientX - rect.left) / rect.width) * 100),
      y: Math.max(0, ((event.clientY - rect.top) / rect.height) * 100)
    };
  }

  let link_width = $derived((ingredients.length * 1.75) + ((ingredients.length - 1) * 0.125));
  $inspect(link_width);

	function addIngredient() {
    if (ingredients.length < 30) {
	  	ingredients.push('');
    }
	}
	function removeIngredient(i) {
		if (ingredients.length > 2) {
			ingredients.splice(i, 1);
		}
	}

	function addInstruction() {
    if (instructions.length < 20) {
      instructions.push({text: "", links: []});
    }
	}
	function removeInstruction(i) {
		if (instructions.length > 1) {
			instructions.splice(i, 1);
		}
	}

  function handleLink(i, j) {
    if (instructions[i].links.includes(j)) {
      instructions[i].links.splice(instructions[i].links.indexOf(j), 1);
    }
    else {
      instructions[i].links.push(j);
    }
  }

  const tags = [
    { text: "Vegan", icon: Vegan },
    { text: "Gluten Free", icon: WheatOff },
    { text: "Wine", icon: Wine },
    { text: "Beer", icon: Beer },
    { text: "Cake", icon: Cake },
    { text: "Dessert", icon: Dessert }
  ];
</script>

<main class="mx-auto w-[95%] sm:w-[80%] lg:w-[75%]">
	<form method="POST" action="?/create" class="grid grid-cols-2 xl:gap-10 py-[min(3vw+1rem)] gap-x-0 gap-y-10">
		<div class="col-span-2 row-start-1 flex flex-col gap-3 lg:col-span-1">
			<label for="recipe-name" class="flex flex-col gap-1 text-xl" >
				Recipe name
				<input
					type="text"
					id="recipe-name"
					class="h-10 rounded-md bg-dark-600 focus:ring-1 focus:ring-accent
            border-3 border-transparent hover:border-dark-700 transition duration-300"
          name="name"
          autocomplete="off"
				/>
			</label>
			<label for="recipe-desc" class="flex flex-col gap-1 text-xl">
				Recipe description
				<textarea
					type="text"
					id="recipe-desc"
					class="h-21 resize-none rounded-md bg-dark-600 focus:ring-1 focus:ring-accent
            border-3 border-transparent hover:border-dark-700 transition duration-300"
          name="desc"
          autocomplete="off"
				></textarea>
			</label>
      <div class="flex flex-col gap-1">
        <span class="text-xl">Image</span>
        <div class="bg-dark-600 rounded-md p-3 flex flex-col gap-3">
          
          <div class="bg-dark-700 rounded-md flex items-center pl-3 gap-3">
            <Link />
            <input
              type="text"
              class="border-2 border-transparent bg-transparent flex-1 rounded-md ring-accent 
                hover:border-dark-800 transition-colors duration-300"
              onkeydown={(e) => { e.key === 'Enter' ? handleImgLinkInput(e) : null }}
              onchange={(e) => { handleImgLinkInput(e) }}
            >
          </div>

          <div class="rounded-md overflow-hidden cursor-crosshair relative">
            <div
              aria-hidden="true"
              class="w-full"
              onclick={(e) => { handleFocus(e) }}
            >
              <img
                src={image_url ? image_url : '/recipe-img-placeholder.jpg'}
                alt="Preview"
                class="w-full object-contain"
              >
              <div 
                class="w-4 h-4 rounded-full bg-dark-800 absolute -translate-1/2 ring-2 ring-accent"
                style="left: {image_focus.x}%; top: {image_focus.y}%;"
              ></div>
            </div>
          </div>
        </div>
      </div>
			<div class="flex flex-col gap-1">
				<span class="text-xl">Tags</span>
				<ul class="flex gap-1 flex-wrap">
          {#each tags as tag}
            <li>
              <button
                type="button"
                class="flex items-center gap-2 rounded-md bg-dark-600 p-1 px-3 hover:bg-accent hover:text-dark
                  transition-colors duration-300"
              >
                <tag.icon size={18} />
                {tag.text}
              </button>
            </li>
          {/each}
				</ul>
			</div>
		</div>


		<div class="flex flex-col gap-1 row-start-2 col-span-2 xl:col-span-1">
			<h2 class="text-xl">Ingredients</h2>
			<ol class="flex flex-col gap-1">
				{#each ingredients as ingredient, i}
					<li 
            class="flex h-10 items-center gap-0.5 group"
          >
						<label
							for={`ingredient-${i}`}
							class="flex aspect-square h-full items-center justify-center bg-dark-600 
                text-light-950 rounded-l-md"
							>{i + 1}</label
						>
						<input
							type="text"
							id={`ingredient-${i}`}
							bind:value={ingredients[i]}
							class="h-full grow bg-dark-600 focus:ring-1 focus:ring-accent z-1
                border-3 border-transparent hover:border-dark-700 transition duration-300"
							autocomplete="off"
              name="ingredients"
						/>
						<button
							type="button"
							onclick={() => removeIngredient(i)}
							class="flex aspect-square h-full items-center justify-center bg-dark-600
                transition-colors duration-300 hover:bg-accent hover:text-dark rounded-r-md"
						>
							<Trash2 size={18} />
						</button>
					</li>
				{/each}
			</ol>
			<button
				type="button"
				onclick={addIngredient}
				class="flex h-10 items-center justify-center rounded-md bg-dark-600 transition-colors duration-300
          hover:bg-accent hover:text-dark"
			>
				<Plus />
			</button>
		</div>
		<div class="flex flex-col gap-1 row-start-3 col-span-2 xl:col-span-1 xl:row-start-2">
			<h2 class="text-xl">Instructions</h2>
			<ol class="flex flex-col gap-8">
				{#each instructions as instruction, i}
					<li class="flex flex-col w-full">
            <div class="flex h-min gap-0.5">
              <textarea
                type="text"
                id={`instruction-${i}`}
                bind:value={instructions[i].text}
                autocomplete="off"
                class="scrollbar-thin h-20.75 grow resize-none rounded-tl-md z-1 bg-dark-600
                  scrollbar-thumb-dark-300 scrollbar-track-transparent focus:ring-1 focus:ring-accent
                  border-3 border-transparent hover:border-dark-700 transition duration-300"
                name="instructions"
              ></textarea>
              <div class="flex flex-col gap-0.5">
                <label
                  for={`instruction-${i}`}
                  class="flex aspect-square h-10 items-center justify-center rounded-tr-md bg-dark-600"
                >
                  {i + 1}
                </label>
                <button
                  type="button"
                  onclick={() => removeInstruction(i)}
                  class="flex aspect-square h-10 items-center justify-center rounded-br-md bg-dark-600
                    transition-colors duration-300 hover:bg-accent hover:text-dark"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
            <div 
              class="grid grid-cols-[repeat(auto-fit,_minmax(1.75rem,_1fr))] gap-0.5 mt-0.5 rounded-b-md
                overflow-hidden mr-10.5 md:grid-cols-[repeat(auto-fit,_minmax(1.25rem,_1fr))]"
              style={`max-width: ${link_width}rem`}
            >
              <div 
                class="aspect-square bg-dark-600 flex justify-center items-center
                  relative group"
              >
                <Link size={12} />
                <span
                  class="absolute text-xs whitespace-nowrap bg-dark-800 z-3 px-2 py-0.5 rounded-sm opacity-0 
                  group-hover:opacity-100 pointer-events-none transition delay-400 translate-x-full right-0"
                >
                  Link ingredients
                </span>
              </div>
              {#each ingredients as _, j}
                <button
                  type="button"
                  onclick={() => handleLink(i, j)}
                  class="text-xs hover:bg-accent hover:text-dark transition-colors duration-300 aspect-square
                    {instructions[i].links.includes(j) ? 'bg-dark-800' : 'bg-dark-600'}
                    last:rounded-br-md"
                >
                  {j + 1}
                </button>
              {/each}
              <input type="hidden" name="links" value={JSON.stringify(instruction.links)} >
            </div>
					</li>
				{/each}
			</ol>
			<button
				type="button"
				onclick={addInstruction}
				class="flex h-10 w-full items-center justify-center self-center rounded-md bg-dark-600
          transition-colors duration-300 hover:bg-accent hover:text-dark"
			>
				<Plus />
			</button>
		</div>
    <button 
      class="row-start-4 lg:row-start-3 flex justify-center items-center bg-dark-600
        rounded-md h-16 relative w-full mt-20 overflow-hidden ring-2 ring-dark-700
        group hover:-translate-y-0.5 transition duration-300"
      type="submit"
    >
      <Upload size={18} />
    </button>

    <input type="hidden" name="focus" value={image_focus} >
    {#if is_image_link_valid}
      <input type="hidden" name="img" value={image_url}>
    {/if}
	</form>
</main>

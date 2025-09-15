<script>
  let data = $state()

  
</script>

<h1>{data.recipe.name}</h1>
<h2>{data.recipe.stars}</h2>
<h2>{data.recipe.time}</h2>
<img src="{data.recipe.img}" alt="Food">
<p>{data.recipe.id}</p>
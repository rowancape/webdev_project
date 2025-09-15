import { Recipe } from "$lib/db/schemas/recipe";

export async function load() {
  try {
    const docs = await Recipe.find().lean();

    const recipes = docs.map(doc => ({
      id: doc._id.toString(),
      name: doc.name,
      stars: doc.stars,
      time: doc.time,
      image: doc.image
    }));

    return { recipes };
  } 
  catch(err) {
    console.log(err);

    return { recipes: [] }
  }
}
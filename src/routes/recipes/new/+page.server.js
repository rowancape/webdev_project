import { Recipe } from '$lib/db/schemas/recipe.js';
import fs from "fs/promises"
import path from 'path';

export const actions = {
  create: async ({ request }) => {
    try {
      const formData = await request.formData();

      for (const [key, value] of formData.entries()) {
        console.log(key, ": ", value);
      }

      const name = formData.get("name");
      const desc = formData.get("desc");

      const image = formData.get("img").trim();
      const focus = formData.get("focus");

      const ingredients = formData.getAll("ingredients");
      const instructions = formData.getAll("instructions");

      const rawLinks = formData.getAll("links");
      const links = rawLinks.map(l => JSON.parse(l));

      console.log("Ingredients: ", ingredients);
      console.log("Instructions: ", instructions);
      console.log("Links: ", links);

      const newRecipe = new Recipe({ 
        name,
        desc,
        image,
        focus,
        time: "Unknown",
        stars: "—",
        ingredients: ingredients
          .map((item) => {
            if (typeof item !== "string") return null;
            let val = item.trim();
            if (!val) return null;
            // Reject if it's only numbers
            if (/^\d+$/.test(val)) return null;
            // Reject if it's way too short or long
            if (val.length < 2) return null;
            if (val.length > 100) return null;
            // Strip multiple spaces down to one
            val = val.replace(/\s+/g, " ");

            return val;
        })
        .filter((val) => val !== null),
        instructions: instructions.map((text, idx) => ({
          text,
          links: links[idx] ?? []
        }))
      });

      await newRecipe.save();
    } 
    catch(err) {
      console.log(err);
    }
  }
}
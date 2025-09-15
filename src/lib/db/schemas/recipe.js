import { Schema, model } from "mongoose";

const InstructionSchema = new Schema({
  text: {
    type: String,
    required: true,
  },
  links: {
    type: [Number],
    default: [],
  }
});

const RecipeSchema = new Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  desc: {
    type: String,
  },
  image: {
    type: String,
    required: true,
    unique: true,
  },
  focus: {
    x: { type: Number, default: 50 },
    y: { type: Number, default: 50 }
  },
  time: {
    type: String,
    required: true,
  },
  stars: {
    type: String,
  },
  ingredients: {
    type: [String],
    required: true,
  },
  instructions: {
    type: [InstructionSchema],
    required: true,
  }
});

export const Recipe = model('Recipe', RecipeSchema);
import { useVisualStyle } from "./theme-provider.js";
import type { VisualStyle } from "./theme-provider.js";

export type VisualStyleRecipes<Recipe> = Readonly<
  Partial<Record<VisualStyle, Recipe>> & { claymorphism: Recipe }
>;

export function useVisualStyleRecipe<Recipe>(
  recipes: VisualStyleRecipes<Recipe>,
  override?: VisualStyle,
): Recipe {
  const style = useVisualStyle(override);
  return recipes[style] ?? recipes.claymorphism;
}

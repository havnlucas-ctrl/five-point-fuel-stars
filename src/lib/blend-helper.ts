import { z } from "zod";
import { catalog, combos, formatPrice, lineup } from "@/lib/products";
import { faqs } from "@/lib/faq";

export const productSlugs = catalog.map(product => product.slug);

const flavorKnowledge = lineup.map(flavor => ({
  slug: flavor.slug,
  name: flavor.name,
  moment: `${flavor.type}-Workout`,
  flavorNotes: flavor.desc,
  fruitsAndIngredients: flavor.fruits,
  functionalIngredients: flavor.fx,
  productThemes: flavor.tags,
  options: flavor.options.map(option => ({
    name: option.label,
    contents: option.detail,
    price: formatPrice(option.price),
  })),
}));

const comboKnowledge = combos.map(combo => ({
  slug: combo.slug,
  name: combo.name,
  includedFlavors: combo.pair.map(slug => lineup.find(flavor => flavor.slug === slug)?.name ?? slug),
  description: combo.desc,
  options: combo.options.map(option => ({
    name: option.label,
    contents: option.detail,
    price: formatPrice(option.price),
  })),
}));

/** Single grounded reference used by the AI helper; product facts stay in the shared catalog modules. */
export const formaProductKnowledge = {
  brand: "Forma frozen performance smoothie stars",
  individualFlavors: flavorKnowledge,
  combos: comboKnowledge,
  frequentlyAskedQuestions: faqs,
  educationalContext: "Forma is an educational student business concept. Recipes, nutrition details, ingredient claims, and health benefits are conceptual and have not been independently verified.",
};

export const helperMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().trim().min(1).max(800),
});

export const helperRequestSchema = z.object({
  message: z.string().trim().min(1, "Ask a question first.").max(500, "Keep your question under 500 characters."),
  history: z.array(helperMessageSchema).max(6).default([]),
});

const helperAnswerSchema = z.object({
  answer: z.string().trim().min(1).max(1800),
  productSlugs: z.array(z.enum(productSlugs as [string, ...string[]])).max(3),
});

export type HelperResult = z.infer<typeof helperAnswerSchema> & { error?: boolean };

/** Only catalog-approved product links can reach the visitor. */
export function parseHelperAnswer(raw: string): HelperResult {
  const parsed = helperAnswerSchema.safeParse(JSON.parse(raw));
  if (!parsed.success) throw new Error("The helper returned an invalid answer.");
  return parsed.data;
}

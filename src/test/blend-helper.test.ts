import { describe, expect, it } from "vitest";
import { formaProductKnowledge, helperRequestSchema, parseHelperAnswer } from "@/lib/blend-helper";

describe("Forma blend helper grounding", () => {
  it("keeps exact PRE and POST assignments in the AI reference", () => {
    expect(formaProductKnowledge.individualFlavors.map(flavor => [flavor.slug, flavor.moment])).toEqual([
      ["green-power", "PRE-Workout"],
      ["berry-boost", "PRE-Workout"],
      ["golden-recovery", "POST-Workout"],
      ["chocolate-strawberry", "POST-Workout"],
    ]);
  });

  it("keeps the supplied preparation amounts in the AI reference", () => {
    expect(formaProductKnowledge.frequentlyAskedQuestions[0]?.answer).toContain("8–12 oz");
    expect(formaProductKnowledge.frequentlyAskedQuestions[0]?.answer).toContain("60 seconds");
  });

  it("limits a question to 500 characters and history to six messages", () => {
    expect(helperRequestSchema.safeParse({ message: "x".repeat(501), history: [] }).success).toBe(false);
    expect(helperRequestSchema.safeParse({ message: "PRE or POST?", history: Array(7).fill({ role: "user", content: "Question" }) }).success).toBe(false);
  });

  it("accepts only catalog product slugs for visitor links", () => {
    expect(parseHelperAnswer('{"answer":"Try Green Power before activity.","productSlugs":["green-power"]}')).toEqual({
      answer: "Try Green Power before activity.",
      productSlugs: ["green-power"],
    });
    expect(() => parseHelperAnswer('{"answer":"Try this.","productSlugs":["invented-product"]}')).toThrow("invalid answer");
  });
});

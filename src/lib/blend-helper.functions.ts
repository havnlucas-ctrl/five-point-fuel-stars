import { createServerFn } from "@tanstack/react-start";
import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";
import { formaProductKnowledge, helperRequestSchema, parseHelperAnswer, productSlugs, type HelperResult } from "@/lib/blend-helper";

const unavailable: HelperResult = {
  answer: "I couldn’t check Forma’s details just now. Please try again, or browse the blends below for ingredients, pack options and preparation details.",
  productSlugs: [],
  error: true,
};

export const askBlendHelper = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => helperRequestSchema.parse(input))
  .handler(async ({ data }): Promise<HelperResult> => {
    const instructions = `You are Forma's Blends helper. Answer common pre- and post-workout smoothie questions using ONLY the supplied Forma product reference and the conversation. Do not use outside knowledge or give general nutrition, fitness, medical, dosage, allergen-safety, or health advice. Never invent ingredients, amounts, benefits, availability, shipping, or policies. If the reference does not answer the question, say that Forma's published details do not confirm it and suggest Contact Us or the FAQ. Keep answers friendly, concise, and factual: normally 2–4 sentences. When a product is relevant, include up to three exact product slugs in productSlugs so the interface can link to its existing product page; otherwise return an empty array. Do not write URLs or Markdown links in answer. PRE means before activity and POST means afterward only as described in the reference. Forma is an educational student business concept, not an independently verified nutrition product.

FORMA PRODUCT REFERENCE:
${JSON.stringify(formaProductKnowledge)}`;

    try {
      const stream = await streamResponse({
        model: "openai/gpt-6-astra",
        instructions,
        input: [
          ...data.history.map(message => ({ role: message.role, content: message.content })),
          { role: "user" as const, content: data.message },
        ],
        reasoning: { effort: "low" },
        max_output_tokens: 650,
        text: {
          verbosity: "low",
          format: {
            type: "json_schema",
            name: "forma_blend_helper_answer",
            strict: true,
            schema: {
              type: "object",
              properties: {
                answer: { type: "string" },
                productSlugs: {
                  type: "array",
                  items: { type: "string", enum: productSlugs },
                  maxItems: 3,
                },
              },
              required: ["answer", "productSlugs"],
              additionalProperties: false,
            },
          },
        },
      });

      let raw = "";
      for await (const event of stream) {
        if (event.type === "response.output_text.delta") raw += event.delta;
      }
      return parseHelperAnswer(raw);
    } catch (error) {
      if (error instanceof GatewayError) {
        console.error("Forma blend helper gateway error", { code: error.code, httpStatus: error.httpStatus, outcome: error.outcome });
      } else {
        console.error("Forma blend helper application error", error);
      }
      return unavailable;
    }
  });

import { describe, expect, it } from "vitest";
import { catalog } from "@/lib/products";
import { purchaseUrl } from "@/lib/purchase-links";

describe("External purchase destinations", () => {
  it("sends Green Power 10 Pack to the exact supplied buying page", () => {
    expect(purchaseUrl("green-power", "10-pack")).toBe("https://portal.veinternational.org/buybuttons/us0110780/btn/green-power-10-pack-01/");
  });
  it("does not send other products or packs to Green Power's buying page", () => {
    for (const product of catalog) {
      for (const option of product.options) {
        if (product.slug === "green-power" && option.id === "10-pack") continue;
        expect(purchaseUrl(product.slug, option.id)).toBeUndefined();
      }
    }
  });
});
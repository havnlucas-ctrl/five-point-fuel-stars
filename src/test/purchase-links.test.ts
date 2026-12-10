import { describe, expect, it } from "vitest";
import { catalog } from "@/lib/products";
import { purchaseUrl } from "@/lib/purchase-links";

const suppliedLinks = [
  ["green-power", "10-pack", "https://portal.veinternational.org/buybuttons/us0110780/btn/green-power-10-pack-01/"],
  ["green-power", "24-pack", "https://portal.veinternational.org/buybuttons/us0110780/btn/green-power-24-pack-02/"],
  ["berry-boost", "10-pack", "https://portal.veinternational.org/buybuttons/us0110780/btn/berry-boost-10-pack-03/"],
  ["berry-boost", "24-pack", "https://portal.veinternational.org/buybuttons/us0110780/btn/berry-boost-24-pack-04/"],
  ["chocolate-strawberry", "10-pack", "https://portal.veinternational.org/buybuttons/us0110780/btn/chocolate-strawberry-10-pack-05/"],
  ["chocolate-strawberry", "24-pack", "https://portal.veinternational.org/buybuttons/us0110780/btn/chocolate-strawberry-24-pack-06/"],
  ["golden-recovery", "10-pack", "https://portal.veinternational.org/buybuttons/us0110780/btn/golden-recovery-10-pack-07/"],
  ["golden-recovery", "24-pack", "https://portal.veinternational.org/buybuttons/us0110780/btn/golden-recovery-24-pack-08/"],
  ["green-and-gold", "24-combo", "https://portal.veinternational.org/buybuttons/us0110780/btn/green-gold-24-combo-09/"],
  ["green-and-gold", "36-combo", "https://portal.veinternational.org/buybuttons/us0110780/btn/green-gold-36-combo-10/"],
  ["green-and-gold", "6-month", "https://portal.veinternational.org/buybuttons/us0110780/btn/green-gold-6-month-plan-208-stars-11/"],
  ["green-and-gold", "12-month", "https://portal.veinternational.org/buybuttons/us0110780/btn/green-gold-12-month-plan-416-stars-12/"],
  ["berry-and-choc", "24-combo", "https://portal.veinternational.org/buybuttons/us0110780/btn/berry-chocolate-24-combo-13/"],
  ["berry-and-choc", "36-combo", "https://portal.veinternational.org/buybuttons/us0110780/btn/berry-chocolate-36-combo-14/"],
  ["berry-and-choc", "6-month", "https://portal.veinternational.org/buybuttons/us0110780/btn/berry-chocolate-6-month-plan-208-stars-15/"],
  ["berry-and-choc", "12-month", "https://portal.veinternational.org/buybuttons/us0110780/btn/berry-chocolate-12-month-plan-416-stars-16/"],
] as const;

describe("External purchase destinations", () => {
  it.each(suppliedLinks)("sends %s %s to its exact supplied buying page", (slug, optionId, url) => {
    expect(purchaseUrl(slug, optionId)).toBe(url);
  });
  it("provides a unique purchase destination for every catalog option", () => {
    const urls = catalog.flatMap(product => product.options.map(option => purchaseUrl(product.slug, option.id)));
    expect(urls).toHaveLength(16);
    expect(urls.every(url => typeof url === "string")).toBe(true);
    expect(new Set(urls).size).toBe(16);
  });
  it("does not guess destinations for unknown products or packs", () => {
    expect(purchaseUrl("unknown", "10-pack")).toBeUndefined();
    expect(purchaseUrl("green-power", "36-combo")).toBeUndefined();
  });
});

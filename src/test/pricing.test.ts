import { describe, expect, it } from "vitest";
import { cartSubtotal, findProduct } from "@/lib/products";

const price = (slug: string, opt: string) => findProduct(slug)?.options.find(o => o.id === opt)?.price;

describe("Forma pricing", () => {
  it("PRE flavors cost $49.99 / $99.99", () => {
    for (const s of ["green-power", "berry-boost"]) { expect(price(s, "10-pack")).toBe(49.99); expect(price(s, "24-pack")).toBe(99.99); }
  });
  it("POST flavors cost $54.99 / $109.99", () => {
    for (const s of ["golden-recovery", "chocolate-repair"]) { expect(price(s, "10-pack")).toBe(54.99); expect(price(s, "24-pack")).toBe(109.99); }
  });
  it("combos have correct one-time and subscription prices", () => {
    for (const s of ["green-and-gold", "berry-and-choc"]) {
      expect(price(s, "24-combo")).toBe(104.99); expect(price(s, "36-combo")).toBe(154.99);
      expect(price(s, "6-month")).toBe(800); expect(price(s, "12-month")).toBe(1500);
    }
  });
  it("subscription star counts are 208 and 416", () => {
    const p = findProduct("green-and-gold");
    expect(p?.options.find(o => o.id === "6-month")?.detail).toContain("208");
    expect(p?.options.find(o => o.id === "12-month")?.detail).toContain("416");
  });
  it("subtotal multiplies variant price by quantity", () => {
    expect(cartSubtotal({ "green-power:10-pack": 2, "berry-and-choc:6-month": 1 })).toBe(899.98);
  });
});

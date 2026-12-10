import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { catalog } from "../lib/products";

const imageNames = [
  "forma-teal-logo.png",
  "forma-white-logo.png",
  "forma-green-power-pouch-clean.png",
  "forma-berry-boost-pouch-clean.png",
  "forma-golden-recovery-pouch-clean.png",
  "forma-chocolate-repair-pouch-clean.png",
  "forma-logo.png",
  "forma-green-power.png",
  "forma-berry-boost.png",
  "forma-golden-recovery.png",
  "forma-chocolate-repair.png",
];

describe("host-independent Forma images", () => {
  it.each(imageNames)("ships %s as an actual PNG", (name) => {
    const bytes = readFileSync(resolve("public/images", name));
    expect(Array.from(bytes.subarray(0, 8))).toEqual([137, 80, 78, 71, 13, 10, 26, 10]);
  });

  it("resolves every single and combo product image to a shipped public file", () => {
    expect(catalog.length).toBe(6);
    for (const product of catalog) {
      expect(product.images.length).toBeGreaterThan(0);
      for (const image of product.images) {
        expect(image.startsWith("/images/")).toBe(true);
        expect(readFileSync(resolve("public", image.slice(1))).length).toBeGreaterThan(0);
      }
    }
  });
});
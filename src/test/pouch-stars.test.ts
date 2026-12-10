import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { starForPouch } from "../lib/pouch-stars";

describe("pouches pour only their corresponding uploaded stars", () => {
  it.each([
    ["green-power", "green-power"],
    ["berry-boost", "berry-boost"],
    ["golden-recovery", "golden-recovery"],
    ["chocolate-repair", "chocolate-strawberry"],
  ])("matches %s pouch to %s star", (pouch, star) => {
    const path = starForPouch(`/images/forma-${pouch}-pouch-clean.png`);
    expect(path).toBe(`/images/forma-${star}-star.png`);
    if (!path) throw new Error("Missing star");
    expect(Array.from(readFileSync(`public${path}`).subarray(0, 8))).toEqual([137, 80, 78, 71, 13, 10, 26, 10]);
  });
  it("never pours another flavor for an unrecognized pouch", () => {
    expect(starForPouch("/images/unknown-pouch.png")).toBeUndefined();
  });
});
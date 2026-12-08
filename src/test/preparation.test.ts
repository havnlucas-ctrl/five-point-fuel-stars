import { describe, expect, it } from "vitest";
import { preparation, storage } from "@/lib/faq";
describe("Supplied Forma preparation and storage rules", () => {
  it("uses 8 to 12 oz liquid with 10 oz for classic texture", () => {
    expect(preparation.liquidOz).toEqual({ min: 8, classic: 10, max: 12 });
  });
  it("blends for 60 seconds", () => { expect(preparation.blendSeconds).toBe(60); });
  it("stores frozen at 0°F / -18°C", () => { expect(storage.fahrenheit).toBe(0); expect(storage.celsius).toBe(-18); });
  it("keeps frozen for up to nine months", () => { expect(storage.months).toBe(9); });
});
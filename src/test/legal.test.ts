import { describe, expect, it } from "vitest";
import { legalDate, termsSections, privacySections } from "@/lib/legal";
describe("Educational website policy facts", () => {
 it("uses the supplied effective date", () => { expect(legalDate).toBe("December 10, 2026"); });
 it("does not describe an internal browser cart", () => { const section = privacySections.find(s => s.title === "How buying links work"); expect(section?.paragraphs[0]).toContain("does not keep a bag in local storage"); });
 it("keeps product claims conceptual rather than verified", () => { const section = termsSections.find(s => s.title.startsWith("3.")); expect(section?.paragraphs[0]).toContain("have not been lab-tested, finalized, or verified"); });
});

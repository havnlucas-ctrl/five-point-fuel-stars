import { describe, expect, it } from "vitest";
import { team } from "@/lib/team";

describe("team roster", () => {
  it("lists 35 people across 9 departments, each exactly once", () => {
    const names = team.flatMap(d => d.members.map(m => m.name));
    expect(team).toHaveLength(9);
    expect(names).toHaveLength(35);
    expect(new Set(names).size).toBe(35);
  });
  it("places Lucas Kislinger in Digital Media", () => {
    expect(team.find(d => d.department === "Digital Media")?.members.map(m => m.name)).toContain("Lucas Kislinger");
  });
});

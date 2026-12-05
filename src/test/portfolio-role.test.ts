import { describe, expect, it } from "vitest";

import { experience, profile } from "@/data/portfolio";

describe("portfolio positioning", () => {
  it("presents AI Engineer as the sole professional title", () => {
    expect(profile.tagline).toBe("AI Engineer");
    expect(experience.map(({ role }) => role)).not.toContain(
      "Full Stack Developer Intern",
    );
  });
});
import { describe, expect, it } from "vitest";
import { AUDIENCE_PAGES, sanitizeAudience } from "./audience-pages";

describe("sanitizeAudience", () => {
  it("keeps B2B landing path slugs", () => {
    expect(sanitizeAudience("business")).toBe("business");
    expect(sanitizeAudience("pitch")).toBe("pitch");
    expect(sanitizeAudience("sales")).toBe("sales");
    expect(sanitizeAudience("report")).toBe("report");
  });

  it("maps legacy biznes and investors", () => {
    expect(sanitizeAudience("biznes")).toBe("business");
    expect(sanitizeAudience("investors")).toBe("pitch");
  });

  it("maps school/student legacy to general", () => {
    expect(sanitizeAudience("urok")).toBe("general");
    expect(sanitizeAudience("doklad")).toBe("general");
    expect(sanitizeAudience("shkola")).toBe("general");
    expect(sanitizeAudience("studenty")).toBe("general");
    expect(sanitizeAudience("school")).toBe("general");
  });

  it("defaults unknown to general", () => {
    expect(sanitizeAudience(undefined)).toBe("general");
    expect(sanitizeAudience("nope")).toBe("general");
  });
});

describe("audience examples", () => {
  it("exposes only B2B pages with three distinct thumbs", () => {
    expect(AUDIENCE_PAGES.map((p) => p.slug)).toEqual(["business", "pitch", "sales", "report"]);
    for (const page of AUDIENCE_PAGES) {
      expect(page.examples).toHaveLength(3);
      const ids = page.examples.map((e) => e.id);
      expect(new Set(ids).size).toBe(3);
    }
  });
});

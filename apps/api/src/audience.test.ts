import { describe, expect, it } from "vitest";
import { audienceForPrompt, sanitizeAudience } from "./audience.js";

describe("sanitizeAudience", () => {
  it("keeps B2B landing path slugs", () => {
    expect(sanitizeAudience("business")).toBe("business");
    expect(sanitizeAudience("Pitch")).toBe("pitch");
    expect(sanitizeAudience("sales")).toBe("sales");
    expect(sanitizeAudience("report")).toBe("report");
    expect(sanitizeAudience("biznes")).toBe("business");
  });

  it("falls back to general (not school)", () => {
    expect(sanitizeAudience("")).toBe("general");
    expect(sanitizeAudience("hack")).toBe("general");
    expect(sanitizeAudience(null)).toBe("general");
  });

  it("maps school/student legacy to general", () => {
    expect(sanitizeAudience("school")).toBe("general");
    expect(sanitizeAudience("shkola")).toBe("general");
    expect(sanitizeAudience("urok")).toBe("general");
    expect(sanitizeAudience("studenty")).toBe("general");
  });

  it("maps investors to pitch", () => {
    expect(sanitizeAudience("investors")).toBe("pitch");
  });
});

describe("audienceForPrompt", () => {
  it("mentions entry path for B2B slugs", () => {
    expect(audienceForPrompt("business")).toMatch(/\/business/);
    expect(audienceForPrompt("pitch")).toMatch(/\/pitch/);
    expect(audienceForPrompt("sales")).toMatch(/\/sales/);
    expect(audienceForPrompt("report")).toMatch(/\/report/);
  });

  it("general does not assume school", () => {
    expect(audienceForPrompt("general")).toMatch(/не предполагай школу/i);
    expect(audienceForPrompt("")).toMatch(/не предполагай школу/i);
  });

  it("school legacy gets general business-leaning guidance", () => {
    expect(audienceForPrompt("school")).toMatch(/не предполагай школу/i);
    expect(audienceForPrompt("shkola")).not.toMatch(/\/shkola/);
  });

  it("expands pitch for investors alias", () => {
    expect(audienceForPrompt("investors")).toMatch(/питч|инвестор/i);
  });
});

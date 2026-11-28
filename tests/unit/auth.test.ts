import { describe, expect, it } from "vitest";
import { DEFAULT_AFTER_LOGIN, safeNextPath } from "@/lib/auth";

describe("safeNextPath", () => {
  it("keeps same-origin paths with query and hash", () => {
    expect(safeNextPath("/dashboard/customers")).toBe("/dashboard/customers");
    expect(safeNextPath("/dashboard/customers?status=trialing#top")).toBe("/dashboard/customers?status=trialing#top");
  });

  it("falls back for missing or relative values", () => {
    expect(safeNextPath(undefined)).toBe(DEFAULT_AFTER_LOGIN);
    expect(safeNextPath(null)).toBe(DEFAULT_AFTER_LOGIN);
    expect(safeNextPath("")).toBe(DEFAULT_AFTER_LOGIN);
    expect(safeNextPath("dashboard")).toBe(DEFAULT_AFTER_LOGIN);
  });

  it("rejects absolute and protocol-relative URLs (open redirect)", () => {
    for (const bad of [
      "https://evil.example",
      "//evil.example",
      "/\\evil.example",
      "/\t/evil.example",
      "javascript:alert(1)",
    ]) {
      expect(safeNextPath(bad)).toBe(DEFAULT_AFTER_LOGIN);
    }
  });

  it("uses the first value when the param is repeated", () => {
    expect(safeNextPath(["/dashboard/settings", "https://evil.example"])).toBe("/dashboard/settings");
  });
});

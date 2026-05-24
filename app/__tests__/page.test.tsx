import { describe, it, expect } from "vitest";

describe("Home page", () => {
  it("exists as a module", async () => {
    const mod = await import("../page");
    expect(mod.default).toBeDefined();
  });
});

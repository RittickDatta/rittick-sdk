import { expect, test } from "vitest";

test("auth entry points load in Node without requiring a DOM", async () => {
  expect(typeof document).toBe("undefined");
  await expect(import("../src/core/index.js")).resolves.toBeDefined();
  await expect(import("../src/backend/index.js")).resolves.toBeDefined();
  await expect(import("../src/frontend/index.js")).resolves.toBeDefined();
});

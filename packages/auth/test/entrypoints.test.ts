import { expect, test } from "vitest";
import { createAuthRouter } from "../src/backend/index.js";

test("auth entry points load in Node without requiring a DOM", async () => {
  expect(typeof document).toBe("undefined");
  await expect(import("../src/core/index.js")).resolves.toBeDefined();
  await expect(import("../src/backend/index.js")).resolves.toBeDefined();
  await expect(import("../src/frontend/index.js")).resolves.toBeDefined();
});

test("each auth router has an independent, initially empty middleware stack", () => {
  const first = createAuthRouter();
  const second = createAuthRouter();

  expect(first.stack).toHaveLength(0);
  first.get("/probe", (_request, response) => {
    response.sendStatus(204);
  });

  expect(first.stack).toHaveLength(1);
  expect(second.stack).toHaveLength(0);
});

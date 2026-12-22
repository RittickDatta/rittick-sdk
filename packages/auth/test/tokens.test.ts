import { afterEach, expect, test, vi } from "vitest";
import {
  calculateTokenExpiry,
  generateOpaqueToken,
  hashOpaqueToken,
  isTokenExpired,
} from "../src/core/index.js";

afterEach(() => vi.restoreAllMocks());

test("draws 32 random bytes for each canonical bearer token", () => {
  const random = vi.spyOn(globalThis.crypto, "getRandomValues");
  expect(generateOpaqueToken()).toMatch(/^[0-9a-f]{64}$/);
  expect(generateOpaqueToken()).toMatch(/^[0-9a-f]{64}$/);
  expect(random).toHaveBeenCalledTimes(2);
  for (const [bytes] of random.mock.calls) {
    expect(bytes).toBeInstanceOf(Uint8Array);
    expect(bytes?.byteLength).toBe(32);
  }
});

test("propagates randomness failures", () => {
  vi.spyOn(globalThis.crypto, "getRandomValues").mockImplementationOnce(() => {
    throw new Error("Synthetic randomness failure");
  });
  expect(generateOpaqueToken).toThrow("Synthetic randomness failure");
});

test("hashes the UTF-8 token text to the same lowercase SHA-256 digest for lookup", async () => {
  const token = "0123456789abcdef".repeat(4);
  const expected = "a8ae6e6ee929abea3afcfc5258c8ccd6f85273e0d4626d26c7279f3250f77c8e";
  await expect(hashOpaqueToken(token)).resolves.toBe(expected);
  await expect(hashOpaqueToken(token)).resolves.toBe(expected);
  await expect(hashOpaqueToken("f".repeat(64))).resolves.not.toBe(expected);
});

test.each(["123456", "a".repeat(63), "a".repeat(65), "A".repeat(64), "a".repeat(63) + "\n"])(
  "rejects malformed opaque bearer token %j without including it in the error",
  async (token) => {
    await expect(hashOpaqueToken(token)).rejects.toThrow(/^Invalid opaque token format$/);
  },
);

test("rejects non-string input without coercion", async () => {
  await expect(hashOpaqueToken(null as unknown as string)).rejects.toThrow(TypeError);
});

test("propagates digest failures", async () => {
  vi.spyOn(globalThis.crypto.subtle, "digest").mockRejectedValueOnce(
    new Error("Synthetic failure"),
  );
  await expect(hashOpaqueToken("0".repeat(64))).rejects.toThrow("Synthetic failure");
});

test("treats a token as expired at its millisecond deadline", () => {
  const expiresAt = calculateTokenExpiry(1_000, 50);
  expect(expiresAt).toBe(1_050);
  expect(isTokenExpired(expiresAt, 1_049)).toBe(false);
  expect(isTokenExpired(expiresAt, 1_050)).toBe(true);
  expect(isTokenExpired(expiresAt, 1_051)).toBe(true);
});

test.each([
  [-1, 1],
  [0, 0],
  [0, -1],
  [0, 1.5],
  [Number.MAX_SAFE_INTEGER, 1],
])("rejects invalid or overflowing deadline inputs (%s, %s)", (issuedAt, lifetimeMs) => {
  expect(() => calculateTokenExpiry(issuedAt, lifetimeMs)).toThrow(RangeError);
});

test.each([NaN, Infinity, -1, 1.5, Number.MAX_SAFE_INTEGER + 1])(
  "treats invalid timestamps as expired (%s)",
  (invalid) => {
    expect(isTokenExpired(invalid, 0)).toBe(true);
    expect(isTokenExpired(1, invalid)).toBe(true);
  },
);

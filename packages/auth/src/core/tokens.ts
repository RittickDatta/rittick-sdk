import type { RawToken, TokenDigest } from "./index.js";

const tokenBytes = 32;

export function encodeHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

/** Generate a 256-bit opaque bearer token as lowercase hexadecimal. */
export function generateOpaqueToken(): RawToken {
  return encodeHex(globalThis.crypto.getRandomValues(new Uint8Array(tokenBytes))) as RawToken;
}

/** Hash the canonical text of an opaque bearer token for storage or lookup. */
export async function hashOpaqueToken(token: string): Promise<TokenDigest> {
  if (!isOpaqueToken(token)) {
    throw new TypeError("Invalid opaque token format");
  }
  const digest = await globalThis.crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return encodeHex(new Uint8Array(digest)) as TokenDigest;
}

export function isOpaqueToken(value: unknown): value is RawToken {
  return typeof value === "string" && value.length === tokenBytes * 2 && !/[^0-9a-f]/.test(value);
}

function isTimestamp(value: number): boolean {
  return Number.isSafeInteger(value) && value >= 0;
}

/** Compute an absolute deadline from an explicit Unix millisecond timestamp. */
export function calculateTokenExpiry(issuedAt: number, lifetimeMs: number): number {
  if (!isTimestamp(issuedAt) || !Number.isSafeInteger(lifetimeMs) || lifetimeMs <= 0) {
    throw new RangeError("Invalid token issuance time or lifetime");
  }
  const expiresAt = issuedAt + lifetimeMs;
  if (!isTimestamp(expiresAt)) {
    throw new RangeError("Token deadline exceeds the supported timestamp range");
  }
  return expiresAt;
}

/** Treat the deadline as exclusive and fail closed on invalid timestamps. */
export function isTokenExpired(expiresAt: number, now: number): boolean {
  return !isTimestamp(expiresAt) || !isTimestamp(now) || now >= expiresAt;
}

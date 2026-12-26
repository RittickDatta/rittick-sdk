import * as argon2 from "@node-rs/argon2";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { createArgon2idPasswordHasher } from "../src/backend/index.js";
import type { PasswordHash } from "../src/core/index.js";

vi.mock("@node-rs/argon2", { spy: true });

const password = " synthetic 🔐 password\u0000 ";
const hasher = createArgon2idPasswordHasher();
const internalError = { ok: false, error: { code: "internal_error" } };
let storedHash: PasswordHash;

beforeAll(async () => {
  const result = await hasher.hash(password);
  if (!result.ok) throw new Error("Test Argon2id provider did not hash");
  storedHash = result.value;
});

afterEach(() => {
  vi.clearAllMocks();
});

describe("Argon2id password hasher", () => {
  it("uses the expected Argon2id profile and a fresh salt for each hash", async () => {
    const second = await hasher.hash(password);
    expect(second.ok).toBe(true);
    if (!second.ok) return;

    const [, algorithm, version, parameters, salt, tag] = storedHash.split("$");
    expect({ algorithm, version, parameters }).toEqual({
      algorithm: "argon2id",
      version: "v=19",
      parameters: "m=19456,t=2,p=1",
    });
    expect(Buffer.from(salt!, "base64")).toHaveLength(16);
    expect(Buffer.from(tag!, "base64")).toHaveLength(32);
    expect(second.value.split("$")[4]).not.toBe(salt);
    await expect(hasher.verify(password, second.value)).resolves.toEqual({ ok: true, value: true });
  });

  it("preserves password input and distinguishes mismatches from operational failures", async () => {
    await expect(hasher.verify(password, storedHash)).resolves.toEqual({ ok: true, value: true });
    await expect(hasher.verify(password.trim(), storedHash)).resolves.toEqual({
      ok: true,
      value: false,
    });
    await expect(hasher.verify(password.replace("\u0000", ""), storedHash)).resolves.toEqual({
      ok: true,
      value: false,
    });
  });

  it("rejects malformed, unsupported and excessive-cost hashes before native verification", async () => {
    for (const malformed of [
      "plaintext",
      storedHash.replace("argon2id", "argon2i"),
      storedHash.replace("v=19", "v=16"),
      storedHash.replace("m=19456", "m=2147483647"),
      storedHash.replace("t=2", "t=999"),
      storedHash.slice(0, -1) + "B",
      storedHash + "\n",
      null,
    ]) {
      await expect(hasher.verify(password, malformed as PasswordHash)).resolves.toEqual(
        internalError,
      );
    }
    expect(argon2.verify).not.toHaveBeenCalled();
  });

  it("rejects ill-formed Unicode and non-string password inputs", async () => {
    for (const malformed of ["\uD800", null]) {
      await expect(hasher.hash(malformed as string)).resolves.toEqual(internalError);
      await expect(hasher.verify(malformed as string, storedHash)).resolves.toEqual(internalError);
    }
  });

  it("returns typed errors without leaking provider diagnostics", async () => {
    vi.mocked(argon2.hash).mockRejectedValueOnce(new Error("sensitive hash diagnostics"));
    vi.mocked(argon2.verify).mockRejectedValueOnce(new Error("sensitive verify diagnostics"));
    await expect(hasher.hash(password)).resolves.toEqual(internalError);
    await expect(hasher.verify(password, storedHash)).resolves.toEqual(internalError);
  });
});

import { beforeAll, expect, test, vi } from "vitest";
import {
  issueOtpChallenge,
  validateOtpChallenge,
  type AuthRealmId,
  type OtpBinding,
  type OtpChallengeState,
  type OtpDigestKey,
  type TokenId,
  type UserId,
} from "../src/core/index.js";

const now = 1_000;
const binding: OtpBinding = {
  realmId: "example-realm" as AuthRealmId,
  tokenId: "example-challenge" as TokenId,
  purpose: "email-verification",
  identifier: { kind: "email", normalizedValue: "person@example.test" },
  userId: "pending-user" as UserId,
  subjectOperationId: "pending-registration",
};

const hmac = { name: "HMAC", hash: "SHA-256", length: 256 };
let oldKey: OtpDigestKey;
let rotatedKey: OtpDigestKey;
let issued: Awaited<ReturnType<typeof issueOtpChallenge>>;

beforeAll(async () => {
  oldKey = { id: "v1", key: await crypto.subtle.generateKey(hmac, false, ["sign", "verify"]) };
  rotatedKey = { id: "v2", key: await crypto.subtle.generateKey(hmac, false, ["sign", "verify"]) };
  issued = await issueOtpChallenge(binding, oldKey, now);
});

test("rejects out-of-range random samples and preserves leading zeroes", async () => {
  const values = [0xffff_ffff, 42];
  const random = vi.spyOn(crypto, "getRandomValues").mockImplementation((buffer) => {
    (buffer as Uint32Array)[0] = values.shift()!;
    return buffer;
  });
  try {
    const result = await issueOtpChallenge(binding, oldKey, now);
    expect(random).toHaveBeenCalledTimes(2);
    expect(result.code).toBe("000042");
    expect(result.challenge).toEqual({
      keyId: "v1",
      tokenDigest: expect.stringMatching(/^[a-f0-9]{64}$/u),
      createdAt: now,
      expiresAt: now + 300_000,
      failedAttempts: 0,
      consumedAt: null,
      invalidatedAt: null,
    });
    await expect(
      validateOtpChallenge("000042", binding, result.challenge, oldKey, now),
    ).resolves.toBe(true);
  } finally {
    random.mockRestore();
  }
});

test("allows the fifth attempt, supports selecting an old key, and rejects key mismatches", async () => {
  const { code, challenge } = issued;
  await expect(
    validateOtpChallenge(code, binding, { ...challenge, failedAttempts: 4 }, oldKey, now),
  ).resolves.toBe(true);
  await expect(validateOtpChallenge(code, binding, challenge, rotatedKey, now)).resolves.toBe(
    false,
  );
  await expect(
    validateOtpChallenge(code, binding, challenge, { ...rotatedKey, id: oldKey.id }, now),
  ).resolves.toBe(false);
  await expect(
    validateOtpChallenge(
      code,
      binding,
      { ...challenge, keyId: "v2" },
      { ...oldKey, id: "v2" },
      now,
    ),
  ).resolves.toBe(false);
});

test.each([
  { realmId: "another-realm" as AuthRealmId },
  { tokenId: "another-challenge" as TokenId },
  { purpose: "password-reset" },
  { identifier: { kind: "email", normalizedValue: "other@example.test" } },
  { identifier: { kind: "phone", normalizedValue: "person@example.test" } },
  { userId: "another-user" as UserId },
  { subjectOperationId: "another-registration" },
  { subjectOperationId: "" },
  { userId: "" as UserId },
] satisfies Partial<OtpBinding>[])("rejects changed binding %o", async (change) => {
  await expect(
    validateOtpChallenge(issued.code, { ...binding, ...change }, issued.challenge, oldKey, now),
  ).resolves.toBe(false);
});

test("supports a pending operation without an assigned user", async () => {
  const { userId, ...pending } = binding;
  expect(userId).toBeDefined();
  const { code, challenge } = await issueOtpChallenge(pending, rotatedKey, now);
  await expect(validateOtpChallenge(code, pending, challenge, rotatedKey, now)).resolves.toBe(true);
  await expect(validateOtpChallenge(code, binding, challenge, rotatedKey, now)).resolves.toBe(
    false,
  );
});

test.each([
  { createdAt: -1 },
  { createdAt: 0.5 },
  { expiresAt: now + 300_001 },
  { expiresAt: Number.NaN },
  { consumedAt: now },
  { invalidatedAt: now },
  { failedAttempts: 5 },
  { failedAttempts: -1 },
  { failedAttempts: 0.5 },
  { tokenDigest: "x".repeat(64) as OtpChallengeState["tokenDigest"] },
  { tokenDigest: "short" as OtpChallengeState["tokenDigest"] },
] satisfies Partial<OtpChallengeState>[])(
  "rejects invalid or terminal state %o",
  async (change) => {
    await expect(
      validateOtpChallenge(issued.code, binding, { ...issued.challenge, ...change }, oldKey, now),
    ).resolves.toBe(false);
  },
);

test("enforces the issuance window and binds the issuance time", async () => {
  const { code, challenge } = issued;
  await expect(validateOtpChallenge(code, binding, challenge, oldKey, now - 1)).resolves.toBe(
    false,
  );
  await expect(validateOtpChallenge(code, binding, challenge, oldKey, now + 299_999)).resolves.toBe(
    true,
  );
  await expect(validateOtpChallenge(code, binding, challenge, oldKey, now + 300_000)).resolves.toBe(
    false,
  );
  await expect(
    validateOtpChallenge(
      code,
      binding,
      { ...challenge, createdAt: now + 1, expiresAt: now + 300_001 },
      oldKey,
      now + 1,
    ),
  ).resolves.toBe(false);
});

test("rejects incorrect or malformed input", async () => {
  const { code, challenge } = issued;
  const wrong = code === "000000" ? "000001" : "000000";
  for (const input of [wrong, 123456, "１２３４５６", "123456\n", "12345"]) {
    await expect(validateOtpChallenge(input, binding, challenge, oldKey, now)).resolves.toBe(false);
  }
});

test("rejects invalid issuance time, binding and key configuration", async () => {
  await expect(issueOtpChallenge(binding, oldKey, Number.MAX_SAFE_INTEGER)).rejects.toThrow(
    RangeError,
  );
  await expect(issueOtpChallenge({ ...binding, purpose: "" }, oldKey, now)).rejects.toThrow(
    TypeError,
  );
  const weak = await crypto.subtle.generateKey({ ...hmac, length: 128 }, false, ["sign"]);
  const wrongHash = await crypto.subtle.generateKey({ ...hmac, hash: "SHA-384" }, false, ["sign"]);
  const otherAlgorithm = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, [
    "encrypt",
  ]);
  for (const key of [weak, wrongHash, otherAlgorithm]) {
    await expect(issueOtpChallenge(binding, { id: "test", key }, now)).rejects.toThrow(TypeError);
  }
});

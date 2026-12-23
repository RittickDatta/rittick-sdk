import type { AuthRealmId, ChallengeAttempt, SingleUseToken, UserId } from "./index.js";
import { calculateTokenExpiry, encodeHex, isTokenExpired } from "./tokens.js";
import { otpInputSchema } from "./validation.js";

const otpValues = 1_000_000;
const lifetimeMs = 5 * 60 * 1000;
const maxFailedAttempts = 5;

export interface OtpBinding extends Pick<
  ChallengeAttempt,
  "tokenId" | "purpose" | "identifier" | "subjectOperationId"
> {
  readonly realmId: AuthRealmId;
  readonly userId?: UserId;
}

/** The application keeps the versioned Web Crypto key outside challenge storage. */
export interface OtpDigestKey {
  readonly id: string;
  readonly key: CryptoKey;
}

export interface OtpChallengeState extends Omit<
  SingleUseToken<string>,
  "tokenId" | "realmId" | "purpose"
> {
  readonly keyId: string;
  readonly failedAttempts: number;
}

function boundMessage(
  binding: OtpBinding,
  keyId: string,
  createdAt: number,
  code: string,
): Uint8Array<ArrayBuffer> | null {
  const { realmId, tokenId, purpose, identifier, userId, subjectOperationId } = binding;
  if (
    (identifier.kind !== "email" && identifier.kind !== "phone") ||
    ![realmId, tokenId, purpose, identifier.normalizedValue, subjectOperationId, keyId].every(
      (value) => typeof value === "string" && value.length > 0,
    ) ||
    (userId !== undefined && (typeof userId !== "string" || userId.length === 0))
  ) {
    return null;
  }
  return new TextEncoder().encode(
    JSON.stringify([
      "rittick-auth-otp-v1",
      keyId,
      realmId,
      tokenId,
      purpose,
      identifier.kind,
      identifier.normalizedValue,
      userId ?? null,
      subjectOperationId,
      createdAt,
      code,
    ]),
  );
}

function requireOtpKey({ key }: OtpDigestKey): void {
  const algorithm = key.algorithm as HmacKeyAlgorithm;
  if (
    key.type !== "secret" ||
    algorithm.name !== "HMAC" ||
    algorithm.hash.name !== "SHA-256" ||
    algorithm.length < 256
  ) {
    throw new TypeError("OTP requires an HMAC-SHA-256 key of at least 256 bits");
  }
}

/** Separate the delivery code from the state that may be persisted. */
export async function issueOtpChallenge(
  binding: OtpBinding,
  digestKey: OtpDigestKey,
  now: number,
): Promise<{ readonly code: string; readonly challenge: OtpChallengeState }> {
  const expiresAt = calculateTokenExpiry(now, lifetimeMs);
  requireOtpKey(digestKey);
  // Reject the partial range so that each six-digit value is equally likely.
  const randomLimit = Math.floor(2 ** 32 / otpValues) * otpValues;
  const sample = new Uint32Array(1);
  do {
    globalThis.crypto.getRandomValues(sample);
  } while (sample[0]! >= randomLimit);
  const code = String(sample[0]! % otpValues).padStart(6, "0");
  const keyId = digestKey.id;
  const message = boundMessage(binding, keyId, now, code);
  if (!message) throw new TypeError("Invalid OTP challenge binding");
  const signature = await globalThis.crypto.subtle.sign("HMAC", digestKey.key, message);
  return {
    code,
    challenge: {
      keyId,
      tokenDigest: encodeHex(new Uint8Array(signature)) as OtpChallengeState["tokenDigest"],
      createdAt: now,
      expiresAt,
      failedAttempts: 0,
      consumedAt: null,
      invalidatedAt: null,
    },
  };
}

/** Check a challenge snapshot. The workflow must consume or count the attempt atomically. */
export async function validateOtpChallenge(
  input: unknown,
  expectedBinding: OtpBinding,
  challenge: OtpChallengeState,
  digestKey: OtpDigestKey,
  now: number,
): Promise<boolean> {
  const code = otpInputSchema.parse(input);
  if (
    !code.ok ||
    challenge.keyId !== digestKey.id ||
    challenge.consumedAt !== null ||
    challenge.invalidatedAt !== null ||
    !Number.isSafeInteger(challenge.failedAttempts) ||
    challenge.failedAttempts < 0 ||
    challenge.failedAttempts >= maxFailedAttempts ||
    isTokenExpired(challenge.expiresAt, now) ||
    !Number.isSafeInteger(challenge.createdAt) ||
    challenge.createdAt < 0 ||
    now < challenge.createdAt ||
    challenge.expiresAt - challenge.createdAt !== lifetimeMs
  ) {
    return false;
  }

  const digest = challenge.tokenDigest;
  if (typeof digest !== "string" || digest.length !== 64 || /[^0-9a-f]/u.test(digest)) {
    return false;
  }
  const message = boundMessage(expectedBinding, challenge.keyId, challenge.createdAt, code.value);
  if (!message) return false;

  requireOtpKey(digestKey);
  const signature = Uint8Array.from(digest.match(/../gu)!, (byte) => Number.parseInt(byte, 16));
  return globalThis.crypto.subtle.verify("HMAC", digestKey.key, signature, message);
}

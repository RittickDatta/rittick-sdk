import {
  normalizeEmailIdentity,
  normalizePhoneIdentity,
  passwordInputSchema,
  type AuthRealmId,
  type AuthResult,
  type NormalizedIdentity,
  type PasswordHash,
  type PasswordLoginRecord,
  type UserId,
} from "../core/index.js";
import type { AuthBackend } from "./backend.js";

export interface PasswordLoginContext {
  readonly realmId: AuthRealmId;
  readonly phoneRegion?: Parameters<typeof normalizePhoneIdentity>[1];
  /** A precomputed hash of an unrelated random password using the same hasher profile. */
  readonly dummyPasswordHash: PasswordHash;
  /** Enforce the host's pre-authentication origin, CSRF and abuse controls. */
  readonly authorize: (identifier: Readonly<NormalizedIdentity>) => Promise<"allow" | "deny">;
}

/** A server-side first-factor result for the calling authentication workflow. */
export interface VerifiedPasswordLogin {
  readonly realmId: AuthRealmId;
  readonly userId: UserId;
}

export type PasswordLoginResult = AuthResult<
  VerifiedPasswordLogin,
  "invalid_input" | "authentication_failed" | "unavailable"
>;

function failure(code: "invalid_input" | "authentication_failed" | "unavailable") {
  return { ok: false, error: { code } } as const;
}

function eligible(record: PasswordLoginRecord, realmId: AuthRealmId, key: NormalizedIdentity) {
  const { account, identity, credential } = record;
  return (
    account.status === "active" &&
    account.realmId === realmId &&
    identity.realmId === realmId &&
    credential?.realmId === realmId &&
    identity.userId === account.userId &&
    credential.userId === account.userId &&
    identity.kind === key.kind &&
    identity.normalizedValue === key.normalizedValue &&
    identity.verification.status === "verified"
  );
}

/** Verify a password first factor from a trusted server handler. */
export async function verifyPasswordLogin(
  backend: AuthBackend,
  context: PasswordLoginContext,
  input: unknown,
): Promise<PasswordLoginResult> {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return failure("invalid_input");
  }
  const email = Object.getOwnPropertyDescriptor(input, "email");
  const phone = Object.getOwnPropertyDescriptor(input, "phone");
  if (Boolean(email) === Boolean(phone)) return failure("invalid_input");

  const identity = email
    ? normalizeEmailIdentity(email.value)
    : normalizePhoneIdentity(phone?.value, context.phoneRegion);
  if (!identity.ok) return identity;
  const password = passwordInputSchema.parse(
    Object.getOwnPropertyDescriptor(input, "password")?.value,
  );
  if (!password.ok) return password;

  const { realmId, authorize, dummyPasswordHash } = context;
  if (typeof dummyPasswordHash !== "string" || dummyPasswordHash.length === 0) {
    return failure("unavailable");
  }
  const { persistence, passwordHasher } = backend.dependencies;
  const key = Object.freeze(identity.value);
  try {
    if ((await authorize(key)) !== "allow") return failure("authentication_failed");

    const repository = persistence.repositoriesFor(realmId);
    const lookup = await repository.findPasswordLogin?.({
      kind: key.kind,
      normalizedValue: key.normalizedValue,
    });
    if (lookup?.ok !== true) return failure("unavailable");

    const record = lookup.value;
    const credential = record && eligible(record, realmId, key) ? record.credential : null;
    if (credential && credential.passwordHash !== dummyPasswordHash) {
      const { userId, passwordHash } = credential;
      const verified = await passwordHasher.verify(password.value, passwordHash);
      if (verified.ok) {
        return verified.value === true
          ? { ok: true, value: { realmId, userId } }
          : failure("authentication_failed");
      }
    }

    // Run comparable password verification for absent or unusable credentials.
    // A match against the dummy hash can never authenticate a caller.
    const dummy = await passwordHasher.verify(password.value, dummyPasswordHash);
    return failure(dummy.ok ? "authentication_failed" : "unavailable");
  } catch {
    return failure("unavailable");
  }
}

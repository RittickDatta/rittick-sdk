import { randomUUID } from "node:crypto";
import {
  normalizeEmailIdentity,
  normalizePhoneIdentity,
  passwordInputSchema,
  registrationIdentifiersSchema,
  type AuthRealmId,
  type AuthResult,
  type NormalizedIdentity,
  type UserId,
} from "../core/index.js";
import type { AuthBackend } from "./backend.js";

const pendingLifetimeMs = 24 * 60 * 60 * 1000;

export interface RegistrationContext {
  readonly realmId: AuthRealmId;
  /** Server-generated ID stable across retries of the same operation. */
  readonly operationId: string;
  readonly phoneRegion?: Parameters<typeof normalizePhoneIdentity>[1];
  /** Apply trusted origin, shared rate-limit and configured CAPTCHA controls. */
  readonly authorize: (identifiers: readonly NormalizedIdentity[]) => Promise<"allow" | "deny">;
}

export type RegistrationResult = AuthResult<void, "invalid_input" | "forbidden" | "unavailable">;

/** Start a pending registration from a server handler with trusted admission controls. */
export async function registerAccount(
  backend: AuthBackend,
  context: RegistrationContext,
  input: unknown,
): Promise<RegistrationResult> {
  const parsed = registrationIdentifiersSchema(backend.config.policy.registrationMode).parse(input);
  if (!parsed.ok) return parsed;

  const password = passwordInputSchema.parse(
    Object.getOwnPropertyDescriptor(input, "password")?.value,
  );
  if (!password.ok) return password;

  const identifiers: NormalizedIdentity[] = [];
  if (parsed.value.email !== undefined) {
    const email = normalizeEmailIdentity(parsed.value.email);
    if (!email.ok) return email;
    identifiers.push(Object.freeze(email.value));
  }
  if (parsed.value.phone !== undefined) {
    const phone = normalizePhoneIdentity(parsed.value.phone, context.phoneRegion);
    if (!phone.ok) return phone;
    identifiers.push(Object.freeze(phone.value));
  }

  const { realmId, operationId, authorize } = context;
  const { persistence, passwordHasher } = backend.dependencies;
  try {
    if ((await authorize(Object.freeze(identifiers))) !== "allow") {
      return { ok: false, error: { code: "forbidden" } };
    }

    const passwordHash = await passwordHasher.hash(password.value);
    if (
      passwordHash.ok &&
      typeof passwordHash.value === "string" &&
      passwordHash.value.length > 0
    ) {
      const createdAt = Date.now();
      const result = await persistence.transaction(
        { realmId, operationId },
        async ({ commands }) =>
          commands.createPendingRegistration
            ? commands.createPendingRegistration({
                userId: randomUUID() as UserId,
                identifiers,
                passwordHash: passwordHash.value,
                createdAt,
                expiresAt: createdAt + pendingLifetimeMs,
              })
            : { ok: false, error: { code: "unsupported_deployment" } },
      );
      if (result.ok === true) return { ok: true, value: undefined };
    }
  } catch {
    // Provider failures may contain sensitive data. Return a generic outcome.
  }
  return { ok: false, error: { code: "unavailable" } };
}

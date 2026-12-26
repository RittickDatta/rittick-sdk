import { randomUUID } from "node:crypto";
import {
  calculateSessionDeadlines,
  generateOpaqueToken,
  hashOpaqueToken,
  isSessionTimeValid,
  type AuthRealmId,
  type AuthResult,
  type AuthTransaction,
  type RawToken,
  type SessionId,
  type SessionMetadata,
  type UserId,
} from "../core/index.js";
import type { AuthBackend } from "./backend.js";

export interface SessionAuthorization {
  readonly realmId: AuthRealmId;
  readonly userId: UserId;
  readonly authorizationVersion: number;
}

export interface SessionCreationContext {
  readonly realmId: AuthRealmId;
  /** Server-generated ID for this logical issuance. */
  readonly operationId: string;
  readonly rememberMe?: boolean;
  /**
   * Revalidate completed authentication, required factors and the current
   * authorization version using the session transaction. Return null on denial.
   */
  readonly authorize: (transaction: AuthTransaction) => Promise<SessionAuthorization | null>;
}

export interface CreatedSession {
  /** Bearer secret for server-side cookie handling. Keep it out of logs and storage. */
  readonly token: RawToken;
  readonly metadata: SessionMetadata;
  /** Present when issuance opted into the configured persistent session lifetime. */
  readonly rememberMe?: true;
}

export type SessionCreationResult = AuthResult<
  CreatedSession,
  "invalid_input" | "authentication_failed" | "unavailable"
>;

function failure(code: "invalid_input" | "authentication_failed" | "unavailable") {
  return { ok: false, error: { code } } as const;
}

/** Issue a fresh opaque token after durable persistence succeeds. */
export async function createAuthenticatedSession(
  backend: AuthBackend,
  context: SessionCreationContext,
): Promise<SessionCreationResult> {
  const policy = backend.config.policy;
  const { realmId, operationId, authorize, rememberMe = false } = context;
  if (typeof rememberMe !== "boolean" || (rememberMe && policy.rememberMeTimeoutMs === null)) {
    return failure("invalid_input");
  }

  try {
    const token = generateOpaqueToken();
    const tokenHash = await hashOpaqueToken(token);
    const sessionId = randomUUID() as SessionId;
    const now = Date.now();
    const metadata: SessionMetadata = Object.freeze({
      sessionId,
      createdAt: now,
      lastSeenAt: now,
      revokedAt: null,
      ...calculateSessionDeadlines(policy, now, rememberMe),
    });

    const result = await backend.dependencies.persistence.transaction<SessionId | null>(
      { realmId, operationId },
      async (transaction) => {
        const authorized = await authorize(transaction);
        if (authorized?.realmId !== realmId) return { ok: true, value: null };

        const { userId, authorizationVersion } = authorized;
        if (!Number.isSafeInteger(authorizationVersion) || authorizationVersion < 0) {
          return { ok: true, value: null };
        }

        const account = await transaction.repositories.findUser(userId);
        if (!account.ok) return account;
        if (
          account.value?.realmId !== realmId ||
          account.value.userId !== userId ||
          account.value.status !== "active" ||
          !isSessionTimeValid(metadata, Date.now())
        ) {
          return { ok: true, value: null };
        }

        const saved = await transaction.commands.createSession({
          ...metadata,
          userId,
          tokenHash,
          authorizationVersion,
        });
        return saved.ok ? { ok: true, value: sessionId } : saved;
      },
    );

    if (!result.ok) return failure("unavailable");
    if (result.value === null) return failure("authentication_failed");
    if (result.value !== sessionId || !isSessionTimeValid(metadata, Date.now())) {
      return failure("unavailable");
    }
    return { ok: true, value: { token, metadata, ...(rememberMe && { rememberMe: true }) } };
  } catch {
    return failure("unavailable");
  }
}

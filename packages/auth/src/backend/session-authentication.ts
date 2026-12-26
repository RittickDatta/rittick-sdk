import { randomUUID, timingSafeEqual } from "node:crypto";
import type { Request, RequestHandler } from "express";
import {
  hashOpaqueToken,
  isSessionTimeValid,
  type AuthRealmId,
  type AuthResult,
  type AuthTransaction,
  type PersistenceResult,
  type SessionMetadata,
  type TokenDigest,
  type UserId,
} from "../core/index.js";
import { isOpaqueToken } from "../core/tokens.js";
import type { AuthBackend } from "./backend.js";
import { clearSessionCookie, readSessionCookie } from "./session-cookie.js";
import type { SessionAuthorization } from "./session.js";

export interface AuthenticatedSession extends SessionAuthorization {
  readonly metadata: SessionMetadata;
}

export interface SessionAuthenticationContext {
  readonly realmId: AuthRealmId;
  /** Read the user's current authorization version from the same realm and transaction. */
  readonly readAuthorizationVersion: (
    transaction: AuthTransaction,
    userId: UserId,
  ) => Promise<number | null>;
}

export type SessionAuthenticationResult = AuthResult<
  AuthenticatedSession,
  "authentication_failed" | "unavailable"
>;

export interface SessionMiddlewareOptions {
  /** Resolve the realm from trusted application routing or configuration. */
  readonly resolveRealm: (request: Request) => AuthRealmId | Promise<AuthRealmId>;
  readonly readAuthorizationVersion: SessionAuthenticationContext["readAuthorizationVersion"];
}

function failure(code: "authentication_failed" | "unavailable") {
  return { ok: false, error: { code } } as const;
}

/** Read current authority within the caller's transaction. */
export async function readCurrentSession(
  transaction: AuthTransaction,
  tokenHash: TokenDigest,
  { realmId, readAuthorizationVersion }: SessionAuthenticationContext,
): Promise<PersistenceResult<AuthenticatedSession | null>> {
  const { repositories } = transaction;
  const lookup = await repositories.findSessionByTokenHash(tokenHash);
  if (!lookup.ok) return lookup;

  const session = lookup.value;
  if (
    session?.realmId !== realmId ||
    !isOpaqueToken(session.tokenHash) ||
    !timingSafeEqual(Buffer.from(session.tokenHash, "hex"), Buffer.from(tokenHash, "hex")) ||
    !Number.isSafeInteger(session.authorizationVersion) ||
    session.authorizationVersion < 0 ||
    !isSessionTimeValid(session, Date.now())
  ) {
    return { ok: true, value: null };
  }

  const { userId, authorizationVersion } = session;
  const account = await repositories.findUser(userId);
  if (!account.ok) return account;
  if (
    account.value?.realmId !== realmId ||
    account.value.userId !== userId ||
    account.value.status !== "active" ||
    (await readAuthorizationVersion(transaction, userId)) !== authorizationVersion
  ) {
    return { ok: true, value: null };
  }

  const { sessionId, createdAt, lastSeenAt, idleExpiresAt, absoluteExpiresAt, revokedAt } = session;
  const metadata = Object.freeze({
    sessionId,
    createdAt,
    lastSeenAt,
    idleExpiresAt,
    absoluteExpiresAt,
    revokedAt,
  });
  return {
    ok: true,
    value: Object.freeze({ realmId, userId, authorizationVersion, metadata }),
  };
}

/** Check the current session and account without changing either record. */
export async function retrieveAuthenticatedSession(
  backend: AuthBackend,
  token: string | undefined,
  context: SessionAuthenticationContext,
): Promise<SessionAuthenticationResult> {
  if (!isOpaqueToken(token)) return failure("authentication_failed");

  const { realmId } = context;
  try {
    const tokenHash = await hashOpaqueToken(token);
    const result = await backend.dependencies.persistence.transaction<AuthenticatedSession | null>(
      { realmId, operationId: randomUUID() },
      async (transaction) => {
        return readCurrentSession(transaction, tokenHash, context);
      },
    );
    if (!result.ok) return failure("unavailable");
    if (result.value === null || !isSessionTimeValid(result.value.metadata, Date.now())) {
      return failure("authentication_failed");
    }
    return { ok: true, value: result.value };
  } catch {
    return failure("unavailable");
  }
}

/** Require a current cookie session and expose its safe context in res.locals.authSession. */
export function requireAuthenticatedSession(
  backend: AuthBackend,
  options: SessionMiddlewareOptions,
): RequestHandler {
  return async (request, response, next) => {
    delete response.locals.authSession;
    response.set("Cache-Control", "no-store");
    const token = readSessionCookie(request, backend.config);
    if (token === undefined) {
      response.status(401).end();
      return;
    }

    let result: SessionAuthenticationResult;
    try {
      result = await retrieveAuthenticatedSession(backend, token, {
        realmId: await options.resolveRealm(request),
        readAuthorizationVersion: options.readAuthorizationVersion,
      });
    } catch {
      response.status(503).end();
      return;
    }

    if (!result.ok) {
      if (result.error.code === "unavailable") {
        response.status(503).end();
        return;
      }
      clearSessionCookie(response, backend.config);
      response.status(401).end();
      return;
    }

    response.locals.authSession = result.value;
    next();
  };
}

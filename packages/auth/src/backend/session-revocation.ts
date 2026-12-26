import { randomUUID } from "node:crypto";
import type { Request, RequestHandler } from "express";
import {
  hashOpaqueToken,
  isSessionTimeValid,
  type AuthResult,
  type SessionId,
} from "../core/index.js";
import { isOpaqueToken } from "../core/tokens.js";
import type { AuthBackend } from "./backend.js";
import {
  readCurrentSession,
  type AuthenticatedSession,
  type SessionAuthenticationContext,
  type SessionMiddlewareOptions,
} from "./session-authentication.js";
import { clearSessionCookie, readSessionCookie } from "./session-cookie.js";

export type SessionRevocationTarget =
  { readonly kind: "current" | "all" } | { readonly kind: "device"; readonly sessionId: SessionId };

export interface SessionRevocationContext extends SessionAuthenticationContext {
  /** Server-generated identifier for reconciling the logical operation. */
  readonly operationId: string;
  /** Check request-specific authority without external side effects. */
  readonly authorizeRequest: (session: AuthenticatedSession) => boolean | Promise<boolean>;
}

type RevocationDenial = "authentication_failed" | "forbidden";
export type SessionRevocationResult = AuthResult<void, RevocationDenial | "unavailable">;

export interface LogoutHandlerOptions extends SessionMiddlewareOptions {
  /**
   * Validate the trusted Origin and a session-bound CSRF proof for this POST.
   * This callback runs inside the transaction and must have no external side effects.
   */
  readonly authorizeRequest: (
    request: Request,
    session: AuthenticatedSession,
  ) => boolean | Promise<boolean>;
}

function failure(code: RevocationDenial | "unavailable") {
  return { ok: false, error: { code } } as const;
}

/** Revoke sessions owned by the currently authenticated account. */
export async function revokeAuthenticatedSessions(
  backend: AuthBackend,
  token: string | undefined,
  context: SessionRevocationContext,
  target: SessionRevocationTarget,
): Promise<SessionRevocationResult> {
  if (!isOpaqueToken(token)) return failure("authentication_failed");

  const { realmId, operationId, authorizeRequest } = context;
  const { kind } = target;
  try {
    const tokenHash = await hashOpaqueToken(token);
    const result = await backend.dependencies.persistence.transaction<RevocationDenial | undefined>(
      { realmId, operationId },
      async (transaction) => {
        const actor = await readCurrentSession(transaction, tokenHash, context);
        if (!actor.ok) return actor;
        if (actor.value === null) return { ok: true, value: "authentication_failed" };
        if ((await authorizeRequest(actor.value)) !== true) {
          return { ok: true, value: "forbidden" };
        }

        const { userId, metadata } = actor.value;
        const { repositories, commands } = transaction;
        let sessionId = metadata.sessionId;
        let expectedTokenHash = tokenHash;
        if (kind === "device") {
          if (!repositories.findOwnedSession) {
            return { ok: false, error: { code: "unsupported_deployment" } };
          }
          const lookup = await repositories.findOwnedSession(userId, target.sessionId);
          if (!lookup.ok) return lookup;
          const session = lookup.value;
          if (
            session?.realmId !== realmId ||
            session.userId !== userId ||
            session.sessionId !== target.sessionId ||
            !isOpaqueToken(session.tokenHash)
          ) {
            return { ok: true, value: "forbidden" };
          }
          sessionId = session.sessionId;
          expectedTokenHash = session.tokenHash;
        }

        const now = Date.now();
        if (!isSessionTimeValid(metadata, now)) {
          return { ok: true, value: "authentication_failed" };
        }
        const revoked =
          kind === "all"
            ? await commands.revokeAllSessions(userId, now)
            : await commands.revokeSession({ userId, sessionId, expectedTokenHash, now });
        return revoked.ok ? { ok: true, value: undefined } : revoked;
      },
    );
    if (!result.ok) return failure("unavailable");
    if (result.value !== undefined) return failure(result.value);
    return { ok: true, value: undefined };
  } catch {
    return failure("unavailable");
  }
}

/** Create a guarded POST handler for current-session or account-wide logout. */
export function createLogoutHandler(
  backend: AuthBackend,
  options: LogoutHandlerOptions,
  scope: "current" | "all" = "current",
): RequestHandler {
  return async (request, response) => {
    response.set("Cache-Control", "no-store");
    if (request.method !== "POST") {
      response.set("Allow", "POST").status(405).end();
      return;
    }

    const token = readSessionCookie(request, backend.config);
    if (token === undefined) {
      response.status(401).end();
      return;
    }

    let result: SessionRevocationResult;
    try {
      result = await revokeAuthenticatedSessions(
        backend,
        token,
        {
          realmId: await options.resolveRealm(request),
          operationId: randomUUID(),
          readAuthorizationVersion: options.readAuthorizationVersion,
          authorizeRequest: (session) => options.authorizeRequest(request, session),
        },
        { kind: scope },
      );
    } catch {
      response.status(503).end();
      return;
    }

    if (!result.ok) {
      const status = { authentication_failed: 401, forbidden: 403, unavailable: 503 };
      response.status(status[result.error.code]).end();
      return;
    }
    clearSessionCookie(response, backend.config);
    response.status(204).end();
  };
}

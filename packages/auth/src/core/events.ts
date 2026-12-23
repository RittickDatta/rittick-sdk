import type { AuthRealmId, SessionId, UserId } from "./index.js";
import type { PersistenceResult, RoleAssignment } from "./persistence.js";

interface AuthEventContext {
  readonly realmId: AuthRealmId;
  /** Correlates records with the logical operation across transaction retries. */
  readonly operationId: string;
  /** Unix epoch milliseconds. */
  readonly occurredAt: number;
}

/** Committed changes requiring a durable record under the auth ADRs. */
export type AuthAuditEvent = AuthEventContext &
  (
    | ({
        readonly type: "role.assigned" | "role.revoked";
        readonly authorizationVersion: number;
      } & RoleAssignment)
    | {
        readonly type: "identity.replaced";
        readonly userId: UserId;
        readonly identifierKind: "email" | "phone";
      }
    | {
        readonly type: "password.reset" | "mfa.changed" | "mfa.reset";
        readonly userId: UserId;
      }
  );

/**
 * Realm-scoped observations. Producers must construct payloads from the listed
 * fields and keep credentials, contact details, raw requests and causes out.
 */
export type AuthEvent =
  | AuthAuditEvent
  | (AuthEventContext &
      (
        | {
            readonly type: "login.succeeded";
            readonly userId: UserId;
            readonly sessionId: SessionId;
          }
        | { readonly type: "login.rejected" | "captcha.rejected" | "rate_limit.exceeded" }
        | {
            readonly type: "session.rotated" | "session.revoked";
            readonly userId: UserId;
            readonly sessionId: SessionId;
          }
        | { readonly type: "session.csrf_rejected" | "session.anomaly" }
      ));

/** Observe a finalized outcome outside any transaction. Return values and failures
 * cannot authorize or veto operations or replace durable audit.
 */
export type AuthEventHook = (event: AuthEvent) => void | Promise<void>;

/** Implement within the same transaction as the mutation and any version update. */
export interface AuthAuditWriter {
  /**
   * Stage the record for the active realm and operation. A failed write must
   * fail the enclosing mutation. Success here does not attest to commit.
   */
  readonly append: (event: AuthAuditEvent) => Promise<PersistenceResult<void>>;
}

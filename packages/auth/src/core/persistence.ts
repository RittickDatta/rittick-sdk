import type { AuthorizationScope } from "./authorization-policy.js";
import type { ContactIdentity, NormalizedIdentity } from "./identity.js";
import type {
  AccountIdentity,
  AuthRealmId,
  PasswordCredential,
  PasswordHash,
  RegistrationMode,
  Session,
  SessionId,
  TokenDigest,
  TokenId,
  User,
  UserId,
} from "./index.js";

/** Internal adapter failures. Public endpoints must choose their own safe response. */
export type PersistenceErrorCode =
  | "conflict"
  | "retryable_conflict"
  | "unavailable"
  | "incompatible_schema"
  | "unsupported_deployment"
  | "commit_uncertain";

export type PersistenceResult<Value> =
  | { readonly ok: true; readonly value: Value; readonly error?: never }
  | {
      readonly ok: false;
      readonly error: { readonly code: PersistenceErrorCode };
      readonly value?: never;
    };

/** First-factor lookup data from the same current persistence snapshot. */
export interface PasswordLoginRecord {
  readonly account: AccountIdentity;
  readonly identity: ContactIdentity;
  readonly credential: PasswordCredential | null;
}

/** A read surface bound to one authentication realm. */
export interface AuthRepositories {
  /**
   * Read the committed owner of this comparison key, their matched contact,
   * account state and current password credential from a single snapshot.
   * Never resolve a competing pending claim as an owner.
   */
  findPasswordLogin?(
    identifier: Pick<NormalizedIdentity, "kind" | "normalizedValue">,
  ): Promise<PersistenceResult<PasswordLoginRecord | null>>;
  findUser(userId: UserId): Promise<PersistenceResult<User | null>>;
  findPasswordCredential(userId: UserId): Promise<PersistenceResult<PasswordCredential | null>>;
  findSessionByTokenHash(tokenHash: TokenDigest): Promise<PersistenceResult<Session | null>>;
  /** Optional device lookup. Scope the read to the transaction realm and owner. */
  findOwnedSession?(
    userId: UserId,
    sessionId: SessionId,
  ): Promise<PersistenceResult<Session | null>>;
}

export interface TransactionContext {
  readonly realmId: AuthRealmId;
  /** Stable across retries of the same logical operation in this realm. */
  readonly operationId: string;
}

interface SessionReference {
  readonly userId: UserId;
  readonly sessionId: SessionId;
  readonly expectedTokenHash: TokenDigest;
}

export interface ChallengeAttempt {
  readonly tokenId: TokenId;
  readonly userId: UserId;
  readonly subjectOperationId: string;
  readonly purpose: string;
  readonly identifier: {
    readonly kind: "email" | "phone";
    readonly normalizedValue: string;
  };
  readonly presentedDigest: TokenDigest;
  /** Unix epoch milliseconds. */
  readonly now: number;
}

export type IdentityVerification = ChallengeAttempt &
  (
    | { readonly kind: "registration"; readonly registrationMode: RegistrationMode }
    | { readonly kind: "replacement" }
  );

export interface RoleAssignment {
  readonly actorId: UserId;
  readonly subjectId: UserId;
  readonly roleId: string;
  readonly scope: AuthorizationScope;
}

/** Delivery intent stored in the same transaction as the corresponding auth state. */
export interface AuthDeliveryIntent {
  readonly deduplicationId: string;
  readonly channel: "email" | "sms";
  readonly encryptedPayload: string;
  readonly expiresAt: number;
}

/** Data for an unverified account and its bounded, non-owning claims. */
export interface PendingRegistration {
  readonly userId: UserId;
  readonly identifiers: readonly NormalizedIdentity[];
  readonly passwordHash: PasswordHash;
  readonly createdAt: number;
  readonly expiresAt: number;
}

/** Commands use the enclosing transaction's realm and commit boundary. Timestamps are epoch milliseconds. */
export interface AuthAtomicCommands {
  /**
   * Commit the pending user, credential and unverified claims together. Use the
   * transaction realm and operation ID. Replays cannot create a second account
   * or extend claims. An already-owned identifier must produce the same success
   * acknowledgement without creating an account or changing its owner.
   * Pending claims never establish ownership or grant a session or role.
   */
  createPendingRegistration?(input: PendingRegistration): Promise<PersistenceResult<void>>;
  /**
   * Verify the bound claim, consume the challenge, and commit unique ownership with
   * activation or replacement. A rejected attempt may durably advance attempt counts.
   */
  verifyAndClaimIdentity(
    input: IdentityVerification,
  ): Promise<PersistenceResult<"verified" | "rejected">>;

  /** Compare the bound digest, enforce deadlines and attempts, and consume at most once. */
  consumeChallenge(input: ChallengeAttempt): Promise<PersistenceResult<"consumed" | "rejected">>;

  /**
   * Persist the exact session in the transaction realm. Preserve current
   * authentication and authorization state through commit, coordinating with
   * concurrent credential changes, account changes and account-wide revocation.
   * Enforce unique session IDs and token hashes. A replay with a different
   * session ID or token hash must fail instead of acknowledging another write.
   */
  createSession(session: Omit<Session, "realmId">): Promise<PersistenceResult<void>>;

  /** Atomically invalidate the expected token and establish its replacement. */
  rotateSession(
    input: SessionReference & {
      readonly replacement: Omit<Session, "realmId" | "userId">;
      readonly now: number;
    },
  ): Promise<PersistenceResult<void>>;

  /** Renew only an eligible unrevoked session at the expected state, preserving absolute expiry. */
  renewSession(
    input: SessionReference & {
      readonly expectedLastSeenAt: number;
      readonly now: number;
      readonly idleExpiresAt: number;
    },
  ): Promise<PersistenceResult<void>>;

  /**
   * Revoke the exact realm, owner, session and digest. Preserve the first
   * revocation on replay. Coordinate with rotation and renewal and persist
   * authoritative audit evidence in the same transaction.
   */
  revokeSession(
    input: SessionReference & { readonly now: number },
  ): Promise<PersistenceResult<void>>;
  /**
   * Revoke all sessions for the owner in this realm. Coordinate with
   * concurrent issuance, rotation and renewal and commit audit atomically.
   */
  revokeAllSessions(userId: UserId, now: number): Promise<PersistenceResult<void>>;

  /**
   * Apply the trusted grant policy to current transaction facts and preserve actor
   * authority through commit. Commit assignment, authorization version and audit together.
   */
  authorizeAndAssignRole(input: RoleAssignment): Promise<PersistenceResult<void>>;

  /** Stage delivery without contacting a provider. A worker may deliver only after commit. */
  enqueueDelivery(intent: AuthDeliveryIntent): Promise<PersistenceResult<void>>;
}

export interface AuthTransaction {
  /** All lookups must use the transaction's realm and consistent database state. */
  readonly repositories: AuthRepositories;
  readonly commands: AuthAtomicCommands;
}

export interface AuthPersistenceAdapter {
  /** Reads outside a transaction must not authorize a later security-critical write. */
  repositoriesFor(realmId: AuthRealmId): AuthRepositories;

  /** Check schema compatibility and transaction support before handling auth traffic. */
  checkCompatibility(expectedSchemaVersion: string): Promise<PersistenceResult<void>>;

  /**
   * Use a single durable transaction for the callback's operations, authoritative audit
   * and outbox intent. Roll back on a failed result or exception. Report success only
   * after commit. Do not replay callbacks or perform external side effects inside them.
   * When callback reads authorize a mutation, preserve that authority through commit.
   * Reconcile uncertain commits using operationId or return commit_uncertain.
   */
  transaction<Value>(
    context: TransactionContext,
    work: (transaction: AuthTransaction) => Promise<PersistenceResult<Value>>,
  ): Promise<PersistenceResult<Value>>;
}

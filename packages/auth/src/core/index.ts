export { parseAuthConfig } from "./config.js";
export type { AuthConfig, RegistrationMode } from "./config.js";
export {
  createAuthorizationPolicy,
  evaluateRoleAssignment,
  parseRoleDefinition,
} from "./authorization-policy.js";
export type {
  AuthorizationContext,
  AuthorizationDecision,
  AuthorizationPolicy,
  AuthorizationResource,
  AuthorizationRoleState,
  AuthorizationScope,
  GlobalRoleDefinition,
  GlobalRoleScope,
  OrganizationRoleDefinition,
  OrganizationRoleScope,
  PermissionDefinition,
  PermissionId,
  RoleAssignmentContext,
  RoleDefinition,
} from "./authorization-policy.js";
export { evaluateCaptchaPolicy, parseCaptchaPolicy } from "./captcha-policy.js";
export type {
  CaptchaDecision,
  CaptchaMode,
  CaptchaOperation,
  CaptchaPolicyConfig,
  CaptchaProvider,
  CaptchaVerificationRequest,
  CaptchaVerificationResult,
} from "./captcha-policy.js";
export { meetsRegistrationVerificationRequirement } from "./registration-policy.js";
export { normalizeEmailIdentity } from "./normalize-email.js";
export { normalizePhoneIdentity } from "./normalize-phone.js";
export { issueOtpChallenge, validateOtpChallenge } from "./otp.js";
export type { OtpBinding, OtpChallengeState, OtpDigestKey } from "./otp.js";
export { resolvePasswordlessOtpLoginTarget } from "./passwordless-otp-policy.js";
export type {
  PasswordlessOtpLoginAccount,
  PasswordlessOtpLoginPolicy,
  PasswordlessOtpLoginTarget,
} from "./passwordless-otp-policy.js";
export { evaluateRecoveryPolicy } from "./recovery-policy.js";
export type {
  RecoveryAttempt,
  RecoveryEvidence,
  RecoveryFactor,
  RecoveryOperation,
  RecoveryPath,
  RecoveryPolicy,
  RecoveryPolicyDecision,
} from "./recovery-policy.js";
export type {
  ContactIdentity,
  IdentityVerificationState,
  NormalizedEmailIdentity,
  NormalizedIdentity,
  NormalizedPhoneIdentity,
} from "./identity.js";
export type {
  AuthEmailContent,
  AuthEmailDeliveryAdapter,
  AuthEmailDeliveryOutcome,
  AuthEmailDeliveryRequest,
  AuthEmailTemplateAdapter,
  AuthEmailTemplateRequest,
} from "./email.js";
export type { AuthAuditEvent, AuthAuditWriter, AuthEvent, AuthEventHook } from "./events.js";
export {
  calculateSessionDeadlines,
  calculateSessionRenewal,
  isSessionTimeValid,
} from "./session-policy.js";
export type { SessionDeadlines, SessionTiming } from "./session-policy.js";
export {
  calculateTokenExpiry,
  generateOpaqueToken,
  hashOpaqueToken,
  isTokenExpired,
} from "./tokens.js";
export type {
  AuthAtomicCommands,
  AuthDeliveryIntent,
  AuthPersistenceAdapter,
  AuthRepositories,
  AuthTransaction,
  ChallengeAttempt,
  IdentityVerification,
  PasswordLoginRecord,
  PendingRegistration,
  PersistenceErrorCode,
  PersistenceResult,
  RoleAssignment,
  TransactionContext,
} from "./persistence.js";
export {
  emailInputSchema,
  otpInputSchema,
  passwordInputSchema,
  phoneInputSchema,
  registrationIdentifiersSchema,
} from "./validation.js";
export type { AuthSchema, RegistrationIdentifiersInput } from "./validation.js";

declare const authRealmId: unique symbol;
declare const userId: unique symbol;
declare const sessionId: unique symbol;
declare const tokenId: unique symbol;
declare const rawToken: unique symbol;
declare const tokenDigest: unique symbol;
declare const passwordHash: unique symbol;

/** The application's identity namespace, independent of RBAC organizations. */
export type AuthRealmId = string & { readonly [authRealmId]: true };

/** Stable opaque account ID, independent of email and phone identifiers. */
export type UserId = string & { readonly [userId]: true };

/** Account lifecycle state under ADR-002, independent of identifier verification. */
export type AccountStatus =
  "pending" | "active" | "restricted" | "disabled" | "deletion_pending" | "deleted";

/** The realm-scoped identity and lifecycle fields shared by auth account records. */
export interface AccountIdentity {
  readonly realmId: AuthRealmId;
  readonly userId: UserId;
  readonly status: AccountStatus;
}

/** User record. Contact identifiers are stored separately under ADR-002. */
export interface User extends AccountIdentity {
  readonly createdAt: number;
  readonly updatedAt: number;
}

/** Encoded password hash produced by the password hashing implementation. */
export type PasswordHash = string & { readonly [passwordHash]: true };

/** Realm-scoped password credential. Account identity and status live on the user. */
export interface PasswordCredential {
  readonly realmId: AuthRealmId;
  readonly userId: UserId;
  readonly passwordHash: PasswordHash;
  readonly updatedAt: number;
}

/** Stable session identifier, independent of the bearer token. */
export type SessionId = string & { readonly [sessionId]: true };

/** Stable identifier for a single-use token record. */
export type TokenId = string & { readonly [tokenId]: true };

/** Secret presented during an authentication flow. Keep it out of persistence and logs. */
export type RawToken = string & { readonly [rawToken]: true };

/** Persistable token digest. The owning flow determines how it must be derived. */
export type TokenDigest = string & { readonly [tokenDigest]: true };

/** Safe device-management fields. All timestamps are Unix epoch milliseconds. */
export interface SessionMetadata {
  readonly sessionId: SessionId;
  readonly createdAt: number;
  readonly lastSeenAt: number;
  readonly idleExpiresAt: number;
  readonly absoluteExpiresAt: number;
  readonly revokedAt: number | null;
}

/** Server-side session record under ADR-003. */
export interface Session extends SessionMetadata {
  readonly realmId: AuthRealmId;
  readonly userId: UserId;
  readonly tokenHash: TokenDigest;
  readonly authorizationVersion: number;
}

/**
 * Persistence fields shared by purpose-bound, single-use tokens.
 * Flow-specific records supply their concrete purpose and subject bindings.
 * All timestamps are Unix epoch milliseconds.
 */
export interface SingleUseToken<Purpose extends string> {
  readonly tokenId: TokenId;
  readonly realmId: AuthRealmId;
  readonly purpose: Purpose;
  readonly tokenDigest: TokenDigest;
  readonly createdAt: number;
  readonly expiresAt: number;
  readonly consumedAt: number | null;
  readonly invalidatedAt: number | null;
}

/** Operation failure categories shared by framework-independent auth workflows. */
export type AuthErrorCode =
  | "invalid_input"
  | "authentication_failed"
  | "forbidden"
  | "rate_limited"
  | "unavailable"
  | "internal_error";

/**
 * Machine-readable failure. Use the same authentication_failed code for
 * account-dependent denials on public authentication flows.
 * Keep diagnostics and raw causes outside this contract.
 */
export interface AuthError<Code extends AuthErrorCode = AuthErrorCode> {
  readonly code: Code;
}

/** Expected operation outcome. Narrow by checking ok before reading the payload. */
export type AuthResult<Value, Code extends AuthErrorCode = AuthErrorCode> =
  | { readonly ok: true; readonly value: Value; readonly error?: never }
  | { readonly ok: false; readonly error: AuthError<Code>; readonly value?: never };

/** Server-side password hashing and verification, implemented outside core. */
export interface PasswordHasher {
  /** Hash the supplied password without retaining or logging it. */
  readonly hash: (
    password: string,
  ) => Promise<AuthResult<PasswordHash, "unavailable" | "internal_error">>;

  /**
   * Return true for a match or false for a mismatch in a successful result.
   * Report a malformed or unsupported stored hash as internal_error.
   */
  readonly verify: (
    password: string,
    storedHash: PasswordHash,
  ) => Promise<AuthResult<boolean, "unavailable" | "internal_error">>;
}

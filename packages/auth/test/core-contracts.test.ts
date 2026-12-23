import { expect, expectTypeOf, test } from "vitest";
import {
  calculateSessionDeadlines,
  calculateSessionRenewal,
  isSessionTimeValid,
  parseAuthConfig,
  type AuthAtomicCommands,
  type AuthAuditEvent,
  type AuthAuditWriter,
  type AuthEvent,
  type AuthPersistenceAdapter,
  type AuthTransaction,
  type ChallengeAttempt,
  type IdentityVerification,
  type PersistenceResult,
  type Session,
  type TokenDigest,
  type TransactionContext,
} from "../src/core/index.js";

test("a realm-bound transaction preserves its callback result and models uncertain commits", () => {
  expectTypeOf<AuthPersistenceAdapter["transaction"]>().toEqualTypeOf<
    <Value>(
      context: TransactionContext,
      work: (transaction: AuthTransaction) => Promise<PersistenceResult<Value>>,
    ) => Promise<PersistenceResult<Value>>
  >();
  expectTypeOf<Omit<TransactionContext, "operationId">>().not.toExtend<TransactionContext>();
  expectTypeOf<{ ok: false; error: { code: "commit_uncertain" } }>().toExtend<
    PersistenceResult<number>
  >();
});

test("challenge and session mutations carry the state required for atomic checks", () => {
  type RegistrationClaim = Extract<IdentityVerification, { kind: "registration" }>;
  expectTypeOf<RegistrationClaim>().toExtend<ChallengeAttempt>();
  expectTypeOf<Omit<RegistrationClaim, "registrationMode">>().not.toExtend<IdentityVerification>();

  type Renew = Parameters<AuthAtomicCommands["renewSession"]>[0];
  expectTypeOf<Renew["expectedTokenHash"]>().toEqualTypeOf<TokenDigest>();
  expectTypeOf<Renew["sessionId"]>().toEqualTypeOf<Session["sessionId"]>();
  expectTypeOf<Omit<Renew, "expectedLastSeenAt">>().not.toExtend<Renew>();
  expectTypeOf<Omit<Renew, "expectedTokenHash">>().not.toExtend<Renew>();
});

test("durable audit accepts mutation events and reports persistence failures", () => {
  expectTypeOf<Parameters<AuthAuditWriter["append"]>[0]>().toEqualTypeOf<AuthAuditEvent>();
  expectTypeOf<ReturnType<AuthAuditWriter["append"]>>().toEqualTypeOf<
    Promise<PersistenceResult<void>>
  >();
  type SessionObservation = Extract<
    AuthEvent,
    { type: "session.csrf_rejected" | "session.anomaly" }
  >;
  expectTypeOf<SessionObservation>().not.toBeNever();
  expectTypeOf<SessionObservation>().not.toExtend<AuthAuditEvent>();
});

test("a session renewed near the absolute deadline expires at the original deadline", () => {
  const config = parseAuthConfig({
    registrationMode: "either",
    idleTimeoutMs: 60,
    absoluteTimeoutMs: 100,
  });
  const issued = {
    ...calculateSessionDeadlines(config, 1_000),
    createdAt: 1_000,
    lastSeenAt: 1_000,
    revokedAt: null,
  };
  const idleExpiresAt = calculateSessionRenewal(issued, config, 1_059);
  expect(idleExpiresAt).toBe(issued.absoluteExpiresAt);
  if (idleExpiresAt === null) throw new Error("Expected an eligible renewal");

  const renewed = { ...issued, idleExpiresAt, lastSeenAt: 1_059 };
  expect(isSessionTimeValid(renewed, 1_099)).toBe(true);
  expect(isSessionTimeValid(renewed, 1_100)).toBe(false);
  expect(calculateSessionRenewal(renewed, config, 1_100)).toBeNull();
  expect(calculateSessionRenewal({ ...renewed, revokedAt: 1_060 }, config, 1_061)).toBeNull();
});

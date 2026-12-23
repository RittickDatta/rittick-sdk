import { describe, expect, it } from "vitest";
import { evaluateRecoveryPolicy } from "../src/core/index.js";
import type {
  AuthRealmId,
  ContactIdentity,
  RecoveryAttempt,
  RecoveryEvidence,
  RecoveryFactor,
  RecoveryPolicy,
  UserId,
} from "../src/core/index.js";

const attempt: RecoveryAttempt = {
  operation: "password-reset",
  attemptId: "attempt-1",
  pathId: "contacts-v1",
  realmId: "realm-1" as AuthRealmId,
  userId: "user-1" as UserId,
};
const policy: RecoveryPolicy = {
  "password-reset": [
    { id: attempt.pathId, steps: ["email", "phone"] },
    { id: "code-v1", steps: ["recovery-code"] },
  ],
  "lost-factor-reset": [{ id: "lost-v1", steps: ["email", "totp"] }],
};
const emailContact: ContactIdentity = {
  realmId: attempt.realmId,
  userId: attempt.userId,
  kind: "email",
  displayValue: "user@example.test",
  normalizedValue: "user@example.test",
  verification: { status: "verified", verifiedAt: 1 },
};
const email = { ...attempt, factor: "email", contact: emailContact } as const;
const phone: RecoveryEvidence = {
  ...attempt,
  factor: "phone",
  contact: {
    ...emailContact,
    kind: "phone",
    displayValue: "+12025550110",
    normalizedValue: "+12025550110",
  },
};
const denied = { status: "denied" };

describe("evaluateRecoveryPolicy", () => {
  it("requires all steps in order on the selected path", () => {
    expect(evaluateRecoveryPolicy(policy, attempt, [])).toEqual({
      status: "pending",
      nextFactor: "email",
    });
    expect(evaluateRecoveryPolicy(policy, attempt, [email])).toEqual({
      status: "pending",
      nextFactor: "phone",
    });
    expect(evaluateRecoveryPolicy(policy, attempt, [email, phone])).toEqual({
      status: "satisfied",
    });
    expect(evaluateRecoveryPolicy(policy, attempt, [phone, email])).toEqual(denied);
    expect(evaluateRecoveryPolicy(policy, attempt, [email, email])).toEqual(denied);
    expect(evaluateRecoveryPolicy(policy, attempt, [email, phone, email])).toEqual(denied);
  });

  it("accepts an explicitly configured recovery code for password reset", () => {
    const codeAttempt = { ...attempt, pathId: "code-v1" };
    const code = { ...codeAttempt, factor: "recovery-code" } as const;
    expect(evaluateRecoveryPolicy(policy, codeAttempt, [code])).toEqual({ status: "satisfied" });
    expect(evaluateRecoveryPolicy(policy, attempt, [code])).toEqual(denied);
    expect(evaluateRecoveryPolicy(policy, codeAttempt, [email])).toEqual(denied);
  });

  it("requires the separate lost-factor sequence", () => {
    const lostAttempt = { ...attempt, operation: "lost-factor-reset", pathId: "lost-v1" } as const;
    const contactProof = { ...email, ...lostAttempt };
    expect(evaluateRecoveryPolicy(policy, lostAttempt, [contactProof])).toEqual({
      status: "pending",
      nextFactor: "totp",
    });
    expect(
      evaluateRecoveryPolicy(policy, lostAttempt, [
        contactProof,
        { ...lostAttempt, factor: "totp" },
      ]),
    ).toEqual({ status: "satisfied" });
    expect(evaluateRecoveryPolicy(policy, { ...lostAttempt, pathId: "code-v1" }, [])).toEqual(
      denied,
    );
  });

  it.each<Partial<RecoveryAttempt>>([
    { operation: "lost-factor-reset" },
    { attemptId: "attempt-2" },
    { pathId: "another-path" },
    { realmId: "realm-2" as AuthRealmId },
    { userId: "user-2" as UserId },
  ])("rejects evidence with a different binding %o", (binding) => {
    expect(evaluateRecoveryPolicy(policy, attempt, [{ ...email, ...binding }])).toEqual(denied);
  });

  it.each<Partial<ContactIdentity>>([
    { kind: "phone" },
    { verification: { status: "unverified", verifiedAt: null } },
    { realmId: "realm-2" as AuthRealmId },
    { userId: "user-2" as UserId },
  ])("rejects an ineligible contact %o", (contact) => {
    expect(
      evaluateRecoveryPolicy(policy, attempt, [
        { ...email, contact: { ...emailContact, ...contact } },
      ]),
    ).toEqual(denied);
  });

  it.each<RecoveryAttempt>([
    { ...attempt, operation: "unknown" as RecoveryAttempt["operation"] },
    { ...attempt, attemptId: "" },
    { ...attempt, pathId: "" },
    { ...attempt, realmId: "" as AuthRealmId },
    { ...attempt, userId: "" as UserId },
  ])("rejects an invalid attempt %o", (invalidAttempt) => {
    expect(evaluateRecoveryPolicy(policy, invalidAttempt, [])).toEqual(denied);
  });

  it("denies missing and ambiguous configurations", () => {
    const path = { id: attempt.pathId, steps: ["recovery-code"] } as const;
    expect(evaluateRecoveryPolicy({}, attempt, [])).toEqual(denied);
    expect(evaluateRecoveryPolicy(policy, { ...attempt, pathId: "unknown" }, [])).toEqual(denied);
    expect(evaluateRecoveryPolicy({ "password-reset": [path, path] }, attempt, [])).toEqual(denied);
    expect(
      evaluateRecoveryPolicy(
        { "password-reset": [{ id: attempt.pathId, steps: [] }] },
        attempt,
        [],
      ),
    ).toEqual(denied);
  });

  it.each([
    { steps: ["email"] as const },
    { steps: ["email", "email"] as const },
    { steps: ["email", "unknown" as RecoveryFactor] as const },
    { steps: new Array<RecoveryFactor>(1) },
  ])("denies an invalid sequence $steps", ({ steps }) => {
    expect(
      evaluateRecoveryPolicy({ "password-reset": [{ id: attempt.pathId, steps }] }, attempt, []),
    ).toEqual(denied);
  });

  it("denies missing evidence entries", () => {
    const evidence = new Array<RecoveryEvidence>(1);
    expect(evaluateRecoveryPolicy(policy, attempt, evidence)).toEqual(denied);
  });

  it("denies lost-factor recovery with a single code or contacts alone", () => {
    const lostAttempt = { ...attempt, operation: "lost-factor-reset" } as const;
    for (const steps of [["recovery-code"], ["email", "phone"]] as const) {
      expect(
        evaluateRecoveryPolicy(
          { "lost-factor-reset": [{ id: attempt.pathId, steps }] },
          lostAttempt,
          [],
        ),
      ).toEqual(denied);
    }
  });
});

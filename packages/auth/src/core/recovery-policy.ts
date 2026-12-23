import type { ContactIdentity } from "./identity.js";
import type { AuthRealmId, UserId } from "./index.js";

export type RecoveryOperation = "password-reset" | "lost-factor-reset";
export type RecoveryFactor = "email" | "phone" | "totp" | "recovery-code";

export interface RecoveryPath {
  readonly id: string;
  readonly steps: readonly RecoveryFactor[];
}

/** Missing operations have no automated recovery path. Configure on the server. */
export type RecoveryPolicy = Readonly<Partial<Record<RecoveryOperation, readonly RecoveryPath[]>>>;

/** Select and bind the path when creating the server-side recovery attempt. */
export interface RecoveryAttempt {
  readonly operation: RecoveryOperation;
  readonly attemptId: string;
  readonly pathId: string;
  readonly realmId: AuthRealmId;
  readonly userId: UserId;
}

/** Evidence emitted by trusted verifiers for this attempt, in verification order. */
export type RecoveryEvidence = RecoveryAttempt &
  (
    | { readonly factor: "email" | "phone"; readonly contact: ContactIdentity }
    | { readonly factor: "totp" | "recovery-code" }
  );

export type RecoveryPolicyDecision =
  | { readonly status: "denied" }
  | { readonly status: "pending"; readonly nextFactor: RecoveryFactor }
  | { readonly status: "satisfied" };

function isRecoveryFactor(factor: RecoveryFactor): boolean {
  return (
    factor === "email" || factor === "phone" || factor === "totp" || factor === "recovery-code"
  );
}

/**
 * Evaluate a snapshot of an explicitly selected recovery path. Callers own
 * freshness, factor verification, replay prevention and atomic finalization.
 * Keep this decision internal to the recovery workflow.
 */
export function evaluateRecoveryPolicy(
  policy: RecoveryPolicy,
  attempt: RecoveryAttempt,
  evidence: readonly RecoveryEvidence[],
): RecoveryPolicyDecision {
  const { operation, attemptId, pathId, realmId, userId } = attempt;
  if (
    (operation !== "password-reset" && operation !== "lost-factor-reset") ||
    !attemptId ||
    !pathId ||
    !realmId ||
    !userId
  ) {
    return { status: "denied" };
  }

  const paths = policy[operation]?.filter((path) => path.id === pathId);
  const steps = paths?.[0]?.steps;
  if (
    paths?.length !== 1 ||
    !steps?.length ||
    Array.from(steps).some((factor) => !isRecoveryFactor(factor)) ||
    new Set(steps).size !== steps.length ||
    (steps.length === 1 && (operation !== "password-reset" || steps[0] !== "recovery-code")) ||
    (operation === "lost-factor-reset" &&
      !steps.includes("totp") &&
      !steps.includes("recovery-code")) ||
    evidence.length > steps.length
  ) {
    return { status: "denied" };
  }

  for (const [index, proof] of evidence.entries()) {
    if (
      !proof ||
      proof.factor !== steps[index] ||
      proof.operation !== operation ||
      proof.attemptId !== attemptId ||
      proof.pathId !== pathId ||
      proof.realmId !== realmId ||
      proof.userId !== userId
    ) {
      return { status: "denied" };
    }

    if (proof.factor === "email" || proof.factor === "phone") {
      const { contact } = proof;
      if (
        contact?.kind !== proof.factor ||
        contact.realmId !== realmId ||
        contact.userId !== userId ||
        contact.verification.status !== "verified"
      ) {
        return { status: "denied" };
      }
    }
  }

  const nextFactor = steps[evidence.length];
  return nextFactor === undefined ? { status: "satisfied" } : { status: "pending", nextFactor };
}

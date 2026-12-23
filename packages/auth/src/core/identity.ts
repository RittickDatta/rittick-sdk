import type { AuthRealmId, UserId } from "./index.js";

export interface NormalizedEmailIdentity {
  readonly kind: "email";
  readonly normalizedValue: string;
  readonly displayValue: string;
}

export interface NormalizedPhoneIdentity {
  readonly kind: "phone";
  readonly normalizedValue: string;
  readonly displayValue: string;
}

export type NormalizedIdentity = NormalizedEmailIdentity | NormalizedPhoneIdentity;

/** An identifier is verified only after the owning workflow commits verification. */
export type IdentityVerificationState =
  | { readonly status: "unverified"; readonly verifiedAt: null }
  | { readonly status: "verified"; readonly verifiedAt: number };

/** Identifier record scoped to an account and realm. Timestamps are Unix epoch milliseconds. */
export type ContactIdentity = NormalizedIdentity & {
  readonly realmId: AuthRealmId;
  readonly userId: UserId;
  readonly verification: IdentityVerificationState;
};

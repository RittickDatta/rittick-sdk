declare const authRealmId: unique symbol;
declare const userId: unique symbol;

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

import type { AccountIdentity, AuthRealmId, UserId } from "./index.js";

/** Application-defined resource:action identifier. Catalog membership must be checked at runtime. */
export type PermissionId = `${string}:${string}`;

export type AuthorizationScope =
  { readonly kind: "global" } | { readonly kind: "organization"; readonly organizationId: string };

export interface PermissionDefinition {
  readonly id: PermissionId;
  readonly scope: AuthorizationScope["kind"];
}

/** Flat role definition within one realm and scope. */
export interface RoleDefinition {
  readonly realmId: AuthRealmId;
  readonly id: string;
  readonly scope: AuthorizationScope;
  readonly permissions: readonly PermissionId[];
}

export interface AuthorizationResource {
  readonly realmId: AuthRealmId;
  readonly scope: AuthorizationScope;
  readonly ownerId?: UserId;
}

/** Current, server-resolved facts. Resolve resource ownership and memberships from trusted state. */
export interface AuthorizationContext {
  readonly subject: AccountIdentity;
  readonly permission: PermissionId;
  readonly scope: AuthorizationScope;
  readonly resource: AuthorizationResource;
  /** Current memberships for this subject within the subject's realm. */
  readonly organizationIds: readonly string[];
}

export type AuthorizationDecision = "allow" | "deny";

export interface AuthorizationPolicy {
  readonly permissions: readonly PermissionDefinition[];
  /**
   * Evaluate current role assignments and request context against the catalog.
   * Deny unknown or malformed inputs. A global role never implies tenant access.
   */
  readonly evaluate: (context: AuthorizationContext) => Promise<AuthorizationDecision>;
}

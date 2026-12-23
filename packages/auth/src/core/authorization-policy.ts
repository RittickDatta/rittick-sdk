import type { AccountIdentity, AuthRealmId, UserId } from "./index.js";
import type { RoleAssignment } from "./persistence.js";

/** Application-defined resource:action identifier. Catalog membership must be checked at runtime. */
export type PermissionId = `${string}:${string}`;

export interface GlobalRoleScope {
  readonly kind: "global";
}

export interface OrganizationRoleScope {
  readonly kind: "organization";
  readonly organizationId: string;
}

export type AuthorizationScope = GlobalRoleScope | OrganizationRoleScope;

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

export interface GlobalRoleDefinition extends RoleDefinition {
  readonly scope: GlobalRoleScope;
}

export interface OrganizationRoleDefinition extends RoleDefinition {
  readonly scope: OrganizationRoleScope;
}

/**
 * Validate and copy a role from trusted application configuration or storage.
 * Authorization still requires catalog membership and a current scoped assignment.
 */
export function parseRoleDefinition(input: GlobalRoleDefinition): GlobalRoleDefinition;
export function parseRoleDefinition(input: OrganizationRoleDefinition): OrganizationRoleDefinition;
export function parseRoleDefinition(
  input: RoleDefinition,
): GlobalRoleDefinition | OrganizationRoleDefinition;
export function parseRoleDefinition(
  input: RoleDefinition,
): GlobalRoleDefinition | OrganizationRoleDefinition {
  if (!input || !isIdentifier(input.realmId) || !isIdentifier(input.id) || !isScope(input.scope)) {
    throw new TypeError("Role requires a realm ID, role ID and valid scope");
  }
  if (!Array.isArray(input.permissions)) {
    throw new TypeError("Role permissions must be a list of resource:action identifiers");
  }
  const permissions = [...input.permissions];
  if (!permissions.every(isPermissionId)) {
    throw new TypeError("Role permissions must be a list of resource:action identifiers");
  }

  const role = { realmId: input.realmId, id: input.id, permissions };
  if (input.scope.kind === "organization") {
    return { ...role, scope: { kind: "organization", organizationId: input.scope.organizationId } };
  }
  return { ...role, scope: { kind: "global" } };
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

/** Current assignments and role definitions loaded together in the subject's realm. */
export interface AuthorizationRoleState {
  readonly realmId: AuthRealmId;
  readonly assignments: readonly RoleAssignment[];
  readonly roles: readonly RoleDefinition[];
}

/** Server-resolved facts for an ordinary administrative grant. */
export interface RoleAssignmentContext {
  readonly assignment: RoleAssignment;
  readonly actor: AccountIdentity;
  readonly subject: AccountIdentity;
  readonly actorOrganizationIds: readonly string[];
  readonly subjectOrganizationIds: readonly string[];
  readonly role: RoleDefinition;
}

/**
 * Authorize an ordinary role grant against explicitly approved role definitions.
 * Read facts from the privileged mutation's transaction and preserve authority
 * through commit. The decision itself performs no mutation.
 */
export async function evaluateRoleAssignment(
  context: RoleAssignmentContext,
  authorization: AuthorizationPolicy,
  grantableRoles: readonly RoleDefinition[],
): Promise<AuthorizationDecision> {
  try {
    const { actor, subject, assignment } = context;
    const role = parseRoleDefinition(context.role);
    if (
      actor.status !== "active" ||
      subject.status !== "active" ||
      actor.realmId !== role.realmId ||
      subject.realmId !== role.realmId ||
      !isIdentifier(actor.userId) ||
      !isIdentifier(subject.userId) ||
      actor.userId !== assignment.actorId ||
      subject.userId !== assignment.subjectId ||
      actor.userId === subject.userId ||
      assignment.roleId !== role.id ||
      !isScope(assignment.scope) ||
      !sameScope(assignment.scope, role.scope)
    ) {
      return "deny";
    }

    const actorOrganizations = context.actorOrganizationIds;
    const subjectOrganizations = context.subjectOrganizationIds;
    if (
      !Array.isArray(actorOrganizations) ||
      !actorOrganizations.every(isIdentifier) ||
      !Array.isArray(subjectOrganizations) ||
      !subjectOrganizations.every(isIdentifier) ||
      (role.scope.kind === "organization" &&
        (!actorOrganizations.includes(role.scope.organizationId) ||
          !subjectOrganizations.includes(role.scope.organizationId)))
    ) {
      return "deny";
    }

    const permission =
      role.scope.kind === "global" ? "roles:assign-global" : "roles:assign-organization";
    const catalog = buildPermissionCatalog(authorization.permissions);
    if (
      !catalog ||
      catalog.get(permission) !== role.scope.kind ||
      role.permissions.some((id) => catalog.get(id) !== role.scope.kind) ||
      !hasGrantableRole(role, grantableRoles)
    ) {
      return "deny";
    }

    const decision = await authorization.evaluate({
      subject: actor,
      permission,
      scope: role.scope,
      resource: { realmId: role.realmId, scope: role.scope },
      organizationIds: actorOrganizations,
    });
    return decision === "allow" ? "allow" : "deny";
  } catch {
    return "deny";
  }
}

function hasGrantableRole(
  role: RoleDefinition,
  grantableRoles: readonly RoleDefinition[],
): boolean {
  const approved = grantableRoles
    .map(parseRoleDefinition)
    .filter(
      (candidate) =>
        candidate.realmId === role.realmId &&
        candidate.id === role.id &&
        sameScope(candidate.scope, role.scope),
    );
  const [matchingRole] = approved;
  if (approved.length !== 1 || !matchingRole) return false;

  const permissions = new Set(role.permissions);
  const approvedPermissions = new Set(matchingRole.permissions);
  return (
    permissions.size === approvedPermissions.size &&
    [...permissions].every((permission) => approvedPermissions.has(permission))
  );
}

/**
 * Load current role state for each evaluation. Supply current account, membership and
 * resource facts in the context. The caller owns any additional resource ownership checks.
 */
export function createAuthorizationPolicy(
  permissions: readonly PermissionDefinition[],
  loadRoleState: (subject: AccountIdentity) => Promise<AuthorizationRoleState | null>,
): AuthorizationPolicy {
  return {
    permissions,
    async evaluate(context) {
      try {
        const catalog = buildPermissionCatalog(permissions);

        if (
          !catalog ||
          context.subject.status !== "active" ||
          !isIdentifier(context.subject.userId) ||
          !isIdentifier(context.subject.realmId) ||
          context.subject.realmId !== context.resource.realmId ||
          (context.resource.ownerId !== undefined && !isIdentifier(context.resource.ownerId)) ||
          !isScope(context.scope) ||
          !isScope(context.resource.scope) ||
          !sameScope(context.scope, context.resource.scope) ||
          catalog.get(context.permission) !== context.scope.kind ||
          !Array.isArray(context.organizationIds) ||
          !context.organizationIds.every(isIdentifier) ||
          (context.scope.kind === "organization" &&
            !context.organizationIds.includes(context.scope.organizationId))
        ) {
          return "deny";
        }

        const subject = { ...context.subject };
        const scope = { ...context.scope };
        const requestedPermission = context.permission;
        const state = await loadRoleState(subject);
        if (
          !state ||
          state.realmId !== subject.realmId ||
          !Array.isArray(state.assignments) ||
          !Array.isArray(state.roles)
        ) {
          return "deny";
        }

        let granted = false;
        for (const assignment of state.assignments) {
          if (assignment.subjectId !== subject.userId) continue;
          if (!isScope(assignment.scope) || !isIdentifier(assignment.roleId)) return "deny";
          if (!sameScope(assignment.scope, scope)) continue;

          const roles = state.roles.filter(
            (role) =>
              role.id === assignment.roleId &&
              role.realmId === state.realmId &&
              isScope(role.scope) &&
              sameScope(role.scope, assignment.scope),
          );
          const [role] = roles;
          if (roles.length !== 1 || !role || !Array.isArray(role.permissions)) return "deny";
          for (const permission of role.permissions) {
            if (catalog.get(permission) !== role.scope.kind) return "deny";
            if (permission === requestedPermission) granted = true;
          }
        }
        return granted ? "allow" : "deny";
      } catch {
        return "deny";
      }
    },
  };
}

function buildPermissionCatalog(
  permissions: readonly PermissionDefinition[],
): Map<PermissionId, AuthorizationScope["kind"]> | null {
  const catalog = new Map<PermissionId, AuthorizationScope["kind"]>();
  for (const permission of permissions) {
    if (
      !isPermissionId(permission.id) ||
      !["global", "organization"].includes(permission.scope) ||
      catalog.has(permission.id)
    ) {
      return null;
    }
    catalog.set(permission.id, permission.scope);
  }
  return catalog;
}

function isIdentifier(value: unknown): boolean {
  return typeof value === "string" && value.trim().length > 0;
}

function isPermissionId(value: unknown): boolean {
  return typeof value === "string" && /^[^:\s]+:[^:\s]+$/u.test(value);
}

function isScope(scope: AuthorizationScope): boolean {
  return scope?.kind === "organization"
    ? isIdentifier(scope.organizationId)
    : scope?.kind === "global" && !("organizationId" in scope);
}

function sameScope(left: AuthorizationScope, right: AuthorizationScope): boolean {
  return left.kind === "organization"
    ? right.kind === "organization" && left.organizationId === right.organizationId
    : right.kind === "global";
}

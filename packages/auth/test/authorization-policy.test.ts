import { describe, expect, it, vi } from "vitest";
import {
  createAuthorizationPolicy,
  parseRoleDefinition,
  type AuthorizationContext,
  type AuthorizationRoleState,
  type AuthRealmId,
  type PermissionDefinition,
  type PermissionId,
  type RoleDefinition,
  type UserId,
} from "../src/core/index.js";

const realmId = "store" as AuthRealmId;
const otherRealm = "other-store" as AuthRealmId;
const userId = "reader" as UserId;
const scope = { kind: "organization", organizationId: "shop" } as const;
const otherScope = { kind: "organization", organizationId: "other-shop" } as const;
const globalScope = { kind: "global" } as const;
const permissions = [
  { id: "orders:read", scope: "organization" },
  { id: "orders:write", scope: "organization" },
  { id: "reports:read", scope: "global" },
] as const satisfies readonly PermissionDefinition[];
const context: AuthorizationContext = {
  subject: { realmId, userId, status: "active" },
  permission: "orders:read",
  scope,
  resource: { realmId, scope, ownerId: userId },
  organizationIds: ["shop"],
};
const assignment = { actorId: "admin" as UserId, subjectId: userId, roleId: "reader", scope };
const role = { realmId, id: "reader", scope, permissions: ["orders:read"] } as const;
const state: AuthorizationRoleState = { realmId, assignments: [assignment], roles: [role] };

describe("scoped role definitions", () => {
  it("constructs an independent global role model", () => {
    const input = {
      ...role,
      scope: { ...globalScope },
      permissions: ["reports:read" as PermissionId],
    };
    const definition = parseRoleDefinition(input);
    input.permissions.push("orders:read");
    expect(definition.scope).toEqual(globalScope);
    expect(definition.scope).not.toBe(input.scope);
    expect(definition.permissions).toEqual(["reports:read"]);
  });

  it("binds an organization role to its exact organization and realm", () => {
    const input = { ...role, scope: { kind: "organization" as const, organizationId: "shop" } };
    const definition = parseRoleDefinition(input);
    input.scope.organizationId = "other-shop";
    expect(definition).toEqual(role);
    expect(definition.realmId).toBe(realmId);
  });

  it.each([
    ["empty role ID", { id: " " }],
    ["empty realm ID", { realmId: "" }],
    ["unrecognized scope", { scope: { kind: "tenant" } }],
    ["missing organization ID", { scope: { kind: "organization" } }],
    ["empty organization ID", { scope: { kind: "organization", organizationId: " " } }],
    ["organization-bound global scope", { scope: { kind: "global", organizationId: "shop" } }],
    ["missing permissions", { permissions: undefined }],
    ["malformed permission", { permissions: ["orders:"] }],
  ])("rejects a definition with %s", (_label, patch) => {
    expect(() => parseRoleDefinition({ ...role, ...patch } as RoleDefinition)).toThrow(TypeError);
  });

  it("resolves the same role ID only within the assignment's realm and scope", async () => {
    const policy = createAuthorizationPolicy(permissions, async () => ({
      ...state,
      roles: [
        parseRoleDefinition({ ...role, realmId: otherRealm, permissions: ["orders:read"] }),
        parseRoleDefinition({ ...role, scope: otherScope, permissions: ["orders:read"] }),
        parseRoleDefinition({ ...role, scope: globalScope, permissions: ["reports:read"] }),
        parseRoleDefinition({ ...role, permissions: ["orders:write"] }),
      ],
    }));
    await expect(policy.evaluate(context)).resolves.toBe("deny");
    await expect(policy.evaluate({ ...context, permission: "orders:write" })).resolves.toBe(
      "allow",
    );
  });
});

describe("authorization policy", () => {
  it("combines explicit permissions across flat roles for the subject", async () => {
    const load = vi.fn(async () => ({
      ...state,
      assignments: [
        { ...assignment, subjectId: "someone-else" as UserId },
        { ...assignment, roleId: "other-org", scope: otherScope },
        { ...assignment, roleId: "empty" },
        assignment,
      ],
      roles: [{ ...role, id: "empty", permissions: [] }, role],
    }));
    const policy = createAuthorizationPolicy(permissions, load);
    await expect(policy.evaluate(context)).resolves.toBe("allow");
    await expect(policy.evaluate({ ...context, permission: "orders:write" })).resolves.toBe("deny");
    expect(load).toHaveBeenCalledWith(context.subject);
  });

  it("reloads role state and denies after revocation", async () => {
    const load = vi
      .fn<() => Promise<AuthorizationRoleState | null>>()
      .mockResolvedValueOnce(state)
      .mockResolvedValueOnce({ ...state, assignments: [] })
      .mockRejectedValueOnce(new Error("offline"));
    const policy = createAuthorizationPolicy(permissions, load);
    await expect(policy.evaluate(context)).resolves.toBe("allow");
    await expect(policy.evaluate(context)).resolves.toBe("deny");
    await expect(policy.evaluate(context)).resolves.toBe("deny");
  });

  it("authorizes explicit global permissions for global resources only", async () => {
    const policy = createAuthorizationPolicy(permissions, async () => ({
      realmId,
      assignments: [{ ...assignment, scope: globalScope }],
      roles: [{ ...role, scope: globalScope, permissions: ["reports:read"] }],
    }));
    const globalContext = {
      ...context,
      scope: globalScope,
      resource: { realmId, scope: globalScope },
      permission: "reports:read",
    } as const;
    await expect(policy.evaluate(globalContext)).resolves.toBe("allow");
    await expect(policy.evaluate({ ...globalContext, resource: context.resource })).resolves.toBe(
      "deny",
    );
    await expect(policy.evaluate(context)).resolves.toBe("deny");
  });

  it.each([
    ["inactive subject", { subject: { ...context.subject, status: "disabled" } }],
    ["empty subject ID", { subject: { ...context.subject, userId: "" as UserId } }],
    ["empty subject realm", { subject: { ...context.subject, realmId: "" as AuthRealmId } }],
    ["different realm resource", { resource: { ...context.resource, realmId: otherRealm } }],
    ["empty resource owner", { resource: { ...context.resource, ownerId: "" as UserId } }],
    ["different organization resource", { resource: { ...context.resource, scope: otherScope } }],
    ["global resource", { resource: { ...context.resource, scope: globalScope } }],
    ["missing membership", { organizationIds: [] }],
    ["malformed membership", { organizationIds: ["shop", " "] }],
    ["malformed scope", { scope: { ...scope, organizationId: "" } }],
    ["malformed resource scope", { resource: { ...context.resource, scope: null } }],
    ["global scope with organization ID", { scope: { ...scope, kind: "global" } }],
    ["unknown permission", { permission: "orders:delete" }],
  ] as const)("denies %s before loading state", async (_label, patch) => {
    const load = vi.fn(async () => state);
    const policy = createAuthorizationPolicy(permissions, load);
    await expect(policy.evaluate({ ...context, ...patch } as AuthorizationContext)).resolves.toBe(
      "deny",
    );
    expect(load).not.toHaveBeenCalled();
  });

  it.each([
    ["missing state", null],
    ["different realm state", { ...state, realmId: otherRealm }],
    ["malformed assignments", { ...state, assignments: null }],
    ["malformed role list", { ...state, roles: null }],
    [
      "unknown role alongside valid role",
      { ...state, assignments: [assignment, { ...assignment, roleId: "unknown" }] },
    ],
    [
      "malformed assignment scope",
      { ...state, assignments: [{ ...assignment, scope: { kind: "unknown" } }] },
    ],
    ["empty role ID", { ...state, assignments: [{ ...assignment, roleId: "" }] }],
    ["different realm role", { ...state, roles: [{ ...role, realmId: otherRealm }] }],
    ["different scope role", { ...state, roles: [{ ...role, scope: otherScope }] }],
    ["duplicate role", { ...state, roles: [role, role] }],
    ["malformed role permissions", { ...state, roles: [{ ...role, permissions: "orders:read" }] }],
    [
      "unknown role permission",
      { ...state, roles: [{ ...role, permissions: ["orders:read", "orders:delete"] }] },
    ],
    [
      "different scope permission",
      { ...state, roles: [{ ...role, permissions: ["orders:read", "reports:read"] }] },
    ],
  ] as const)("denies %s", async (_label, snapshot) => {
    const policy = createAuthorizationPolicy(
      permissions,
      async () => snapshot as AuthorizationRoleState | null,
    );
    await expect(policy.evaluate(context)).resolves.toBe("deny");
  });

  it.each([
    ["malformed identifier", { id: ":read", scope: "organization" }],
    ["unknown permission scope", { id: "users:read", scope: "unknown" }],
    ["duplicate permission", permissions[0]],
  ] as const)("denies a catalog containing a %s", async (_label, definition) => {
    const policy = createAuthorizationPolicy(
      [...permissions, definition] as readonly PermissionDefinition[],
      async () => state,
    );
    await expect(policy.evaluate(context)).resolves.toBe("deny");
  });
});

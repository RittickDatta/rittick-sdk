import { describe, expect, it, vi } from "vitest";
import {
  createAuthorizationPolicy,
  evaluateRoleAssignment,
  type AuthRealmId,
  type PermissionDefinition,
  type RoleAssignmentContext,
  type UserId,
} from "../src/core/index.js";

const realmId = "app" as AuthRealmId;
const actorId = "admin" as UserId;
const subjectId = "reader" as UserId;
const scope = { kind: "organization", organizationId: "shop" } as const;
const globalScope = { kind: "global" } as const;
const role = { id: "reader", realmId, scope, permissions: ["orders:read", "orders:list"] } as const;
const permissions = [
  { id: "orders:read", scope: "organization" },
  { id: "orders:list", scope: "organization" },
  { id: "reports:read", scope: "global" },
  { id: "roles:assign-organization", scope: "organization" },
  { id: "roles:assign-global", scope: "global" },
] as const satisfies readonly PermissionDefinition[];
const context: RoleAssignmentContext = {
  actor: { realmId, userId: actorId, status: "active" },
  subject: { realmId, userId: subjectId, status: "active" },
  actorOrganizationIds: ["shop"],
  subjectOrganizationIds: ["shop"],
  assignment: { actorId, subjectId, roleId: role.id, scope },
  role,
};

function organizationAuthority(permission: PermissionDefinition["id"]) {
  return createAuthorizationPolicy(permissions, async () => ({
    realmId,
    assignments: [{ actorId, subjectId: actorId, roleId: "manager", scope }],
    roles: [{ realmId, id: "manager", scope, permissions: [permission] }],
  }));
}

describe("trusted role grants", () => {
  it("requires both scoped management permission and explicit approval of the role", async () => {
    const policy = organizationAuthority("roles:assign-organization");
    const approved = [{ ...role, permissions: ["orders:list", "orders:read"] } as const];
    await expect(evaluateRoleAssignment(context, policy, approved)).resolves.toBe("allow");
    await expect(evaluateRoleAssignment(context, policy, [])).resolves.toBe("deny");
    const readerPolicy = organizationAuthority("orders:read");
    await expect(evaluateRoleAssignment(context, readerPolicy, approved)).resolves.toBe("deny");
  });

  it("requires explicit global management authority for a global grant", async () => {
    const globalRole = {
      ...role,
      scope: globalScope,
      permissions: ["reports:read"],
    } as const;
    const globalContext = {
      ...context,
      role: globalRole,
      assignment: { ...context.assignment, scope: globalScope },
      actorOrganizationIds: [],
      subjectOrganizationIds: [],
    };
    const policy = createAuthorizationPolicy(permissions, async () => ({
      realmId,
      assignments: [{ actorId, subjectId: actorId, roleId: "manager", scope: globalScope }],
      roles: [{ realmId, id: "manager", scope: globalScope, permissions: ["roles:assign-global"] }],
    }));
    await expect(evaluateRoleAssignment(globalContext, policy, [globalRole])).resolves.toBe(
      "allow",
    );
    await expect(evaluateRoleAssignment(context, policy, [role])).resolves.toBe("deny");
    await expect(
      evaluateRoleAssignment(globalContext, organizationAuthority("roles:assign-organization"), [
        globalRole,
      ]),
    ).resolves.toBe("deny");
  });

  it.each([
    ["inactive actor", { actor: { ...context.actor, status: "disabled" } }],
    ["inactive subject", { subject: { ...context.subject, status: "pending" } }],
    ["cross-realm actor", { actor: { ...context.actor, realmId: "other" as AuthRealmId } }],
    ["cross-realm subject", { subject: { ...context.subject, realmId: "other" as AuthRealmId } }],
    ["empty actor ID", { actor: { ...context.actor, userId: "" as UserId } }],
    ["empty subject ID", { subject: { ...context.subject, userId: "" as UserId } }],
    ["mismatched actor selector", { assignment: { ...context.assignment, actorId: subjectId } }],
    ["mismatched subject selector", { assignment: { ...context.assignment, subjectId: actorId } }],
    [
      "self-grant",
      { subject: context.actor, assignment: { ...context.assignment, subjectId: actorId } },
    ],
    ["mismatched role selector", { assignment: { ...context.assignment, roleId: "different" } }],
    [
      "malformed assignment scope",
      {
        assignment: { ...context.assignment, scope: { kind: "organization", organizationId: "" } },
      },
    ],
    [
      "mismatched organization",
      {
        assignment: {
          ...context.assignment,
          scope: { kind: "organization", organizationId: "other-shop" },
        },
      },
    ],
    ["actor outside organization", { actorOrganizationIds: ["other-shop"] }],
    ["subject outside organization", { subjectOrganizationIds: ["other-shop"] }],
    ["malformed actor memberships", { actorOrganizationIds: ["shop", ""] }],
    ["malformed subject memberships", { subjectOrganizationIds: ["shop", ""] }],
    ["unavailable actor memberships", { actorOrganizationIds: null }],
    ["unavailable subject memberships", { subjectOrganizationIds: null }],
  ] as const)("denies %s before asking for authority", async (_label, change) => {
    const evaluate = vi.fn(async () => "allow" as const);
    const input = { ...context, ...change } as RoleAssignmentContext;
    await expect(evaluateRoleAssignment(input, { permissions, evaluate }, [role])).resolves.toBe(
      "deny",
    );
    expect(evaluate).not.toHaveBeenCalled();
  });

  it.each([
    ["a different realm", [{ ...role, realmId: "other" as AuthRealmId }]],
    [
      "a different organization",
      [{ ...role, scope: { kind: "organization", organizationId: "other-shop" } }],
    ],
    ["an ambiguous approval", [role, role]],
    ["a narrower approved role", [{ ...role, permissions: ["orders:read"] }]],
    [
      "an equally sized different approved permission set",
      [{ ...role, permissions: ["orders:list", "roles:assign-organization"] }],
    ],
  ] as const)("denies a role with %s", async (_label, approved) => {
    const policy = organizationAuthority("roles:assign-organization");
    await expect(evaluateRoleAssignment(context, policy, approved)).resolves.toBe("deny");
  });

  it.each(["orders:unknown", "reports:read"] as const)(
    "denies invalid role permission %s",
    async (permission) => {
      const changed = { ...role, permissions: [permission] };
      const policy = organizationAuthority("roles:assign-organization");
      await expect(
        evaluateRoleAssignment({ ...context, role: changed }, policy, [changed]),
      ).resolves.toBe("deny");
    },
  );

  it("fails closed if management permission is absent, the catalog is ambiguous, or authority is unavailable", async () => {
    const evaluate = vi.fn(async () => {
      throw new Error("unavailable");
    });
    const noManagement = permissions.filter(({ id }) => id !== "roles:assign-organization");
    await expect(
      evaluateRoleAssignment(context, { permissions: noManagement, evaluate }, [role]),
    ).resolves.toBe("deny");
    await expect(
      evaluateRoleAssignment(context, { permissions: [...permissions, permissions[0]], evaluate }, [
        role,
      ]),
    ).resolves.toBe("deny");
    expect(evaluate).not.toHaveBeenCalled();
    await expect(evaluateRoleAssignment(context, { permissions, evaluate }, [role])).resolves.toBe(
      "deny",
    );
    expect(evaluate).toHaveBeenCalledOnce();
  });
});

import { expect, it, vi } from "vitest";
import {
  createAuthBackend,
  registerAccount,
  type RegistrationContext,
} from "../src/backend/index.js";
import type {
  AuthAtomicCommands,
  AuthPersistenceAdapter,
  AuthRealmId,
  AuthTransaction,
  PasswordHash,
  PasswordHasher,
  RegistrationMode,
  TransactionContext,
} from "../src/core/index.js";

async function setup(mode: RegistrationMode = "both") {
  const createPendingRegistration = vi
    .fn<NonNullable<AuthAtomicCommands["createPendingRegistration"]>>()
    .mockResolvedValue({ ok: true, value: undefined });
  const commands: Pick<AuthAtomicCommands, "createPendingRegistration"> = {
    createPendingRegistration,
  };
  const transaction = vi.fn(
    async (
      _context: TransactionContext,
      work: (transaction: AuthTransaction) => Promise<unknown>,
    ) => {
      void _context;
      return work({ commands } as AuthTransaction);
    },
  );
  const hash = vi.fn<PasswordHasher["hash"]>().mockResolvedValue({
    ok: true,
    value: "test-hash" as PasswordHash,
  });
  const backend = await createAuthBackend({
    env: { AUTH_REGISTRATION_MODE: mode, AUTH_TRUSTED_ORIGINS: "https://example.test" },
    expectedSchemaVersion: "1",
    dependencies: {
      persistence: {
        checkCompatibility: async () => ({ ok: true, value: undefined }),
        repositoriesFor: vi.fn(),
        transaction: transaction as AuthPersistenceAdapter["transaction"],
      },
      passwordHasher: { hash, verify: vi.fn() },
    },
  });
  const authorize = vi.fn<RegistrationContext["authorize"]>().mockResolvedValue("allow");
  const context = { realmId: "realm" as AuthRealmId, operationId: "server-issued", authorize };
  return { backend, context, authorize, hash, transaction, commands, createPendingRegistration };
}

const input = {
  email: "Local@EXAMPLE.TEST",
  phone: "+1 415 555 2671",
  password: " synthetic password ",
  status: "active",
  role: "administrator",
};

it("authorizes normalized contacts, hashes the password and stages only a bounded pending account", async () => {
  const app = await setup();
  const result = await registerAccount(app.backend, app.context, input);
  expect(result).toEqual({ ok: true, value: undefined });
  expect(app.hash).toHaveBeenCalledExactlyOnceWith(input.password);
  expect(app.transaction).toHaveBeenCalledExactlyOnceWith(
    { realmId: "realm", operationId: "server-issued" },
    expect.any(Function),
  );
  const [pending] = app.createPendingRegistration.mock.calls[0]!;
  expect(pending).toEqual({
    userId: expect.stringMatching(/^[\da-f-]{36}$/u),
    identifiers: [
      { kind: "email", normalizedValue: "Local@example.test", displayValue: input.email },
      { kind: "phone", normalizedValue: "+14155552671", displayValue: input.phone },
    ],
    passwordHash: "test-hash",
    createdAt: expect.any(Number),
    expiresAt: pending.createdAt + 86_400_000,
  });
  expect(app.authorize).toHaveBeenCalledExactlyOnceWith(pending.identifiers);
  expect(app.authorize.mock.invocationCallOrder[0]!).toBeLessThan(
    app.hash.mock.invocationCallOrder[0]!,
  );
});

it.each([
  ["email-only", { email: input.email }],
  ["phone-only", { phone: input.phone }],
  ["either", { phone: input.phone }],
  ["both", { email: input.email, phone: input.phone }],
] as const)("accepts valid contacts for %s", async (mode, contacts) => {
  const app = await setup(mode);
  await expect(
    registerAccount(app.backend, app.context, { ...contacts, password: "abc" }),
  ).resolves.toMatchObject({ ok: true });
});

it.each([
  null,
  { ...input, phone: undefined },
  { ...input, email: "user@host/path" },
  { ...input, phone: "12" },
  { ...input, password: "" },
])("rejects invalid input before side effects (%j)", async (body) => {
  const app = await setup();
  await expect(registerAccount(app.backend, app.context, body)).resolves.toEqual({
    ok: false,
    error: { code: "invalid_input" },
  });
  expect(app.authorize).not.toHaveBeenCalled();
  expect(app.hash).not.toHaveBeenCalled();
  expect(app.transaction).not.toHaveBeenCalled();
});

it("denies failed admission before hashing or writing", async () => {
  const app = await setup();
  app.authorize.mockResolvedValue("deny");
  await expect(registerAccount(app.backend, app.context, input)).resolves.toEqual({
    ok: false,
    error: { code: "forbidden" },
  });
  expect(app.hash).not.toHaveBeenCalled();
  expect(app.transaction).not.toHaveBeenCalled();
});

it.each([
  "admission outage",
  "empty hash",
  "storage outage",
  "missing capability",
  "uncertain commit",
])("fails closed for %s", async (failure) => {
  const app = await setup();
  switch (failure) {
    case "admission outage":
      app.authorize.mockRejectedValue(new Error("sensitive"));
      break;
    case "empty hash":
      app.hash.mockResolvedValue({ ok: true, value: "" as PasswordHash });
      break;
    case "storage outage":
      app.transaction.mockRejectedValue(new Error("sensitive"));
      break;
    case "missing capability":
      delete app.commands.createPendingRegistration;
      break;
    case "uncertain commit":
      app.transaction.mockResolvedValue({ ok: false, error: { code: "commit_uncertain" } });
      break;
  }
  await expect(registerAccount(app.backend, app.context, input)).resolves.toEqual({
    ok: false,
    error: { code: "unavailable" },
  });
});

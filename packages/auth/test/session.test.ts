import { afterEach, expect, it, vi } from "vitest";
import {
  createAuthenticatedSession,
  createAuthBackend,
  type SessionCreationContext,
} from "../src/backend/index.js";
import {
  hashOpaqueToken,
  type AuthAtomicCommands,
  type AuthPersistenceAdapter,
  type AuthRealmId,
  type AuthRepositories,
  type AuthTransaction,
  type SessionId,
  type TransactionContext,
  type UserId,
} from "../src/core/index.js";

const realmId = "realm" as AuthRealmId;
const userId = "user" as UserId;
const authorization = { realmId, userId, authorizationVersion: 7 };
const user = { realmId, userId, status: "active", createdAt: 0, updatedAt: 0 } as const;
const hour = 3_600_000;
const day = 24 * hour;
const denied = { ok: false, error: { code: "authentication_failed" } };
const unavailable = { ok: false, error: { code: "unavailable" } };

async function setup(enableRememberMe = false) {
  const findUser = vi
    .fn<AuthRepositories["findUser"]>()
    .mockResolvedValue({ ok: true, value: user });
  const createSession = vi
    .fn<AuthAtomicCommands["createSession"]>()
    .mockResolvedValue({ ok: true, value: undefined });
  const tx = {
    repositories: { findUser },
    commands: { createSession },
  } as unknown as AuthTransaction;
  const transaction = vi.fn(
    async (
      context: TransactionContext,
      work: (transaction: AuthTransaction) => Promise<unknown>,
    ) => {
      void context;
      return work(tx);
    },
  );
  const backend = await createAuthBackend({
    env: {
      AUTH_REGISTRATION_MODE: "both",
      AUTH_TRUSTED_ORIGINS: "https://example.test",
      ...(enableRememberMe && { AUTH_REMEMBER_ME_TIMEOUT_MS: String(14 * day) }),
    },
    expectedSchemaVersion: "1",
    dependencies: {
      persistence: {
        checkCompatibility: async () => ({ ok: true, value: undefined }),
        repositoriesFor: vi.fn(),
        transaction: transaction as AuthPersistenceAdapter["transaction"],
      },
      passwordHasher: { hash: vi.fn(), verify: vi.fn() },
    },
  });
  const authorize = vi.fn<SessionCreationContext["authorize"]>().mockResolvedValue(authorization);
  const context = { realmId, operationId: "session-attempt", authorize };
  return { backend, context, authorize, createSession, findUser, transaction, tx };
}

afterEach(() => vi.restoreAllMocks());

it("commits only a digest and returns a fresh opaque bearer with safe metadata", async () => {
  const app = await setup();
  vi.spyOn(Date, "now").mockReturnValue(100);
  const first = await createAuthenticatedSession(app.backend, app.context);
  const second = await createAuthenticatedSession(app.backend, {
    ...app.context,
    operationId: "next",
  });
  expect(first.ok && second.ok).toBe(true);
  if (!first.ok || !second.ok) return;

  const { token, metadata } = first.value;
  expect(token).toMatch(/^[0-9a-f]{64}$/u);
  expect(second.value.token).not.toBe(token);
  expect(second.value.metadata.sessionId).not.toBe(metadata.sessionId);
  expect(metadata).toEqual({
    sessionId: expect.stringMatching(/^[0-9a-f-]{36}$/u),
    createdAt: 100,
    lastSeenAt: 100,
    idleExpiresAt: 100 + 12 * hour,
    absoluteExpiresAt: 100 + 7 * day,
    revokedAt: null,
  });
  expect(app.transaction).toHaveBeenNthCalledWith(
    1,
    { realmId, operationId: "session-attempt" },
    expect.any(Function),
  );
  expect(app.authorize).toHaveBeenNthCalledWith(1, app.tx);
  expect(app.findUser).toHaveBeenNthCalledWith(1, userId);
  expect(app.createSession).toHaveBeenNthCalledWith(1, {
    ...metadata,
    userId,
    authorizationVersion: 7,
    tokenHash: await hashOpaqueToken(token),
  });
});

it("waits for durable commit before releasing the bearer", async () => {
  const app = await setup();
  let releaseCommit!: () => void;
  const commit = new Promise<void>((resolve) => {
    releaseCommit = resolve;
  });
  app.transaction.mockImplementationOnce(async (_context, work) => {
    const result = await work(app.tx);
    await commit;
    return result;
  });

  const observed = vi.fn();
  const issuing = createAuthenticatedSession(app.backend, app.context).then(observed);
  await vi.waitFor(() => expect(app.createSession).toHaveBeenCalledOnce());
  expect(observed).not.toHaveBeenCalled();
  releaseCommit();
  await issuing;
  expect(observed).toHaveBeenCalledWith(expect.objectContaining({ ok: true }));
});

it("applies opt-in remember-me expiry and rejects disabled or malformed requests", async () => {
  const initial = await setup();
  for (const rememberMe of [true, "true"] as const) {
    await expect(
      createAuthenticatedSession(initial.backend, {
        ...initial.context,
        rememberMe: rememberMe as boolean,
      }),
    ).resolves.toEqual({ ok: false, error: { code: "invalid_input" } });
  }
  expect(initial.transaction).not.toHaveBeenCalled();

  const app = await setup(true);
  vi.spyOn(Date, "now").mockReturnValue(100);
  const result = await createAuthenticatedSession(app.backend, {
    ...app.context,
    rememberMe: true,
  });
  expect(result).toMatchObject({
    ok: true,
    value: { metadata: { absoluteExpiresAt: 100 + 14 * day, idleExpiresAt: 100 + 12 * hour } },
  });
});

it.each([
  null,
  { ...authorization, realmId: "other" as AuthRealmId },
  { ...authorization, authorizationVersion: -1 },
  { ...authorization, authorizationVersion: Number.NaN },
])("denies absent or invalid authentication state (%#)", async (proof) => {
  const app = await setup();
  app.authorize.mockResolvedValueOnce(proof);
  await expect(createAuthenticatedSession(app.backend, app.context)).resolves.toEqual(denied);
  expect(app.findUser).not.toHaveBeenCalled();
  expect(app.createSession).not.toHaveBeenCalled();
});

it.each([
  null,
  { ...user, status: "pending" },
  { ...user, status: "disabled" },
  { ...user, realmId: "other" as AuthRealmId },
  { ...user, userId: "other" as UserId },
] as const)(
  "denies stale or mismatched account state at the transaction boundary (%#)",
  async (value) => {
    const app = await setup();
    app.findUser.mockResolvedValueOnce({ ok: true, value });
    await expect(createAuthenticatedSession(app.backend, app.context)).resolves.toEqual(denied);
    expect(app.createSession).not.toHaveBeenCalled();
  },
);

it("withholds the token after rejection, uncertainty, replay, or adapter errors", async () => {
  const app = await setup();
  const issue = () => createAuthenticatedSession(app.backend, app.context);
  app.findUser.mockResolvedValueOnce({ ok: false, error: { code: "unavailable" } });
  await expect(issue()).resolves.toEqual(unavailable);
  app.createSession.mockResolvedValueOnce({ ok: false, error: { code: "conflict" } });
  await expect(issue()).resolves.toEqual(unavailable);
  app.transaction.mockResolvedValueOnce({ ok: false, error: { code: "commit_uncertain" } });
  await expect(issue()).resolves.toEqual(unavailable);
  app.transaction.mockResolvedValueOnce({ ok: true, value: "previous-session" as SessionId });
  await expect(issue()).resolves.toEqual(unavailable);
  app.transaction.mockRejectedValueOnce(new Error("sensitive storage details"));
  await expect(issue()).resolves.toEqual(unavailable);
});

it("withholds a bearer if its idle deadline passes before commit", async () => {
  const app = await setup();
  const clock = vi.spyOn(Date, "now").mockReturnValue(100);
  app.transaction.mockImplementationOnce(async (_context, work) => {
    const result = await work(app.tx);
    clock.mockReturnValue(100 + 12 * hour);
    return result;
  });
  await expect(createAuthenticatedSession(app.backend, app.context)).resolves.toEqual(unavailable);
});

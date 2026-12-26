import type { Request, Response } from "express";
import { afterEach, expect, it, vi } from "vitest";
import {
  createAuthBackend,
  requireAuthenticatedSession,
  retrieveAuthenticatedSession,
} from "../src/backend/index.js";
import {
  hashOpaqueToken,
  type AuthRealmId,
  type AuthRepositories,
  type AuthTransaction,
  type Session,
  type SessionId,
  type User,
  type UserId,
} from "../src/core/index.js";

const realmId = "realm" as AuthRealmId;
const userId = "user" as UserId;
const token = "a".repeat(64);
const cookie = `__Host-rittick.sid=${token}`;
const metadata = {
  sessionId: "session" as SessionId,
  createdAt: 10,
  lastSeenAt: 20,
  idleExpiresAt: 100,
  absoluteExpiresAt: 200,
  revokedAt: null,
};
const account = { realmId, userId, status: "active", createdAt: 1, updatedAt: 1 } as const;
const principal = { realmId, userId, authorizationVersion: 2, metadata };

async function setup() {
  vi.spyOn(Date, "now").mockReturnValue(50);
  const session: Session = {
    ...metadata,
    realmId,
    userId,
    authorizationVersion: 2,
    tokenHash: await hashOpaqueToken(token),
  };
  const findSessionByTokenHash = vi
    .fn<AuthRepositories["findSessionByTokenHash"]>()
    .mockResolvedValue({ ok: true, value: session });
  const findUser = vi.fn<AuthRepositories["findUser"]>().mockResolvedValue({
    ok: true,
    value: account,
  });
  const tx = {
    repositories: { findUser, findSessionByTokenHash },
    commands: {},
  } as unknown as AuthTransaction;
  const enterTransaction = vi.fn();
  const repositoriesFor = vi.fn();
  const backend = await createAuthBackend({
    env: {
      AUTH_REGISTRATION_MODE: "both",
      AUTH_TRUSTED_ORIGINS: "https://example.test",
    },
    expectedSchemaVersion: "1",
    dependencies: {
      persistence: {
        checkCompatibility: async () => ({ ok: true, value: undefined }),
        repositoriesFor,
        async transaction(context, work) {
          enterTransaction(context);
          return work(tx);
        },
      },
      passwordHasher: { hash: vi.fn(), verify: vi.fn() },
    },
  });
  const readAuthorizationVersion = vi.fn().mockResolvedValue(2);
  const context = { realmId, readAuthorizationVersion };
  return {
    backend,
    context,
    session,
    findSessionByTokenHash,
    findUser,
    enterTransaction,
    readAuthorizationVersion,
    repositoriesFor,
    tx,
  };
}

function exchange(header?: string, secure = true) {
  const request = { secure, headers: { cookie: header } } as Request;
  const response = {
    req: request,
    locals: { authSession: "stale" } as Record<string, unknown>,
    set: vi.fn().mockReturnThis(),
    status: vi.fn().mockReturnThis(),
    end: vi.fn(),
    clearCookie: vi.fn(),
  };
  return { request, response, next: vi.fn() };
}

afterEach(() => vi.restoreAllMocks());

it("reads by digest in the trusted realm and returns a frozen, secret-free context", async () => {
  const app = await setup();
  const result = await retrieveAuthenticatedSession(app.backend, token, app.context);
  expect(result).toEqual({ ok: true, value: principal });
  expect(Object.isFrozen(result.value)).toBe(true);
  expect(Object.isFrozen(result.value?.metadata)).toBe(true);
  expect(app.enterTransaction).toHaveBeenCalledExactlyOnceWith({
    realmId,
    operationId: expect.any(String),
  });
  expect(app.findSessionByTokenHash).toHaveBeenCalledExactlyOnceWith(app.session.tokenHash);
  expect(app.findUser).toHaveBeenCalledExactlyOnceWith(userId);
  expect(app.readAuthorizationVersion).toHaveBeenCalledExactlyOnceWith(app.tx, userId);
  expect(app.repositoriesFor).not.toHaveBeenCalled();
});

it.each([undefined, "bad"])(
  "skips storage for a missing or malformed bearer (%s)",
  async (input) => {
    const app = await setup();
    await expect(
      retrieveAuthenticatedSession(app.backend, input, app.context),
    ).resolves.toMatchObject({
      ok: false,
    });
    expect(app.enterTransaction).not.toHaveBeenCalled();
  },
);

it.each([
  ["absent", null],
  ["wrong realm", { realmId: "other" }],
  ["invalid digest", { tokenHash: "bad" }],
  ["different digest", { tokenHash: "b".repeat(64) }],
  ["revoked", { revokedAt: 49 }],
  ["idle deadline", { idleExpiresAt: 50 }],
  ["absolute deadline", { absoluteExpiresAt: 50 }],
  ["invalid authorization version", { authorizationVersion: -1 }],
] as const)("rejects a session with %s before reading the account", async (_name, override) => {
  const app = await setup();
  app.findSessionByTokenHash.mockResolvedValue({
    ok: true,
    value: override && ({ ...app.session, ...override } as Session),
  });
  await expect(retrieveAuthenticatedSession(app.backend, token, app.context)).resolves.toEqual({
    ok: false,
    error: { code: "authentication_failed" },
  });
  expect(app.findUser).not.toHaveBeenCalled();
});

it.each([
  null,
  { realmId: "wrong" },
  { userId: "wrong" },
  { status: "pending" },
  { status: "restricted" },
  { status: "disabled" },
  { status: "deletion_pending" },
  { status: "deleted" },
] as const)("rejects invalid account state %j", async (override) => {
  const app = await setup();
  app.findUser.mockResolvedValue({
    ok: true,
    value: override && ({ ...account, ...override } as User),
  });
  await expect(
    retrieveAuthenticatedSession(app.backend, token, app.context),
  ).resolves.toMatchObject({
    error: { code: "authentication_failed" },
  });
  expect(app.readAuthorizationVersion).not.toHaveBeenCalled();
});

it("observes authorization changes, revocation and expiry across requests", async () => {
  const app = await setup();
  const read = () => retrieveAuthenticatedSession(app.backend, token, app.context);
  expect((await read()).ok).toBe(true);
  app.readAuthorizationVersion.mockResolvedValueOnce(3);
  expect((await read()).ok).toBe(false);
  app.findSessionByTokenHash.mockResolvedValueOnce({
    ok: true,
    value: { ...app.session, revokedAt: 50 },
  });
  expect((await read()).ok).toBe(false);
  app.readAuthorizationVersion.mockImplementationOnce(async () => {
    vi.mocked(Date.now).mockReturnValue(100);
    return 2;
  });
  expect((await read()).ok).toBe(false);
});

it("exposes the session only to the matched handler and prevents response caching", async () => {
  const app = await setup();
  const middleware = requireAuthenticatedSession(app.backend, {
    resolveRealm: async () => realmId,
    readAuthorizationVersion: app.readAuthorizationVersion,
  });
  const { request, response, next } = exchange(cookie);
  await middleware(request, response as unknown as Response, next);
  expect(next).toHaveBeenCalledExactlyOnceWith();
  expect(response.locals.authSession).toEqual(principal);
  expect(response.set).toHaveBeenCalledWith("Cache-Control", "no-store");
  expect(response.status).not.toHaveBeenCalled();
});

it.each([
  [undefined, true],
  [cookie + "; " + cookie, true],
  [cookie, false],
] as const)(
  "rejects unusable cookies before resolving a realm (%s, %s)",
  async (header, secure) => {
    const app = await setup();
    const resolveRealm = vi.fn();
    const middleware = requireAuthenticatedSession(app.backend, {
      resolveRealm,
      readAuthorizationVersion: app.readAuthorizationVersion,
    });
    const { request, response, next } = exchange(header, secure);
    await middleware(request, response as unknown as Response, next);
    expect(response.status).toHaveBeenCalledWith(401);
    expect(response.locals.authSession).toBeUndefined();
    expect(resolveRealm).not.toHaveBeenCalled();
    expect(next).not.toHaveBeenCalled();
  },
);

it("clears a rejected session but preserves the cookie when storage is unavailable", async () => {
  const app = await setup();
  const resolveRealm = vi.fn().mockReturnValue(realmId);
  const middleware = requireAuthenticatedSession(app.backend, {
    resolveRealm,
    readAuthorizationVersion: app.readAuthorizationVersion,
  });
  const send = async () => {
    const { request, response, next } = exchange(cookie);
    await middleware(request, response as unknown as Response, next);
    expect(next).not.toHaveBeenCalled();
    return response;
  };
  app.findSessionByTokenHash.mockResolvedValueOnce({ ok: true, value: null });
  const denied = await send();
  expect(denied.status).toHaveBeenCalledWith(401);
  expect(denied.clearCookie).toHaveBeenCalledExactlyOnceWith("__Host-rittick.sid", {
    secure: true,
    httpOnly: true,
    path: "/",
    sameSite: "lax",
  });

  app.findSessionByTokenHash.mockResolvedValueOnce({ ok: false, error: { code: "unavailable" } });
  const outage = await send();
  expect(outage.status).toHaveBeenCalledWith(503);
  expect(outage.clearCookie).not.toHaveBeenCalled();

  app.findUser.mockRejectedValueOnce(new Error("private adapter details"));
  expect((await send()).status).toHaveBeenCalledWith(503);
  resolveRealm.mockRejectedValueOnce(new Error("private routing details"));
  expect((await send()).status).toHaveBeenCalledWith(503);
});

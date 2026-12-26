import type { Request, Response } from "express";
import { afterEach, expect, it, vi } from "vitest";
import {
  createAuthBackend,
  createLogoutHandler,
  revokeAuthenticatedSessions,
} from "../src/backend/index.js";
import {
  hashOpaqueToken,
  type AuthAtomicCommands,
  type AuthRealmId,
  type AuthRepositories,
  type AuthTransaction,
  type Session,
  type SessionId,
  type UserId,
} from "../src/core/index.js";

const realmId = "realm" as AuthRealmId;
const userId = "user" as UserId;
const sessionId = "current" as SessionId;
const deviceId = "device" as SessionId;
const token = "a".repeat(64);
const cookie = `__Host-rittick.sid=${token}`;
const current = { kind: "current" } as const;
const all = { kind: "all" } as const;
const device = { kind: "device", sessionId: deviceId } as const;
const ok = { ok: true, value: undefined } as const;
const failure = { ok: false, error: { code: "unavailable" } } as const;

async function setup() {
  const clock = vi.spyOn(Date, "now").mockReturnValue(50);
  const session: Session = {
    realmId,
    userId,
    sessionId,
    tokenHash: await hashOpaqueToken(token),
    authorizationVersion: 2,
    createdAt: 1,
    lastSeenAt: 2,
    idleExpiresAt: 100,
    absoluteExpiresAt: 200,
    revokedAt: null,
  };
  const other = {
    ...session,
    sessionId: deviceId,
    tokenHash: await hashOpaqueToken("b".repeat(64)),
  };
  const findSessionByTokenHash = vi
    .fn<AuthRepositories["findSessionByTokenHash"]>()
    .mockResolvedValue({ ok: true, value: session });
  const findOwnedSession = vi
    .fn<NonNullable<AuthRepositories["findOwnedSession"]>>()
    .mockResolvedValue({ ok: true, value: other });
  const findUser = vi.fn<AuthRepositories["findUser"]>().mockResolvedValue({
    ok: true,
    value: { realmId, userId, status: "active", createdAt: 1, updatedAt: 1 },
  });
  const revokeSession = vi.fn<AuthAtomicCommands["revokeSession"]>().mockResolvedValue(ok);
  const revokeAllSessions = vi.fn<AuthAtomicCommands["revokeAllSessions"]>().mockResolvedValue(ok);
  const repositories: AuthRepositories = {
    findUser,
    findOwnedSession,
    findSessionByTokenHash,
    findPasswordCredential: vi.fn(),
  };
  const tx = {
    repositories,
    commands: { revokeSession, revokeAllSessions },
  } as unknown as AuthTransaction;
  const enter = vi.fn();
  const acknowledge = vi.fn<() => Promise<boolean>>().mockResolvedValue(true);
  const backend = await createAuthBackend({
    env: { AUTH_REGISTRATION_MODE: "both", AUTH_TRUSTED_ORIGINS: "https://example.test" },
    expectedSchemaVersion: "1",
    dependencies: {
      passwordHasher: { hash: vi.fn(), verify: vi.fn() },
      persistence: {
        checkCompatibility: async () => ok,
        repositoriesFor: vi.fn(),
        async transaction(context, work) {
          enter(context);
          const result = await work(tx);
          return (await acknowledge())
            ? result
            : { ok: false, error: { code: "commit_uncertain" } };
        },
      },
    },
  });
  const authorizeRequest = vi.fn().mockResolvedValue(true);
  const readAuthorizationVersion = vi.fn().mockResolvedValue(2);
  const context = {
    realmId,
    operationId: "logout-operation",
    authorizeRequest,
    readAuthorizationVersion,
  };
  return {
    backend,
    context,
    clock,
    session,
    other,
    repositories,
    findOwnedSession,
    findSessionByTokenHash,
    findUser,
    revokeSession,
    revokeAllSessions,
    acknowledge,
    enter,
  };
}

function exchange(method = "POST", header = cookie) {
  const request = { method, headers: { cookie: header }, secure: true } as Request;
  const response = {
    req: request,
    set: vi.fn().mockReturnThis(),
    status: vi.fn().mockReturnThis(),
    end: vi.fn(),
    clearCookie: vi.fn(),
  };
  return {
    request,
    response,
    send: (handler: ReturnType<typeof createLogoutHandler>) =>
      handler(request, response as unknown as Response, vi.fn()),
  };
}

afterEach(() => vi.restoreAllMocks());

it("revokes the current realm-bound session by expected digest", async () => {
  const app = await setup();
  expect(await revokeAuthenticatedSessions(app.backend, token, app.context, current)).toEqual(ok);
  expect(app.enter).toHaveBeenCalledExactlyOnceWith({ realmId, operationId: "logout-operation" });
  expect(app.revokeSession).toHaveBeenCalledExactlyOnceWith({
    userId,
    sessionId,
    expectedTokenHash: app.session.tokenHash,
    now: 50,
  });
  expect(app.revokeAllSessions).not.toHaveBeenCalled();
  const [principal] = app.context.authorizeRequest.mock.calls[0]!;
  expect(principal).not.toHaveProperty("tokenHash");
  expect(principal).not.toHaveProperty("token");
});

it("revokes all sessions for the authenticated account in the same realm", async () => {
  const app = await setup();
  expect(await revokeAuthenticatedSessions(app.backend, token, app.context, all)).toEqual(ok);
  expect(app.revokeAllSessions).toHaveBeenCalledExactlyOnceWith(userId, 50);
  expect(app.revokeSession).not.toHaveBeenCalled();
});

it("revokes an owned device by its current digest", async () => {
  const app = await setup();
  expect(await revokeAuthenticatedSessions(app.backend, token, app.context, device)).toEqual(ok);
  expect(app.findOwnedSession).toHaveBeenCalledExactlyOnceWith(userId, deviceId);
  expect(app.revokeSession).toHaveBeenCalledExactlyOnceWith({
    userId,
    sessionId: deviceId,
    expectedTokenHash: app.other.tokenHash,
    now: 50,
  });
});

it.each([
  null,
  { realmId: "different" },
  { userId: "different" },
  { sessionId: "different" },
  { tokenHash: "malformed" },
] as const)("rejects a device outside the exact account-bound reference (%j)", async (override) => {
  const app = await setup();
  app.findOwnedSession.mockResolvedValue({
    ok: true,
    value: override && ({ ...app.other, ...override } as Session),
  });
  expect(await revokeAuthenticatedSessions(app.backend, token, app.context, device)).toEqual({
    ok: false,
    error: { code: "forbidden" },
  });
  expect(app.revokeSession).not.toHaveBeenCalled();
});

it("fails closed on missing device capability or read failure", async () => {
  const app = await setup();
  app.findOwnedSession.mockResolvedValueOnce(failure);
  expect(await revokeAuthenticatedSessions(app.backend, token, app.context, device)).toEqual(
    failure,
  );
  delete app.repositories.findOwnedSession;
  expect(await revokeAuthenticatedSessions(app.backend, token, app.context, device)).toEqual(
    failure,
  );
  expect(app.revokeSession).not.toHaveBeenCalled();
});

it("rejects malformed, revoked, and stale actor credentials and expiry before mutation", async () => {
  const app = await setup();
  const logout = (bearer = token) =>
    revokeAuthenticatedSessions(app.backend, bearer, app.context, all);
  const denied = { ok: false, error: { code: "authentication_failed" } };
  expect(await logout("malformed")).toEqual(denied);
  expect(app.enter).not.toHaveBeenCalled();
  app.findSessionByTokenHash.mockResolvedValueOnce({
    ok: true,
    value: { ...app.session, revokedAt: 40 },
  });
  expect(await logout()).toEqual(denied);
  app.context.readAuthorizationVersion.mockResolvedValueOnce(3);
  expect(await logout()).toEqual(denied);
  app.context.authorizeRequest.mockImplementationOnce(() => {
    app.clock.mockReturnValue(100);
    return true;
  });
  expect(await logout()).toEqual(denied);
  expect(app.revokeAllSessions).not.toHaveBeenCalled();
});

it("does not acknowledge a command failure or a rejected commit", async () => {
  const app = await setup();
  const logout = () => revokeAuthenticatedSessions(app.backend, token, app.context, current);
  app.revokeSession.mockResolvedValueOnce({ ok: false, error: { code: "retryable_conflict" } });
  expect(await logout()).toEqual(failure);
  app.acknowledge.mockResolvedValueOnce(false);
  expect(await logout()).toEqual(failure);
  app.context.authorizeRequest.mockRejectedValueOnce(new Error("private details"));
  expect(await logout()).toEqual(failure);
});

it("clears the cookie only after durable acknowledgement", async () => {
  const app = await setup();
  let finishCommit!: (committed: boolean) => void;
  let reachedCommit!: () => void;
  const atCommit = new Promise<void>((resolve) => {
    reachedCommit = resolve;
  });
  app.acknowledge.mockImplementationOnce(
    () =>
      new Promise((resolve) => {
        finishCommit = resolve;
        reachedCommit();
      }),
  );
  const handler = createLogoutHandler(app.backend, { ...app.context, resolveRealm: () => realmId });
  const client = exchange();
  const pending = client.send(handler);
  await atCommit;
  expect(client.response.clearCookie).not.toHaveBeenCalled();
  expect(client.response.end).not.toHaveBeenCalled();
  finishCommit(true);
  await pending;
  expect(client.response.set).toHaveBeenCalledWith("Cache-Control", "no-store");
  expect(client.response.clearCookie).toHaveBeenCalledExactlyOnceWith("__Host-rittick.sid", {
    secure: true,
    httpOnly: true,
    path: "/",
    sameSite: "lax",
  });
  expect(client.response.status).toHaveBeenCalledWith(204);
});

it("rejects unsafe methods, unusable cookies, denied guards and unresolved commits without clearing", async () => {
  const app = await setup();
  const resolveRealm = vi.fn().mockReturnValue(realmId);
  const handler = createLogoutHandler(app.backend, { ...app.context, resolveRealm }, "all");
  const send = async (status: number, method?: string, header?: string) => {
    const client = exchange(method, header);
    await client.send(handler);
    expect(client.response.status).toHaveBeenCalledWith(status);
    expect(client.response.clearCookie).not.toHaveBeenCalled();
    return client.response;
  };
  expect((await send(405, "GET")).set).toHaveBeenCalledWith("Allow", "POST");
  await send(401, "POST", "");
  expect(resolveRealm).not.toHaveBeenCalled();
  app.context.authorizeRequest.mockResolvedValueOnce(false);
  await send(403);
  expect(app.revokeAllSessions).not.toHaveBeenCalled();
  app.findSessionByTokenHash.mockResolvedValueOnce({ ok: true, value: null });
  await send(401);
  app.acknowledge.mockResolvedValueOnce(false);
  await send(503);
  expect(app.revokeAllSessions).toHaveBeenCalledExactlyOnceWith(userId, 50);
  resolveRealm.mockRejectedValueOnce(new Error("private routing details"));
  await send(503);
});

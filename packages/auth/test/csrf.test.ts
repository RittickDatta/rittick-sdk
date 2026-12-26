import type { CookieOptions, Request, Response } from "express";
import { afterEach, expect, it, vi } from "vitest";
import {
  clearPreAuthCsrfCookie,
  createPreAuthCsrfTokenHandler,
  createSessionCsrfTokenHandler,
  hasTrustedOrigin,
  parseAuthEnvironment,
  requirePreAuthCsrf,
  requireSessionCsrf,
  validatePreAuthCsrf,
  validateSessionCsrf,
  type AuthenticatedSession,
} from "../src/backend/index.js";
import type { AuthRealmId, SessionId, UserId } from "../src/core/index.js";

const origin = "https://app.example.test";
const sibling = "https://other.example.test";
const config = parseAuthEnvironment({
  AUTH_REGISTRATION_MODE: "both",
  AUTH_TRUSTED_ORIGINS: `${origin},${sibling}`,
});
const local = parseAuthEnvironment({
  AUTH_REGISTRATION_MODE: "both",
  AUTH_TRANSPORT: "localhost-http",
  AUTH_TRUSTED_ORIGINS: "http://localhost:3000",
  NODE_ENV: "development",
});
const now = 1_000;
const token = "a".repeat(64);
const sessionCookie = `${config.cookie.name}=${token}`;
const session: AuthenticatedSession = {
  realmId: "realm" as AuthRealmId,
  userId: "user" as UserId,
  authorizationVersion: 1,
  metadata: {
    sessionId: "session" as SessionId,
    createdAt: 0,
    lastSeenAt: 0,
    idleExpiresAt: now + 60_000,
    absoluteExpiresAt: now + 120_000,
    revokedAt: null,
  },
};

function exchange({
  origins = [origin],
  proofs = [],
  cookie = sessionCookie,
  method = "POST",
  secure = true,
  hostname = "localhost",
  peer = "127.0.0.1",
  headersSent = false,
}: {
  origins?: readonly string[];
  proofs?: readonly string[];
  cookie?: string;
  method?: string;
  secure?: boolean;
  hostname?: string;
  peer?: string;
  headersSent?: boolean;
} = {}) {
  const request = {
    method,
    headersDistinct: { origin: origins, "x-rittick-csrf": proofs },
    headers: { cookie },
    secure,
    hostname,
    protocol: secure ? "https" : "http",
    socket: { remoteAddress: peer },
  } as unknown as Request;
  const response = {
    req: request,
    headersSent,
    locals: { authSession: session } as Record<string, unknown>,
    set: vi.fn().mockReturnThis(),
    status: vi.fn().mockReturnThis(),
    end: vi.fn(),
    json: vi.fn<(body: { csrfToken: string }) => void>(),
    cookie: vi.fn<(name: string, value: string, options: CookieOptions) => void>(),
    clearCookie: vi.fn(),
  };
  const next = vi.fn();
  return {
    request,
    response,
    next,
    send: (handler: ReturnType<typeof requireSessionCsrf>) =>
      handler(request, response as unknown as Response, next),
  };
}

function issuePreAuth() {
  const client = exchange();
  client.send(createPreAuthCsrfTokenHandler(config));
  const [name, nonce, options] = client.response.cookie.mock.calls[0]!;
  const [{ csrfToken }] = client.response.json.mock.calls[0]!;
  return { cookie: `${name}=${nonce}`, csrfToken, options, nonce, client };
}

afterEach(() => vi.restoreAllMocks());

it.each([
  [],
  ["null"],
  ["https://sibling.example.test"],
  [origin + "/"],
  [origin + ":443"],
  [origin + ", " + sibling],
  [origin, sibling],
  [origin, origin],
  ["http://app.example.test"],
])("rejects a missing, ambiguous or untrusted Origin (%j)", (...origins) => {
  expect(hasTrustedOrigin(exchange({ origins }).request, config)).toBe(false);
});

it("matches the exact configured Origin", () => {
  expect(hasTrustedOrigin(exchange().request, config)).toBe(true);
  expect(hasTrustedOrigin(exchange({ origins: [sibling] }).request, config)).toBe(true);
});

it("issues and validates an origin- and session-bound proof", () => {
  vi.spyOn(Date, "now").mockReturnValue(now);
  const client = exchange();
  client.send(createSessionCsrfTokenHandler(config));
  const [{ csrfToken }] = client.response.json.mock.calls[0]!;
  expect(csrfToken).toMatch(/^[0-9a-f]{64}$/);
  expect(csrfToken).not.toBe(token);
  expect(client.response.set).toHaveBeenCalledWith("Cache-Control", "no-store");
  const proof = { proofs: [csrfToken] };
  expect(validateSessionCsrf(exchange(proof).request, config, session)).toBe(true);
  const denied = [
    { ...proof, origins: [sibling] },
    { ...proof, origins: ["https://malicious.example.test"] },
    { ...proof, cookie: config.cookie.name + "=" + "b".repeat(64) },
    { ...proof, cookie: sessionCookie + "; " + sessionCookie },
    { ...proof, secure: false },
    { proofs: [csrfToken, csrfToken] },
    { proofs: [csrfToken + ", " + csrfToken] },
    { proofs: ["b".repeat(64)] },
    { proofs: [] },
  ];
  for (const request of denied) {
    expect(validateSessionCsrf(exchange(request).request, config, session)).toBe(false);
  }
  expect(
    validateSessionCsrf(exchange(proof).request, config, {
      ...session,
      metadata: { ...session.metadata, sessionId: "rotated" as SessionId },
    }),
  ).toBe(false);
  expect(
    validateSessionCsrf(exchange(proof).request, config, {
      ...session,
      realmId: "other" as AuthRealmId,
    }),
  ).toBe(false);
  vi.mocked(Date.now).mockReturnValue(session.metadata.idleExpiresAt);
  expect(validateSessionCsrf(exchange(proof).request, config, session)).toBe(false);
});

it("requires POST, an authenticated session, a valid cookie and trusted Origin to issue a session proof", () => {
  vi.spyOn(Date, "now").mockReturnValue(now);
  const issue = createSessionCsrfTokenHandler(config);
  const get = exchange({ method: "GET" });
  get.send(issue);
  expect(get.response.status).toHaveBeenCalledWith(405);
  expect(get.response.set).toHaveBeenCalledWith("Allow", "POST");
  const noSession = exchange();
  delete noSession.response.locals.authSession;
  for (const client of [noSession, exchange({ origins: [] }), exchange({ cookie: "" })]) {
    client.send(issue);
    expect(client.response.status).toHaveBeenCalledWith(403);
    expect(client.response.json).not.toHaveBeenCalled();
  }
});

it("allows protected mutation handlers only after validating their session proof", () => {
  vi.spyOn(Date, "now").mockReturnValue(now);
  const bootstrap = exchange();
  bootstrap.send(createSessionCsrfTokenHandler(config));
  const [{ csrfToken }] = bootstrap.response.json.mock.calls[0]!;
  const guard = requireSessionCsrf(config);
  const valid = exchange({ proofs: [csrfToken] });
  valid.send(guard);
  expect(valid.next).toHaveBeenCalledExactlyOnceWith();
  const noSession = exchange({ proofs: [csrfToken] });
  delete noSession.response.locals.authSession;
  for (const client of [noSession, exchange()]) {
    client.send(guard);
    expect(client.response.status).toHaveBeenCalledWith(403);
    expect(client.next).not.toHaveBeenCalled();
  }
});

it("issues an independent short-lived host cookie and pre-login proof", () => {
  const clock = vi.spyOn(Date, "now").mockReturnValue(now);
  const { cookie, csrfToken, nonce, options, client } = issuePreAuth();
  expect(cookie).toBe(`__Host-rittick.sid.csrf=${nonce}`);
  expect(options).toEqual({
    secure: true,
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    expires: new Date(now + 600_000),
  });
  expect(csrfToken).not.toContain(nonce);
  expect(client.response.set).toHaveBeenCalledWith("Cache-Control", "no-store");
  const login = exchange({ cookie, proofs: [csrfToken] });
  login.send(requirePreAuthCsrf(config));
  expect(login.next).toHaveBeenCalledExactlyOnceWith();
  clock.mockReturnValue(now + 600_000);
  expect(validatePreAuthCsrf(login.request, config)).toBe(false);
});

it("rejects replaced cookies, cross-origin submissions and tampered or ambiguous pre-login proofs", () => {
  vi.spyOn(Date, "now").mockReturnValue(now);
  const old = issuePreAuth();
  const fresh = issuePreAuth();
  expect(fresh.cookie).not.toBe(old.cookie);
  const proof = { cookie: old.cookie, proofs: [old.csrfToken] };
  const [, mac] = old.csrfToken.split(".");
  const denied = [
    { ...proof, cookie: fresh.cookie },
    { ...proof, cookie: sessionCookie },
    { ...proof, cookie: old.cookie + "; " + old.cookie },
    { ...proof, origins: [sibling] },
    { ...proof, origins: [] },
    { ...proof, secure: false },
    { ...proof, proofs: [] },
    { ...proof, proofs: [old.csrfToken, old.csrfToken] },
    { ...proof, proofs: [old.csrfToken + ", " + old.csrfToken] },
    { ...proof, proofs: [`0601000.${mac}`] },
    { ...proof, proofs: [`600999.${mac}`] },
    { ...proof, proofs: [`999999999999999999999.${mac}`] },
    { ...proof, proofs: ["b".repeat(64)] },
  ];
  for (const request of denied) {
    const client = exchange(request);
    client.send(requirePreAuthCsrf(config));
    expect(client.response.status).toHaveBeenCalledWith(403);
    expect(client.next).not.toHaveBeenCalled();
  }
  expect(
    validateSessionCsrf(
      exchange({
        cookie: sessionCookie,
        proofs: [old.csrfToken],
      }).request,
      config,
      session,
    ),
  ).toBe(false);
});

it("enforces Origin and cookie transport for pre-login bootstrap and clearing", () => {
  const issue = createPreAuthCsrfTokenHandler(config);
  const get = exchange({ method: "GET" });
  get.send(issue);
  expect(get.response.status).toHaveBeenCalledWith(405);
  for (const client of [exchange({ origins: ["null"] }), exchange({ secure: false })]) {
    client.send(issue);
    expect(client.response.status).toHaveBeenCalledWith(403);
    expect(client.response.cookie).not.toHaveBeenCalled();
  }
  const client = exchange();
  expect(clearPreAuthCsrfCookie(client.response as unknown as Response, config)).toBe(true);
  expect(client.response.clearCookie).toHaveBeenCalledExactlyOnceWith("__Host-rittick.sid.csrf", {
    secure: true,
    httpOnly: true,
    path: "/",
    sameSite: "lax",
  });
  for (const blocked of [exchange({ secure: false }), exchange({ headersSent: true })]) {
    expect(clearPreAuthCsrfCookie(blocked.response as unknown as Response, config)).toBe(false);
    expect(blocked.response.clearCookie).not.toHaveBeenCalled();
  }
});

it("uses a separate non-prefixed cookie only for explicit loopback HTTP", () => {
  const settings = { secure: false, origins: ["http://localhost:3000"] };
  const issue = createPreAuthCsrfTokenHandler(local);
  const client = exchange(settings);
  client.send(issue);
  const [name, nonce, options] = client.response.cookie.mock.calls[0]!;
  const [{ csrfToken }] = client.response.json.mock.calls[0]!;
  expect(name).toBe("rittick.sid.csrf");
  expect(options.secure).toBe(false);
  expect(
    validatePreAuthCsrf(
      exchange({
        ...settings,
        cookie: `${name}=${nonce}`,
        proofs: [csrfToken],
      }).request,
      local,
    ),
  ).toBe(true);
  const external = exchange({ ...settings, peer: "192.0.2.1" });
  external.send(issue);
  expect(external.response.status).toHaveBeenCalledWith(403);
});

import type { Request, Response } from "express";
import { afterEach, expect, it, vi } from "vitest";
import {
  clearSessionCookie,
  parseAuthEnvironment,
  readSessionCookie,
  setSessionCookie,
  type CreatedSession,
} from "../src/backend/index.js";
import type { RawToken, SessionId } from "../src/core/index.js";

const token = "a".repeat(64) as RawToken;
const session: CreatedSession = {
  token,
  metadata: {
    sessionId: "id" as SessionId,
    createdAt: 1_000,
    lastSeenAt: 1_000,
    idleExpiresAt: 10_000,
    absoluteExpiresAt: 20_000,
    revokedAt: null,
  },
};
const env = { AUTH_REGISTRATION_MODE: "both", AUTH_TRUSTED_ORIGINS: "https://example.test" };
const production = parseAuthEnvironment(env);
const local = parseAuthEnvironment({
  ...env,
  AUTH_TRANSPORT: "localhost-http",
  NODE_ENV: "development",
  AUTH_TRUSTED_ORIGINS: "http://localhost:3000",
});

function exchange({
  secure = true,
  hostname = "example.test",
  peer = "127.0.0.1",
  cookie,
  headersSent = false,
}: {
  secure?: boolean;
  hostname?: string;
  peer?: string;
  cookie?: string;
  headersSent?: boolean;
} = {}) {
  const request = {
    secure,
    hostname,
    protocol: secure ? "https" : "http",
    socket: { remoteAddress: peer },
    headers: { cookie },
  } as unknown as Request;
  const set = vi.fn();
  const clear = vi.fn();
  const response = {
    req: request,
    cookie: set,
    clearCookie: clear,
    headersSent,
  } as unknown as Response;
  return { request, response, set, clear };
}

afterEach(() => vi.restoreAllMocks());

it("sets and clears a secure host-only browser-session cookie with matching attributes", () => {
  vi.spyOn(Date, "now").mockReturnValue(2_000);
  const { response, set, clear } = exchange();
  const options = { secure: true, httpOnly: true, path: "/", sameSite: "lax" };
  expect(setSessionCookie(response, production, session)).toBe(true);
  expect(clearSessionCookie(response, production)).toBe(true);
  expect(set).toHaveBeenCalledExactlyOnceWith("__Host-rittick.sid", token, options);
  expect(clear).toHaveBeenCalledExactlyOnceWith("__Host-rittick.sid", options);
});

it("sets Strict and caps remember-me expiry by the committed absolute deadline", () => {
  vi.spyOn(Date, "now").mockReturnValue(2_000);
  const config = parseAuthEnvironment({
    ...env,
    AUTH_COOKIE_SAME_SITE: "Strict",
    AUTH_REMEMBER_ME_TIMEOUT_MS: "1209600000",
  });
  const { response, set } = exchange();
  expect(setSessionCookie(response, config, { ...session, rememberMe: true })).toBe(true);
  expect(set).toHaveBeenCalledExactlyOnceWith("__Host-rittick.sid", token, {
    secure: true,
    httpOnly: true,
    path: "/",
    sameSite: "strict",
    expires: new Date(20_000),
  });
  expect(setSessionCookie(response, production, { ...session, rememberMe: true })).toBe(false);
});

it.each([
  { ...session, token: "bad" as RawToken },
  { ...session, metadata: { ...session.metadata, revokedAt: 2_000 } },
  { ...session, metadata: { ...session.metadata, idleExpiresAt: 2_000 } },
  { ...session, metadata: { ...session.metadata, absoluteExpiresAt: 2_000 } },
])("refuses invalid, expired or revoked sessions (%#)", (value) => {
  vi.spyOn(Date, "now").mockReturnValue(2_000);
  const { response, set } = exchange();
  expect(setSessionCookie(response, production, value)).toBe(false);
  expect(set).not.toHaveBeenCalled();
});

it("refuses cookies over production HTTP and skips writes after headers are sent", () => {
  const insecure = exchange({ secure: false, cookie: `__Host-rittick.sid=${token}` });
  const sent = exchange({ headersSent: true });
  expect(readSessionCookie(insecure.request, production)).toBeUndefined();
  for (const { response, set, clear } of [insecure, sent]) {
    expect(setSessionCookie(response, production, session)).toBe(false);
    expect(clearSessionCookie(response, production)).toBe(false);
    expect(set).not.toHaveBeenCalled();
    expect(clear).not.toHaveBeenCalled();
  }
});

it.each(["127.0.0.1", "::1", "::ffff:127.0.0.1"])(
  "uses the separate localhost cookie for %s",
  (peer) => {
    vi.spyOn(Date, "now").mockReturnValue(2_000);
    const { request, response, set, clear } = exchange({
      secure: false,
      hostname: "localhost",
      peer,
      cookie: `rittick.sid=${token}`,
    });
    const attributes = { secure: false, httpOnly: true, path: "/", sameSite: "lax" };
    expect(setSessionCookie(response, local, session)).toBe(true);
    expect(set).toHaveBeenCalledExactlyOnceWith("rittick.sid", token, attributes);
    expect(readSessionCookie(request, local)).toBe(token);
    expect(clearSessionCookie(response, local)).toBe(true);
    expect(clear).toHaveBeenCalledExactlyOnceWith("rittick.sid", attributes);
  },
);

it.each([
  { secure: false, hostname: "localhost", peer: "192.0.2.1" },
  { secure: false, hostname: "example.test" },
  { secure: true, hostname: "localhost" },
])("refuses the development cookie outside local HTTP (%#)", (options) => {
  const { request, response } = exchange({ ...options, cookie: `rittick.sid=${token}` });
  expect(readSessionCookie(request, local)).toBeUndefined();
  expect(setSessionCookie(response, local, session)).toBe(false);
  expect(clearSessionCookie(response, local)).toBe(false);
});

it("reads only the exact canonical production cookie in a multi-cookie header", () => {
  const { request } = exchange({
    cookie: `rittick.sid=ignored; __Host-rittick.sid=${token}; preferences=1`,
  });
  expect(readSessionCookie(request, production)).toBe(token);
});

it.each([
  undefined,
  "other=a",
  "__Host-rittick.sid",
  "__Host-rittick.sid=%61",
  `__Host-rittick.sid="${token}"`,
  `__Host-rittick.sid=${token.toUpperCase()}`,
  `__Host-rittick.sid=${token}; __Host-rittick.sid=${token}`,
])("rejects missing, noncanonical or ambiguous cookies (%#)", (cookie) => {
  const { request } = exchange(cookie === undefined ? {} : { cookie });
  expect(readSessionCookie(request, production)).toBeUndefined();
});

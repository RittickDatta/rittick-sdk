import type { CookieOptions, Request, Response } from "express";
import { isSessionTimeValid, type RawToken } from "../core/index.js";
import { isOpaqueToken } from "../core/tokens.js";
import type { AuthEnvironmentConfig } from "./environment.js";
import type { CreatedSession } from "./session.js";

export function permitsCookie(request: Request, config: AuthEnvironmentConfig): boolean {
  if (config.cookie.secure) return request.secure;

  const peer = request.socket.remoteAddress;
  return (
    request.protocol === "http" &&
    request.hostname === "localhost" &&
    (peer === "127.0.0.1" || peer === "::1" || peer === "::ffff:127.0.0.1")
  );
}

export function cookieOptions(config: AuthEnvironmentConfig): CookieOptions {
  return {
    secure: config.cookie.secure,
    httpOnly: true,
    path: "/",
    sameSite: config.cookie.sameSite === "Strict" ? "strict" : "lax",
  };
}

/** Set the cookie for a newly committed session on an allowed transport. */
export function setSessionCookie(
  response: Response,
  config: AuthEnvironmentConfig,
  session: CreatedSession,
): boolean {
  const now = Date.now();
  if (
    response.headersSent ||
    !permitsCookie(response.req, config) ||
    !isOpaqueToken(session.token) ||
    !isSessionTimeValid(session.metadata, now)
  ) {
    return false;
  }

  const options = cookieOptions(config);
  if (session.rememberMe === true) {
    const lifetime = config.policy.rememberMeTimeoutMs;
    if (lifetime === null) return false;

    const expires = new Date(
      Math.min(session.metadata.absoluteExpiresAt, session.metadata.createdAt + lifetime),
    );
    if (!(expires.getTime() > now)) return false;
    options.expires = expires;
  }
  response.cookie(config.cookie.name, session.token, options);
  return true;
}

/** Read one canonical bearer from the configured cookie on an allowed transport. */
export function readSessionCookie(
  request: Request,
  config: AuthEnvironmentConfig,
): RawToken | undefined {
  if (!permitsCookie(request, config)) return undefined;

  return readOpaqueCookie(request, config.cookie.name);
}

export function readOpaqueCookie(request: Request, cookieName: string): RawToken | undefined {
  let token: RawToken | undefined;
  for (const field of (request.headers.cookie ?? "").split(";")) {
    const pair = field.trim();
    const separator = pair.indexOf("=");
    const name = separator === -1 ? pair : pair.slice(0, separator).trimEnd();
    if (name !== cookieName) continue;

    const value = separator === -1 ? undefined : pair.slice(separator + 1);
    if (token !== undefined || !isOpaqueToken(value)) return undefined;
    token = value;
  }
  return token;
}

/** Expire the configured host-only cookie without changing its scope. */
export function clearSessionCookie(response: Response, config: AuthEnvironmentConfig): boolean {
  if (response.headersSent || !permitsCookie(response.req, config)) return false;

  response.clearCookie(config.cookie.name, cookieOptions(config));
  return true;
}

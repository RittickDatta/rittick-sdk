import { createHmac, timingSafeEqual } from "node:crypto";
import type { Request, RequestHandler, Response } from "express";
import { generateOpaqueToken, isSessionTimeValid, type RawToken } from "../core/index.js";
import { isOpaqueToken } from "../core/tokens.js";
import type { AuthEnvironmentConfig } from "./environment.js";
import type { AuthenticatedSession } from "./session-authentication.js";
import {
  cookieOptions,
  permitsCookie,
  readOpaqueCookie,
  readSessionCookie,
} from "./session-cookie.js";

const proofHeader = "x-rittick-csrf";
const preAuthLifetimeMs = 10 * 60 * 1000;

function singleHeader(request: Request, name: string): string | undefined {
  const values = request.headersDistinct[name];
  return values?.length === 1 ? values[0] : undefined;
}

function trustedOrigin(request: Request, config: AuthEnvironmentConfig): string | undefined {
  const origin = singleHeader(request, "origin");
  return origin !== undefined && config.trustedOrigins.includes(origin) ? origin : undefined;
}

/** An exact canonical Origin from the configured allowlist is required. */
export function hasTrustedOrigin(request: Request, config: AuthEnvironmentConfig): boolean {
  return trustedOrigin(request, config) !== undefined;
}

function signProof(secret: RawToken, claims: readonly (string | number)[]): Buffer {
  return createHmac("sha256", Buffer.from(secret, "hex")).update(JSON.stringify(claims)).digest();
}

function matchesProof(proof: string | undefined, expected: Buffer): boolean {
  return isOpaqueToken(proof) && timingSafeEqual(Buffer.from(proof, "hex"), expected);
}

function sessionProof(
  request: Request,
  config: AuthEnvironmentConfig,
  session: AuthenticatedSession,
): Buffer | undefined {
  const origin = trustedOrigin(request, config);
  const secret = readSessionCookie(request, config);
  if (!origin || !secret || !isSessionTimeValid(session.metadata, Date.now())) return undefined;

  return signProof(secret, [
    "rittick/session-csrf/v1",
    origin,
    session.realmId,
    session.userId,
    session.metadata.sessionId,
  ]);
}

/** Validate the request's origin and proof for the server-authenticated session. */
export function validateSessionCsrf(
  request: Request,
  config: AuthEnvironmentConfig,
  session: AuthenticatedSession,
): boolean {
  const expected = sessionProof(request, config, session);
  return expected !== undefined && matchesProof(singleHeader(request, proofHeader), expected);
}

/** Mount after session authentication on protected mutation routes. */
export function requireSessionCsrf(config: AuthEnvironmentConfig): RequestHandler {
  return (request, response, next) => {
    const session: AuthenticatedSession | undefined = response.locals.authSession;
    if (!session || !validateSessionCsrf(request, config, session)) {
      response.set("Cache-Control", "no-store").status(403).end();
      return;
    }
    next();
  };
}

/** Mount on POST after session authentication. The proof is scoped to that session and origin. */
export function createSessionCsrfTokenHandler(config: AuthEnvironmentConfig): RequestHandler {
  return (request, response) => {
    if (!beginProofResponse(request, response)) return;

    const session: AuthenticatedSession | undefined = response.locals.authSession;
    const proof = session && sessionProof(request, config, session);
    if (!proof) {
      response.status(403).end();
      return;
    }
    response.json({ csrfToken: proof.toString("hex") });
  };
}

function preAuthCookieName(config: AuthEnvironmentConfig): string {
  return `${config.cookie.name}.csrf`;
}

function beginProofResponse(request: Request, response: Response): boolean {
  response.set("Cache-Control", "no-store");
  if (request.method === "POST") return true;
  response.set("Allow", "POST").status(405).end();
  return false;
}

/** Bootstrap a short-lived pre-login proof and an independent HttpOnly cookie. */
export function createPreAuthCsrfTokenHandler(config: AuthEnvironmentConfig): RequestHandler {
  return (request, response) => {
    if (!beginProofResponse(request, response)) return;

    const origin = trustedOrigin(request, config);
    if (!origin || !permitsCookie(request, config)) {
      response.status(403).end();
      return;
    }

    const nonce = generateOpaqueToken();
    const expiresAt = Date.now() + preAuthLifetimeMs;
    const proof = signProof(nonce, ["rittick/pre-auth-csrf/v1", origin, expiresAt]);
    response.cookie(preAuthCookieName(config), nonce, {
      ...cookieOptions(config),
      expires: new Date(expiresAt),
    });
    response.json({ csrfToken: `${expiresAt}.${proof.toString("hex")}` });
  };
}

/** Validate the pre-login cookie and proof before processing browser login. */
export function validatePreAuthCsrf(request: Request, config: AuthEnvironmentConfig): boolean {
  const origin = trustedOrigin(request, config);
  if (!origin || !permitsCookie(request, config)) return false;

  const nonce = readOpaqueCookie(request, preAuthCookieName(config));
  const value = singleHeader(request, proofHeader);
  if (!nonce || !value || value.length > 81) return false;

  const separator = value.indexOf(".");
  const expiresAt = Number(value.slice(0, separator));
  const now = Date.now();
  if (
    separator < 1 ||
    String(expiresAt) !== value.slice(0, separator) ||
    !Number.isSafeInteger(expiresAt) ||
    expiresAt <= now ||
    expiresAt - now > preAuthLifetimeMs
  ) {
    return false;
  }
  return matchesProof(
    value.slice(separator + 1),
    signProof(nonce, ["rittick/pre-auth-csrf/v1", origin, expiresAt]),
  );
}

/** Mount before credential handling on browser login routes. */
export function requirePreAuthCsrf(config: AuthEnvironmentConfig): RequestHandler {
  return (request, response, next) => {
    if (!validatePreAuthCsrf(request, config)) {
      response.set("Cache-Control", "no-store").status(403).end();
      return;
    }
    next();
  };
}

/** Clear the pre-login cookie after a successful session establishment. */
export function clearPreAuthCsrfCookie(response: Response, config: AuthEnvironmentConfig): boolean {
  if (response.headersSent || !permitsCookie(response.req, config)) return false;
  response.clearCookie(preAuthCookieName(config), cookieOptions(config));
  return true;
}

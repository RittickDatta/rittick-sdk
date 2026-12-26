export { createAuthBackend } from "./backend.js";
export type { AuthBackend, AuthBackendDependencies, AuthBackendOptions } from "./backend.js";
export {
  clearPreAuthCsrfCookie,
  createPreAuthCsrfTokenHandler,
  createSessionCsrfTokenHandler,
  hasTrustedOrigin,
  requirePreAuthCsrf,
  requireSessionCsrf,
  validatePreAuthCsrf,
  validateSessionCsrf,
} from "./csrf.js";
export { parseAuthEnvironment } from "./environment.js";
export type { AuthEnvironmentConfig } from "./environment.js";
export { verifyPasswordLogin } from "./login.js";
export type { PasswordLoginContext, PasswordLoginResult, VerifiedPasswordLogin } from "./login.js";
export { createArgon2idPasswordHasher } from "./password-hasher.js";
export { registerAccount } from "./registration.js";
export type { RegistrationContext, RegistrationResult } from "./registration.js";
export { createAuthRouter } from "./router.js";
export {
  requireAuthenticatedSession,
  retrieveAuthenticatedSession,
} from "./session-authentication.js";
export type {
  AuthenticatedSession,
  SessionAuthenticationContext,
  SessionAuthenticationResult,
  SessionMiddlewareOptions,
} from "./session-authentication.js";
export { clearSessionCookie, readSessionCookie, setSessionCookie } from "./session-cookie.js";
export { createLogoutHandler, revokeAuthenticatedSessions } from "./session-revocation.js";
export type {
  LogoutHandlerOptions,
  SessionRevocationContext,
  SessionRevocationResult,
  SessionRevocationTarget,
} from "./session-revocation.js";
export { createAuthenticatedSession } from "./session.js";
export type {
  CreatedSession,
  SessionAuthorization,
  SessionCreationContext,
  SessionCreationResult,
} from "./session.js";

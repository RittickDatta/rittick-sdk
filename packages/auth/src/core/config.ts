const hourMs = 60 * 60 * 1000;
const dayMs = 24 * hourMs;

export type RegistrationMode = "email-only" | "phone-only" | "either" | "both";

export interface AuthConfig {
  readonly registrationMode: RegistrationMode;
  readonly idleTimeoutMs: number;
  readonly absoluteTimeoutMs: number;
  /** Null disables remember-me. An explicit duration opts in. */
  readonly rememberMeTimeoutMs: number | null;
}

/** Validate policy values supplied by an application or an environment adapter. */
export function parseAuthConfig(input: {
  readonly registrationMode: unknown;
  readonly idleTimeoutMs?: unknown;
  readonly absoluteTimeoutMs?: unknown;
  readonly rememberMeTimeoutMs?: unknown;
}): AuthConfig {
  const {
    registrationMode,
    idleTimeoutMs: idle = 12 * hourMs,
    absoluteTimeoutMs: absolute = 7 * dayMs,
    rememberMeTimeoutMs: rememberMe = null,
  } = input;
  if (
    registrationMode !== "email-only" &&
    registrationMode !== "phone-only" &&
    registrationMode !== "either" &&
    registrationMode !== "both"
  ) {
    throw new TypeError("registrationMode must be email-only, phone-only, either or both");
  }

  const idleTimeoutMs = duration(idle, "idleTimeoutMs");
  const absoluteTimeoutMs = duration(absolute, "absoluteTimeoutMs");
  if (idleTimeoutMs > absoluteTimeoutMs) {
    throw new TypeError("idleTimeoutMs must not exceed absoluteTimeoutMs");
  }

  const rememberMeTimeoutMs =
    rememberMe === null ? null : duration(rememberMe, "rememberMeTimeoutMs");
  if (
    rememberMeTimeoutMs !== null &&
    (rememberMeTimeoutMs < absoluteTimeoutMs || rememberMeTimeoutMs > 30 * dayMs)
  ) {
    throw new TypeError("rememberMeTimeoutMs must be between absoluteTimeoutMs and 30 days");
  }

  return { registrationMode, idleTimeoutMs, absoluteTimeoutMs, rememberMeTimeoutMs };
}

function duration(value: unknown, field: string): number {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value <= 0) {
    throw new TypeError(`${field} must be a positive safe integer in milliseconds`);
  }
  return value;
}

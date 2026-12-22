import { parseAuthConfig, type AuthConfig } from "../core/index.js";

export interface AuthEnvironmentConfig {
  readonly policy: AuthConfig;
  readonly trustedOrigins: readonly string[];
  readonly cookie: {
    readonly name: string;
    readonly secure: boolean;
    readonly httpOnly: true;
    readonly path: "/";
    readonly sameSite: "Lax" | "Strict";
  };
}

/** Read only the supplied environment. Validation errors identify fields, never values. */
export function parseAuthEnvironment(
  env: Readonly<Record<string, string | undefined>>,
): AuthEnvironmentConfig {
  const transport = env.AUTH_TRANSPORT;
  if (transport !== undefined && transport !== "https" && transport !== "localhost-http") {
    throw new TypeError("AUTH_TRANSPORT must be https or localhost-http");
  }
  const local = transport === "localhost-http";
  if (local && env.NODE_ENV !== "development") {
    throw new TypeError("AUTH_TRANSPORT localhost-http requires NODE_ENV=development");
  }

  const sameSite = env.AUTH_COOKIE_SAME_SITE ?? "Lax";
  if (sameSite !== "Lax" && sameSite !== "Strict") {
    throw new TypeError("AUTH_COOKIE_SAME_SITE must be Lax or Strict");
  }

  return {
    policy: parseAuthConfig({
      registrationMode: env.AUTH_REGISTRATION_MODE,
      idleTimeoutMs: milliseconds(env, "AUTH_IDLE_TIMEOUT_MS"),
      absoluteTimeoutMs: milliseconds(env, "AUTH_ABSOLUTE_TIMEOUT_MS"),
      rememberMeTimeoutMs: milliseconds(env, "AUTH_REMEMBER_ME_TIMEOUT_MS"),
    }),
    trustedOrigins: trustedOrigins(env.AUTH_TRUSTED_ORIGINS, local),
    cookie: {
      name: local ? "rittick.sid" : "__Host-rittick.sid",
      secure: !local,
      httpOnly: true,
      path: "/",
      sameSite,
    },
  };
}

function milliseconds(env: Readonly<Record<string, string | undefined>>, field: string) {
  const value = env[field];
  if (value === undefined) return undefined;
  if (/[^0-9]/.test(value) || value.length === 0 || !Number.isSafeInteger(Number(value))) {
    throw new TypeError(`${field} must be a decimal integer in milliseconds`);
  }
  return Number(value);
}

function trustedOrigins(value: string | undefined, local: boolean): string[] {
  if (value === undefined) throw new TypeError("AUTH_TRUSTED_ORIGINS is required");

  const origins = value.split(",").map((entry) => {
    const origin = entry.trim();
    const url = URL.parse(origin);
    if (
      !url ||
      origin !== url.origin ||
      origin.includes("*") ||
      (local ? url.protocol !== "http:" || url.hostname !== "localhost" : url.protocol !== "https:")
    ) {
      throw new TypeError("AUTH_TRUSTED_ORIGINS must contain exact origins for AUTH_TRANSPORT");
    }
    return origin;
  });
  return [...new Set(origins)];
}

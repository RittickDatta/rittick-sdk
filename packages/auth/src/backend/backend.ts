import type { Router } from "express";
import type { AuthPersistenceAdapter, PasswordHasher } from "../core/index.js";
import { parseAuthEnvironment, type AuthEnvironmentConfig } from "./environment.js";
import { createAuthRouter } from "./router.js";

export interface AuthBackendDependencies {
  readonly persistence: AuthPersistenceAdapter;
  readonly passwordHasher: PasswordHasher;
}

export interface AuthBackendOptions {
  readonly env: Readonly<Record<string, string | undefined>>;
  readonly expectedSchemaVersion: string;
  readonly dependencies: AuthBackendDependencies;
}

export interface AuthBackend {
  readonly config: AuthEnvironmentConfig;
  readonly dependencies: AuthBackendDependencies;
  readonly router: Router;
}

/** Compose an isolated backend after validating configuration and storage compatibility. */
export async function createAuthBackend(options: AuthBackendOptions): Promise<AuthBackend> {
  const config = parseAuthEnvironment(options.env);
  Object.freeze(config.policy);
  Object.freeze(config.trustedOrigins);
  Object.freeze(config.cookie);
  Object.freeze(config);

  const { expectedSchemaVersion } = options;
  if (typeof expectedSchemaVersion !== "string" || expectedSchemaVersion.trim() === "") {
    throw new TypeError("expectedSchemaVersion must be a non-empty string");
  }

  const persistence = options.dependencies?.persistence;
  const passwordHasher = options.dependencies?.passwordHasher;
  if (
    typeof persistence?.checkCompatibility !== "function" ||
    typeof persistence.repositoriesFor !== "function" ||
    typeof persistence.transaction !== "function"
  ) {
    throw new TypeError("dependencies.persistence must implement AuthPersistenceAdapter");
  }
  if (typeof passwordHasher?.hash !== "function" || typeof passwordHasher.verify !== "function") {
    throw new TypeError("dependencies.passwordHasher must implement PasswordHasher");
  }

  let compatible = false;
  try {
    compatible = (await persistence.checkCompatibility(expectedSchemaVersion))?.ok === true;
  } catch {
    // Adapter failures can contain connection details. Keep startup errors safe to log.
  }
  if (!compatible) throw new Error("Auth persistence compatibility check failed");

  const dependencies = Object.freeze({ persistence, passwordHasher });
  return Object.freeze({ config, dependencies, router: createAuthRouter() });
}

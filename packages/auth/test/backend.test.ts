import { describe, expect, it, vi } from "vitest";
import { createAuthBackend, type AuthBackendOptions } from "../src/backend/index.js";
import type { AuthPersistenceAdapter, PersistenceResult } from "../src/core/index.js";

function setup() {
  const env = {
    AUTH_REGISTRATION_MODE: "both",
    AUTH_TRUSTED_ORIGINS: "https://app.example.test",
  };
  const checkCompatibility = vi
    .fn<AuthPersistenceAdapter["checkCompatibility"]>()
    .mockResolvedValue({ ok: true, value: undefined });
  const dependencies = {
    persistence: {
      checkCompatibility,
      repositoriesFor: vi.fn(),
      transaction: vi.fn(),
    },
    passwordHasher: { hash: vi.fn(), verify: vi.fn() },
  };
  return { env, dependencies, expectedSchemaVersion: "auth-v1" } satisfies AuthBackendOptions;
}

describe("createAuthBackend", () => {
  it("validates the supplied environment and retains the injected adapter instances", async () => {
    const options = setup();
    const backend = await createAuthBackend(options);
    expect(options.dependencies.persistence.checkCompatibility).toHaveBeenCalledExactlyOnceWith(
      "auth-v1",
    );
    expect(backend.dependencies.persistence).toBe(options.dependencies.persistence);
    expect(backend.dependencies.passwordHasher).toBe(options.dependencies.passwordHasher);
    expect(backend.config.cookie.secure).toBe(true);
    expect(backend.config.policy.registrationMode).toBe("both");
    expect(backend.router.stack).toHaveLength(0);
    expect(options.dependencies.persistence.repositoriesFor).not.toHaveBeenCalled();
    expect(options.dependencies.persistence.transaction).not.toHaveBeenCalled();
    expect(options.dependencies.passwordHasher.hash).not.toHaveBeenCalled();
  });

  it("snapshots configuration and dependencies for each backend", async () => {
    const options = setup();
    const persistence = options.dependencies.persistence;
    const pending = createAuthBackend(options);
    options.env.AUTH_TRUSTED_ORIGINS = "https://other.example.test";
    options.dependencies.persistence = setup().dependencies.persistence;
    const [first, second] = await Promise.all([pending, createAuthBackend(options)]);

    expect(first.config.trustedOrigins).toEqual(["https://app.example.test"]);
    expect(second.config.trustedOrigins).toEqual(["https://other.example.test"]);
    expect(first.dependencies.persistence).toBe(persistence);
    expect(second.dependencies.persistence).toBe(options.dependencies.persistence);
    expect(second.router).not.toBe(first.router);
    for (const value of [
      first,
      first.config,
      first.config.policy,
      first.config.cookie,
      first.config.trustedOrigins,
      first.dependencies,
    ]) {
      expect(Object.isFrozen(value)).toBe(true);
    }
  });

  it("rejects invalid environment or schema version before contacting storage", async () => {
    const options = setup();
    await expect(createAuthBackend({ ...options, env: {} })).rejects.toThrow("registrationMode");
    for (const version of [" ", undefined]) {
      await expect(
        createAuthBackend({ ...options, expectedSchemaVersion: version } as AuthBackendOptions),
      ).rejects.toThrow("expectedSchemaVersion");
    }
    expect(options.dependencies.persistence.checkCompatibility).not.toHaveBeenCalled();
  });

  it.each([
    [undefined, "persistence"],
    [{ persistence: {} }, "persistence"],
    [{ persistence: { checkCompatibility() {} } }, "persistence"],
    [{ persistence: { checkCompatibility() {}, repositoriesFor() {} } }, "persistence"],
    [{ passwordHasher: undefined }, "passwordHasher"],
    [{ passwordHasher: {} }, "passwordHasher"],
    [{ passwordHasher: { hash() {} } }, "passwordHasher"],
  ])("rejects missing or incomplete dependencies (%j)", async (overrides, field) => {
    const options = setup();
    const dependencies = overrides && { ...options.dependencies, ...overrides };
    await expect(
      createAuthBackend({
        ...options,
        dependencies: dependencies as unknown as AuthBackendOptions["dependencies"],
      }),
    ).rejects.toThrow("dependencies." + field);
    expect(options.dependencies.persistence.checkCompatibility).not.toHaveBeenCalled();
  });

  it.each(["incompatible result", "malformed result", "rejected check"])(
    "fails closed with a redacted error for a %s",
    async (failure) => {
      const options = setup();
      const check = options.dependencies.persistence.checkCompatibility;
      if (failure === "incompatible result") {
        check.mockResolvedValueOnce({ ok: false, error: { code: "incompatible_schema" } });
      } else if (failure === "malformed result") {
        check.mockResolvedValueOnce(undefined as unknown as PersistenceResult<void>);
      } else {
        check.mockRejectedValueOnce(new Error("sensitive connection details"));
      }

      await expect(createAuthBackend(options)).rejects.toThrow(
        /^Auth persistence compatibility check failed$/,
      );
    },
  );
});

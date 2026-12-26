import { randomBytes } from "node:crypto";
import type { PasswordHash, PasswordHasher } from "../core/index.js";

const memoryCost = 19 * 1024;
const timeCost = 2;
const parallelism = 1;
const saltLength = 16;
const hashLength = 32;

// Bound verification to the issued profile before passing a stored PHC string
// to the native binding. The final Base64 characters enforce canonical encoding.
const encodedHash = new RegExp(
  `^\\$argon2id\\$v=19\\$m=${memoryCost},t=${timeCost},p=${parallelism}\\$[A-Za-z0-9+/]{21}[AQgw]\\$[A-Za-z0-9+/]{42}[AEIMQUYcgkosw048](?![\\s\\S])`,
  "u",
);

function failure(code: "unavailable" | "internal_error") {
  return { ok: false, error: { code } } as const;
}

function loadArgon2() {
  return import("@node-rs/argon2").catch(() => undefined);
}

function isPassword(password: unknown): password is string {
  return typeof password === "string" && !/\p{Surrogate}/u.test(password);
}

/** Create the server-only Argon2id implementation of the core password contract. */
export function createArgon2idPasswordHasher(): PasswordHasher {
  return {
    async hash(password) {
      if (!isPassword(password)) return failure("internal_error");
      const argon2 = await loadArgon2();
      if (!argon2) return failure("unavailable");

      try {
        const hash = await argon2.hash(password, {
          algorithm: 2, // Algorithm.Argon2id
          version: 1, // Version.V0x13
          memoryCost,
          timeCost,
          parallelism,
          outputLen: hashLength,
          salt: randomBytes(saltLength),
        });
        return { ok: true, value: hash as PasswordHash };
      } catch {
        return failure("internal_error");
      }
    },

    async verify(password, storedHash) {
      if (
        !isPassword(password) ||
        typeof storedHash !== "string" ||
        !encodedHash.test(storedHash)
      ) {
        return failure("internal_error");
      }
      const argon2 = await loadArgon2();
      if (!argon2) return failure("unavailable");

      try {
        return { ok: true, value: await argon2.verify(storedHash, password) };
      } catch {
        return failure("internal_error");
      }
    },
  };
}

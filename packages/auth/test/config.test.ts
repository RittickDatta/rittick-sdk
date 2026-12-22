import { describe, expect, test } from "vitest";
import { parseAuthEnvironment } from "../src/backend/index.js";
import { parseAuthConfig } from "../src/core/index.js";

const hour = 3_600_000;
const day = 24 * hour;

describe("auth policy configuration", () => {
  test.each(["email-only", "phone-only", "either", "both"])(
    "accepts %s with secure defaults",
    (registrationMode) => {
      expect(parseAuthConfig({ registrationMode })).toEqual({
        registrationMode,
        idleTimeoutMs: 12 * hour,
        absoluteTimeoutMs: 7 * day,
        rememberMeTimeoutMs: null,
      });
    },
  );

  test.each([undefined, "invalid"])("rejects unknown registration mode %s", (registrationMode) => {
    expect(() => parseAuthConfig({ registrationMode })).toThrow("registrationMode");
  });

  test.each([0, -1, 1.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1, "10", null])(
    "rejects invalid idle timeout %s",
    (idleTimeoutMs) => {
      expect(() => parseAuthConfig({ registrationMode: "both", idleTimeoutMs })).toThrow(
        "idleTimeoutMs",
      );
    },
  );

  test("applies deadline ordering and bounds remember-me", () => {
    const base = { registrationMode: "both", idleTimeoutMs: day, absoluteTimeoutMs: day };
    expect(parseAuthConfig({ ...base, rememberMeTimeoutMs: null }).rememberMeTimeoutMs).toBeNull();
    expect(parseAuthConfig({ ...base, rememberMeTimeoutMs: 30 * day }).rememberMeTimeoutMs).toBe(
      30 * day,
    );
    expect(parseAuthConfig({ ...base, rememberMeTimeoutMs: day }).rememberMeTimeoutMs).toBe(day);
    expect(() => parseAuthConfig({ ...base, absoluteTimeoutMs: day - 1 })).toThrow("idleTimeoutMs");
    expect(() => parseAuthConfig({ ...base, rememberMeTimeoutMs: day - 1 })).toThrow(
      "rememberMeTimeoutMs",
    );
    expect(() => parseAuthConfig({ ...base, rememberMeTimeoutMs: 30 * day + 1 })).toThrow(
      "rememberMeTimeoutMs",
    );
  });
});

describe("auth environment configuration", () => {
  const valid = {
    AUTH_REGISTRATION_MODE: "either",
    AUTH_TRUSTED_ORIGINS:
      "https://api.example.test, https://app.example.test, https://api.example.test",
  };

  test("parses explicit configuration and deduplicates origins", () => {
    expect(parseAuthEnvironment(valid)).toEqual({
      policy: parseAuthConfig({ registrationMode: "either" }),
      trustedOrigins: ["https://api.example.test", "https://app.example.test"],
      cookie: {
        name: "__Host-rittick.sid",
        secure: true,
        httpOnly: true,
        path: "/",
        sameSite: "Lax",
      },
    });
    const config = parseAuthEnvironment({
      ...valid,
      AUTH_TRANSPORT: "https",
      AUTH_COOKIE_SAME_SITE: "Strict",
      AUTH_IDLE_TIMEOUT_MS: "100",
      AUTH_ABSOLUTE_TIMEOUT_MS: "200",
      AUTH_REMEMBER_ME_TIMEOUT_MS: "300",
    });
    expect(config.cookie.sameSite).toBe("Strict");
    expect(config.policy).toEqual({
      registrationMode: "either",
      idleTimeoutMs: 100,
      absoluteTimeoutMs: 200,
      rememberMeTimeoutMs: 300,
    });
  });

  test("requires explicit development transport for a localhost HTTP cookie", () => {
    const local = {
      ...valid,
      AUTH_TRANSPORT: "localhost-http",
      AUTH_TRUSTED_ORIGINS: "http://localhost:3000",
    };
    expect(parseAuthEnvironment({ ...local, NODE_ENV: "development" }).cookie).toEqual({
      name: "rittick.sid",
      secure: false,
      httpOnly: true,
      path: "/",
      sameSite: "Lax",
    });
    expect(() => parseAuthEnvironment(local)).toThrow("NODE_ENV");
    expect(() => parseAuthEnvironment({ ...local, NODE_ENV: "production" })).toThrow("NODE_ENV");
    for (const origin of ["http://other.example.test", "https://localhost:3000"]) {
      expect(() =>
        parseAuthEnvironment({ ...local, NODE_ENV: "development", AUTH_TRUSTED_ORIGINS: origin }),
      ).toThrow("AUTH_TRUSTED_ORIGINS");
    }
  });

  test.each([
    undefined,
    "",
    "*",
    "https://*.example.test",
    "https://example.test:443",
    "https://app.example.test/path",
    "https://app.example.test?query",
    "https://app.example.test#fragment",
    "https://user:password@app.example.test",
    "http://localhost:3000",
    "https://app.example.test,",
  ])("rejects missing or unsafe origin input %s", (AUTH_TRUSTED_ORIGINS) => {
    expect(() => parseAuthEnvironment({ ...valid, AUTH_TRUSTED_ORIGINS })).toThrow(
      "AUTH_TRUSTED_ORIGINS",
    );
  });

  test.each(["", "1e3", "1.2", " 1", "1\n", "0x10", "9007199254740992"])(
    "rejects malformed millisecond values %j",
    (AUTH_IDLE_TIMEOUT_MS) => {
      expect(() => parseAuthEnvironment({ ...valid, AUTH_IDLE_TIMEOUT_MS })).toThrow(
        "AUTH_IDLE_TIMEOUT_MS",
      );
    },
  );

  test("fails closed on invalid settings without reporting supplied values", () => {
    expect(() => parseAuthEnvironment({ ...valid, AUTH_TRANSPORT: "invalid" })).toThrow(
      "AUTH_TRANSPORT",
    );
    expect(() => parseAuthEnvironment({ ...valid, AUTH_COOKIE_SAME_SITE: "None" })).toThrow(
      "AUTH_COOKIE_SAME_SITE",
    );
    expect(() =>
      parseAuthEnvironment({
        ...valid,
        AUTH_TRUSTED_ORIGINS: "https://user:synthetic-secret@app.example.test",
      }),
    ).toThrow(/^AUTH_TRUSTED_ORIGINS must contain exact origins for AUTH_TRANSPORT$/);
  });
});

import { expect, test } from "vitest";
import {
  calculateSessionDeadlines,
  calculateSessionRenewal,
  isSessionTimeValid,
  parseAuthConfig,
  type SessionTiming,
} from "../src/core/index.js";

const hour = 60 * 60 * 1000;
const defaultConfig = parseAuthConfig({ registrationMode: "either" });
const timing: SessionTiming = {
  createdAt: 100,
  lastSeenAt: 110,
  idleExpiresAt: 150,
  absoluteExpiresAt: 200,
  revokedAt: null,
};

test("uses the configured idle and standard absolute durations", () => {
  expect(calculateSessionDeadlines(defaultConfig, 100)).toEqual({
    idleExpiresAt: 100 + 12 * hour,
    absoluteExpiresAt: 100 + 7 * 24 * hour,
  });
});

test("uses the longer absolute duration only after explicit remember-me opt-in", () => {
  expect(() => calculateSessionDeadlines(defaultConfig, 100, true)).toThrow(RangeError);
  const config = parseAuthConfig({
    registrationMode: "either",
    idleTimeoutMs: 50,
    absoluteTimeoutMs: 100,
    rememberMeTimeoutMs: 300,
  });
  expect(calculateSessionDeadlines(config, 100, true)).toEqual({
    idleExpiresAt: 150,
    absoluteExpiresAt: 400,
  });
  expect(calculateSessionDeadlines(config, 100, false).absoluteExpiresAt).toBe(200);
});

test("rejects invalid issuance times, durations and overflow", () => {
  expect(() => calculateSessionDeadlines(defaultConfig, -1)).toThrow(RangeError);
  expect(() => calculateSessionDeadlines(defaultConfig, Number.MAX_SAFE_INTEGER)).toThrow(
    RangeError,
  );
  for (const idleTimeoutMs of [0, NaN, 1.5]) {
    expect(() => calculateSessionDeadlines({ ...defaultConfig, idleTimeoutMs }, 100)).toThrow(
      RangeError,
    );
  }
});

test("checks both exclusive deadlines and rejects any recorded revocation", () => {
  expect(isSessionTimeValid(timing, 149)).toBe(true);
  expect(isSessionTimeValid(timing, 150)).toBe(false);
  expect(isSessionTimeValid({ ...timing, idleExpiresAt: 220 }, 199)).toBe(true);
  expect(isSessionTimeValid({ ...timing, idleExpiresAt: 220 }, 200)).toBe(false);
  expect(isSessionTimeValid({ ...timing, revokedAt: 180 }, 120)).toBe(false);
});

test("rejects malformed and out-of-order timestamps", () => {
  for (const session of [
    { ...timing, createdAt: 100.5 },
    { ...timing, createdAt: -1 },
    { ...timing, lastSeenAt: NaN },
    { ...timing, lastSeenAt: 99 },
    { ...timing, lastSeenAt: 121 },
    { ...timing, idleExpiresAt: Infinity },
    { ...timing, absoluteExpiresAt: NaN },
  ]) {
    expect(isSessionTimeValid(session, 120)).toBe(false);
  }
  expect(isSessionTimeValid(timing, 120.5)).toBe(false);
});

test("renewal returns only a later deadline bounded by the existing absolute expiry", () => {
  expect(calculateSessionRenewal(timing, { idleTimeoutMs: 50 }, 120)).toBe(170);
  expect(calculateSessionRenewal(timing, { idleTimeoutMs: Number.MAX_SAFE_INTEGER }, 120)).toBe(
    200,
  );
  expect(calculateSessionRenewal(timing, { idleTimeoutMs: 30 }, 120)).toBeNull();
  expect(calculateSessionRenewal(timing, { idleTimeoutMs: 29 }, 120)).toBeNull();
});

test("renewal declines unchanged clocks, expired sessions, and revoked sessions", () => {
  expect(calculateSessionRenewal(timing, { idleTimeoutMs: 50 }, 110)).toBeNull();
  expect(calculateSessionRenewal(timing, { idleTimeoutMs: 50 }, 150)).toBeNull();
  expect(
    calculateSessionRenewal({ ...timing, revokedAt: 120 }, { idleTimeoutMs: 50 }, 120),
  ).toBeNull();
});

import { expect, test } from "vitest";
import {
  normalizeEmailIdentity,
  normalizePhoneIdentity,
  type IdentityVerificationState,
} from "../src/core/index.js";

const invalid = { ok: false, error: { code: "invalid_input" } };

test("preserves the email local part and display value while canonicalizing IDNA", () => {
  expect(normalizeEmailIdentity("  Ü.Ser+tag@BÜCHER.Example  ")).toEqual({
    ok: true,
    value: {
      kind: "email",
      displayValue: "Ü.Ser+tag@BÜCHER.Example",
      normalizedValue: "Ü.Ser+tag@xn--bcher-kva.example",
    },
  });
  expect(normalizeEmailIdentity("Local@BÜCHER。Example")).toEqual(
    expect.objectContaining({
      value: expect.objectContaining({ normalizedValue: "Local@xn--bcher-kva.example" }),
    }),
  );
  expect(normalizeEmailIdentity("local@192.168.001.001")).toEqual(
    expect.objectContaining({
      value: expect.objectContaining({ normalizedValue: "local@192.168.001.001" }),
    }),
  );
});

test.each([
  null,
  "person",
  "user@example.test:80",
  "user@example.test/path",
  "user@example.test?other",
  "user@%65xample.test",
  "user@xn--a.test",
  "user@foo..example",
  "user@-example.test",
  "user@example.test.",
  `user@${Array.from({ length: 4 }, () => "a".repeat(63)).join(".")}`,
])("rejects invalid email domain or input %s", (input) => {
  expect(normalizeEmailIdentity(input)).toEqual(invalid);
});

test("normalizes national and international dialing formats", () => {
  expect(normalizePhoneIdentity(" 020 7946 0018 ", "GB")).toEqual({
    ok: true,
    value: { kind: "phone", displayValue: "020 7946 0018", normalizedValue: "+442079460018" },
  });
  expect(normalizePhoneIdentity("+44 20 7946 0018")).toEqual({
    ok: true,
    value: { kind: "phone", displayValue: "+44 20 7946 0018", normalizedValue: "+442079460018" },
  });
  expect(normalizePhoneIdentity("02 3661 8300", "IT")).toEqual({
    ok: true,
    value: { kind: "phone", displayValue: "02 3661 8300", normalizedValue: "+390236618300" },
  });
});

test.each([
  null,
  "020 7946 0018",
  "+999 123456789",
  "+44 20",
  "+1 415 555 0123 ext 9",
  "Call +1 415 555 0123",
])("rejects missing context or invalid phone input %s", (input) => {
  expect(normalizePhoneIdentity(input)).toEqual(invalid);
});

test("rejects unsupported regions from untyped callers", () => {
  // @ts-expect-error JavaScript callers can pass unsupported region codes.
  expect(normalizePhoneIdentity("020 7946 0018", "ZZ")).toEqual(invalid);
});

test("verification timestamps are available only for the verified state", () => {
  const unverified: IdentityVerificationState = { status: "unverified", verifiedAt: null };
  const verified: IdentityVerificationState = { status: "verified", verifiedAt: 0 };
  // @ts-expect-error An unverified identifier cannot carry a verification timestamp.
  const impossible: IdentityVerificationState = { status: "unverified", verifiedAt: 0 };
  expect([unverified.verifiedAt, verified.verifiedAt]).toEqual([null, 0]);
  expect(impossible.status).toBe("unverified");
});

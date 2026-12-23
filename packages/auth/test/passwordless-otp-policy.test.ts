import { describe, expect, it } from "vitest";
import { resolvePasswordlessOtpLoginTarget } from "../src/core/index.js";
import type {
  AccountStatus,
  AuthRealmId,
  ContactIdentity,
  PasswordlessOtpLoginAccount,
  UserId,
} from "../src/core/index.js";

const owner = { realmId: "test-realm" as AuthRealmId, userId: "test-user" as UserId };
const verified = { status: "verified", verifiedAt: 1 } as const;
const unverified = { status: "unverified", verifiedAt: null } as const;
const email: ContactIdentity = {
  ...owner,
  kind: "email",
  normalizedValue: "Person@example.test",
  displayValue: "Person@EXAMPLE.TEST",
  verification: verified,
};
const phone: ContactIdentity = {
  ...owner,
  kind: "phone",
  normalizedValue: "+12025550110",
  displayValue: "(202) 555-0110",
  verification: verified,
};
const account: PasswordlessOtpLoginAccount = { ...owner, status: "active", email, phone };
const enabled = { enabled: true };

describe("resolvePasswordlessOtpLoginTarget", () => {
  it("requires an explicit boolean opt-in", () => {
    expect(resolvePasswordlessOtpLoginTarget({}, account)).toBeNull();
    expect(resolvePasswordlessOtpLoginTarget({ enabled: false }, account)).toBeNull();
    expect(
      resolvePasswordlessOtpLoginTarget({ enabled: "true" as unknown as boolean }, account),
    ).toBeNull();
    expect(resolvePasswordlessOtpLoginTarget(enabled, null)).toBeNull();
  });

  it.each<AccountStatus>(["pending", "restricted", "disabled", "deletion_pending", "deleted"])(
    "denies an account with status %s",
    (status) => {
      expect(resolvePasswordlessOtpLoginTarget(enabled, { ...account, status })).toBeNull();
    },
  );

  const emailTarget = { channel: "email", destination: email.normalizedValue };
  const smsTarget = { channel: "sms", destination: phone.normalizedValue };
  const pendingEmail = { ...email, verification: unverified };
  const pendingPhone = { ...phone, verification: unverified };

  it.each([
    { email, phone: null, expected: emailTarget },
    { email, phone, expected: emailTarget },
    { email, phone: pendingPhone, expected: emailTarget },
    { email: pendingEmail, phone: null, expected: null },
    { email: pendingEmail, phone, expected: null },
    { email: pendingEmail, phone: pendingPhone, expected: null },
    { email: null, phone, expected: smsTarget },
    { email: null, phone: pendingPhone, expected: null },
    { email: null, phone: null, expected: null },
  ])("resolves email $email.verification.status and phone $phone.verification.status", (row) => {
    expect(
      resolvePasswordlessOtpLoginTarget(enabled, {
        ...account,
        email: row.email,
        phone: row.phone,
      }),
    ).toEqual(row.expected);
  });

  it.each([{ realmId: "other-realm" as AuthRealmId }, { userId: "other-user" as UserId }])(
    "rejects contact ownership mismatches %o",
    (scope) => {
      expect(
        resolvePasswordlessOtpLoginTarget(enabled, { ...account, email: { ...email, ...scope } }),
      ).toBeNull();
      expect(
        resolvePasswordlessOtpLoginTarget(enabled, {
          ...account,
          email: null,
          phone: { ...phone, ...scope },
        }),
      ).toBeNull();
    },
  );

  it("rejects contacts in the wrong slot and requires confirmed email absence for SMS", () => {
    expect(resolvePasswordlessOtpLoginTarget(enabled, { ...account, email: phone })).toBeNull();
    expect(
      resolvePasswordlessOtpLoginTarget(enabled, { ...account, email: null, phone: email }),
    ).toBeNull();
    const partialAccount = { ...owner, status: "active", phone } as const;
    expect(
      resolvePasswordlessOtpLoginTarget(enabled, partialAccount as PasswordlessOtpLoginAccount),
    ).toBeNull();
  });
});

import type { ContactIdentity } from "./identity.js";
import type { AccountIdentity } from "./index.js";

/** Server-owned policy for the OTP first factor. MFA rules apply independently. */
export interface PasswordlessOtpLoginPolicy {
  readonly enabled?: boolean;
}

/** Trusted account and contact snapshot. Use null for a confirmed absent contact. */
export interface PasswordlessOtpLoginAccount extends AccountIdentity {
  readonly email: ContactIdentity | null;
  readonly phone: ContactIdentity | null;
}

/** Internal routing data. Keep the selected channel and destination server-side. */
export interface PasswordlessOtpLoginTarget {
  readonly channel: "email" | "sms";
  readonly destination: string;
}

function isVerifiedContact(
  contact: ContactIdentity | null | undefined,
  kind: ContactIdentity["kind"],
  account: AccountIdentity,
): contact is ContactIdentity {
  return (
    contact?.kind === kind &&
    contact.realmId === account.realmId &&
    contact.userId === account.userId &&
    contact.verification.status === "verified"
  );
}

/** Resolve the eligible OTP destination before issuing a login challenge. */
export function resolvePasswordlessOtpLoginTarget(
  policy: PasswordlessOtpLoginPolicy,
  account: PasswordlessOtpLoginAccount | null,
): PasswordlessOtpLoginTarget | null {
  if (policy.enabled !== true || account?.status !== "active") {
    return null;
  }

  const { email, phone } = account;
  if (email !== null) {
    return isVerifiedContact(email, "email", account)
      ? { channel: "email", destination: email.normalizedValue }
      : null;
  }

  return isVerifiedContact(phone, "phone", account)
    ? { channel: "sms", destination: phone.normalizedValue }
    : null;
}

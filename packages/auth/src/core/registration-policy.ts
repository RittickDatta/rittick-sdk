import type { RegistrationMode } from "./config.js";

/** Evaluate the mode against trusted verification state for the pending registration. */
export function meetsRegistrationVerificationRequirement(
  mode: RegistrationMode,
  verified: { readonly email: boolean; readonly phone: boolean },
): boolean {
  const email = verified.email === true;
  const phone = verified.phone === true;
  switch (mode) {
    case "email-only":
      return email;
    case "phone-only":
      return phone;
    case "either":
      return email || phone;
    case "both":
      return email && phone;
    default:
      return false;
  }
}

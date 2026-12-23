import {
  isSupportedCountry,
  parsePhoneNumberFromString,
  type CountryCode,
} from "libphonenumber-js";
import type { NormalizedPhoneIdentity } from "./identity.js";
import type { AuthResult } from "./index.js";
import { phoneInputSchema } from "./validation.js";

/** Parse whole numbers and require an explicit dialing region for national input. */
export function normalizePhoneIdentity(
  input: unknown,
  region?: CountryCode,
): AuthResult<NormalizedPhoneIdentity, "invalid_input"> {
  const parsed = phoneInputSchema.parse(input);
  if (!parsed.ok) return parsed;

  const displayValue = parsed.value;
  const international = displayValue.startsWith("+");
  if (!international && (region === undefined || !isSupportedCountry(region))) {
    return { ok: false, error: { code: "invalid_input" } };
  }
  const phone = parsePhoneNumberFromString(displayValue, {
    ...(!international && region !== undefined ? { defaultCountry: region } : {}),
    extract: false,
  });
  if (!phone?.isPossible() || !/^\+[1-9][0-9]{1,14}$/u.test(phone.number)) {
    return { ok: false, error: { code: "invalid_input" } };
  }

  return { ok: true, value: { kind: "phone", displayValue, normalizedValue: phone.number } };
}

import type { NormalizedEmailIdentity } from "./identity.js";
import type { AuthResult } from "./index.js";
import { emailInputSchema } from "./validation.js";

/** Keep the original local part and derive a lowercase ASCII domain comparison key. */
export function normalizeEmailIdentity(
  input: unknown,
): AuthResult<NormalizedEmailIdentity, "invalid_input"> {
  const parsed = emailInputSchema.parse(input);
  if (!parsed.ok) return parsed;

  const displayValue = parsed.value;
  const separator = displayValue.indexOf("@");
  const domain = displayValue.slice(separator + 1);
  // Parse a domain rather than permitting URL credentials, escapes, ports or paths.
  if (/[%:/\\?#[\]]/u.test(domain)) return { ok: false, error: { code: "invalid_input" } };

  // The suffix keeps the URL hostname parser from applying IPv4 shorthand rules.
  const suffix = ".invalid";
  const hostname = URL.parse(`https://${domain}${suffix}`)?.hostname;
  if (!hostname?.endsWith(suffix)) return { ok: false, error: { code: "invalid_input" } };
  const asciiDomain = hostname.slice(0, -suffix.length).toLowerCase();
  if (
    asciiDomain.length > 253 ||
    !asciiDomain.split(".").every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/u.test(label))
  ) {
    return { ok: false, error: { code: "invalid_input" } };
  }

  return {
    ok: true,
    value: {
      kind: "email",
      displayValue,
      normalizedValue: `${displayValue.slice(0, separator)}@${asciiDomain}`,
    },
  };
}

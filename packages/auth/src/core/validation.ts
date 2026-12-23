import type { AuthResult, RegistrationMode } from "./index.js";

export interface AuthSchema<Value> {
  readonly parse: (input: unknown) => AuthResult<Value, "invalid_input">;
}

export interface RegistrationIdentifiersInput {
  readonly email?: string;
  readonly phone?: string;
}

function valid<Value>(value: Value): AuthResult<Value, "invalid_input"> {
  return { ok: true, value };
}

function invalid(): AuthResult<never, "invalid_input"> {
  return { ok: false, error: { code: "invalid_input" } };
}

/** Validate an email input's basic shape while preserving case and spelling. */
export const emailInputSchema: AuthSchema<string> = {
  parse(input) {
    if (typeof input !== "string") return invalid();
    const email = input.trim();
    return /^[^\s\p{Cc}@]+@[^\s\p{Cc}@]+$/u.test(email) ? valid(email) : invalid();
  },
};

/** Validate phone input characters. Region-aware parsing belongs to identity workflows. */
export const phoneInputSchema: AuthSchema<string> = {
  parse(input) {
    if (typeof input !== "string") return invalid();
    const phone = input.trim();
    return /^\+?[0-9 ()-]+$/u.test(phone) && /[0-9]/u.test(phone) ? valid(phone) : invalid();
  },
};

/** Preserve the submitted password verbatim. Enrollment policy is flow-specific. */
export const passwordInputSchema: AuthSchema<string> = {
  parse(input) {
    return typeof input === "string" && input.length > 0 ? valid(input) : invalid();
  },
};

/** Accept exactly six ASCII digits as a string, including leading zeros. */
export const otpInputSchema: AuthSchema<string> = {
  parse(input) {
    return typeof input === "string" && /^[0-9]{6}$/u.test(input) ? valid(input) : invalid();
  },
};

/** Validate the supplied identifier fields and require the configured combination. */
export function registrationIdentifiersSchema(
  mode: RegistrationMode,
): AuthSchema<RegistrationIdentifiersInput> {
  return {
    parse(input) {
      if (typeof input !== "object" || input === null || Array.isArray(input)) return invalid();

      const emailField = Object.getOwnPropertyDescriptor(input, "email");
      const phoneField = Object.getOwnPropertyDescriptor(input, "phone");
      const email = emailField && emailInputSchema.parse(emailField.value);
      const phone = phoneField && phoneInputSchema.parse(phoneField.value);
      if (email?.ok === false || phone?.ok === false) return invalid();

      const hasRequiredIdentifiers =
        (mode === "email-only" && email) ||
        (mode === "phone-only" && phone) ||
        (mode === "either" && (email || phone)) ||
        (mode === "both" && email && phone);
      if (!hasRequiredIdentifiers) return invalid();

      return valid({
        ...(email && { email: email.value }),
        ...(phone && { phone: phone.value }),
      });
    },
  };
}

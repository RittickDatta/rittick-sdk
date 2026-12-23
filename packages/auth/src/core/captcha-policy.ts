export type CaptchaOperation = "registration" | "login" | "otp-issuance" | "recovery";
export type CaptchaMode = "always" | "risk-based" | "off";
export type CaptchaDecision = "allow" | "challenge" | "deny";

/** Optional overrides supplied only by trusted server configuration. */
export type CaptchaPolicyConfig = Readonly<Partial<Record<CaptchaOperation, CaptchaMode>>>;

export interface CaptchaVerificationRequest {
  /** Sensitive, single-use token. Keep it out of logs and persistence. */
  readonly token: string;
  /** Both bindings come from trusted server configuration. */
  readonly expectedAction: string;
  readonly allowedHostnames: readonly string[];
}

export type CaptchaVerificationResult =
  | { readonly status: "verified" }
  | { readonly status: "rejected" }
  | { readonly status: "unavailable" };

/** Server-side adapter configured with application-owned credentials. */
export interface CaptchaProvider {
  /**
   * Verify provider success, exact hostname and action, freshness and single-use
   * semantics before returning verified. Uncertain verification is unavailable.
   */
  readonly verify: (request: CaptchaVerificationRequest) => Promise<CaptchaVerificationResult>;
}

export function parseCaptchaPolicy(
  input: Readonly<Partial<Record<CaptchaOperation, unknown>>> = {},
): Readonly<Record<CaptchaOperation, CaptchaMode>> {
  return {
    registration: parseMode(input.registration, "always"),
    login: parseMode(input.login, "risk-based"),
    "otp-issuance": parseMode(input["otp-issuance"], "risk-based"),
    recovery: parseMode(input.recovery, "risk-based"),
  };
}

function parseMode(mode: unknown, fallback: CaptchaMode): CaptchaMode {
  if (mode === undefined) return fallback;
  if (mode === "always" || mode === "risk-based" || mode === "off") return mode;
  throw new TypeError("CAPTCHA mode must be always, risk-based or off");
}

/** Evaluate before provider verification. Risk and rate-limit state are server-owned. */
export function evaluateCaptchaPolicy(input: {
  readonly mode: CaptchaMode;
  readonly rateLimit: "allowed" | "limited" | "unavailable";
  readonly risk?: CaptchaDecision;
}): CaptchaDecision {
  if (input.rateLimit !== "allowed" || input.risk === "deny") return "deny";
  switch (input.mode) {
    case "off":
      return "allow";
    case "always":
      return "challenge";
    case "risk-based":
      return input.risk === "allow" ? "allow" : "challenge";
    default:
      return "deny";
  }
}

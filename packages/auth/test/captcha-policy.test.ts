import { describe, expect, it } from "vitest";
import { evaluateCaptchaPolicy, parseCaptchaPolicy } from "../src/core/index.js";

describe("CAPTCHA enforcement", () => {
  it("defaults registration to always and other operations to risk-based", () => {
    expect(parseCaptchaPolicy()).toEqual({
      registration: "always",
      login: "risk-based",
      "otp-issuance": "risk-based",
      recovery: "risk-based",
    });
  });

  it("accepts an explicit off override and rejects invalid modes", () => {
    expect(parseCaptchaPolicy({ login: "off" }).login).toBe("off");
    expect(() => parseCaptchaPolicy({ registration: null })).toThrow(TypeError);
  });

  it.each([
    ["always", "allow", "challenge"],
    ["off", undefined, "allow"],
    ["risk-based", undefined, "challenge"],
    ["risk-based", "allow", "allow"],
    ["risk-based", "challenge", "challenge"],
    ["off", "deny", "deny"],
    ["always", "deny", "deny"],
    ["risk-based", "deny", "deny"],
  ] as const)("evaluates %s mode with %s risk", (mode, risk, expected) => {
    expect(evaluateCaptchaPolicy({ mode, rateLimit: "allowed", ...(risk && { risk }) })).toBe(
      expected,
    );
  });

  it.each(["limited", "unavailable"] as const)("denies when rate limits are %s", (rateLimit) => {
    expect(evaluateCaptchaPolicy({ mode: "off", rateLimit, risk: "allow" })).toBe("deny");
  });
});

import { describe, expect, it } from "vitest";
import {
  emailInputSchema,
  otpInputSchema,
  passwordInputSchema,
  phoneInputSchema,
  registrationIdentifiersSchema,
  type RegistrationMode,
} from "../src/core/index.js";

const invalidInput = { ok: false, error: { code: "invalid_input" } };
const email = "Case.Name+tag@Exämple.test";
const phone = "+1 (202) 555-0100";

describe("shared auth input schemas", () => {
  it("trims email input and preserves its spelling for identity normalization", () => {
    expect(emailInputSchema.parse(`  ${email}  `)).toEqual({ ok: true, value: email });
    for (const value of [
      null,
      "",
      "@example.test",
      "user@",
      "a@b@c",
      "a b@example.test",
      "a\0@b",
    ]) {
      expect(emailInputSchema.parse(value)).toEqual(invalidInput);
    }
  });

  it("accepts formatted international and national phone input for regional parsing", () => {
    expect(phoneInputSchema.parse(` ${phone} `)).toEqual({ ok: true, value: phone });
    expect(phoneInputSchema.parse("020 7946 0018")).toEqual({ ok: true, value: "020 7946 0018" });
    for (const value of [2025550100, "", "( )-", "phone", "12+34", "+１２３"]) {
      expect(phoneInputSchema.parse(value)).toEqual(invalidInput);
    }
  });

  it("keeps passwords verbatim and rejects empty or non-string input", () => {
    const password = "  Å password  ";
    expect(passwordInputSchema.parse(password)).toEqual({ ok: true, value: password });
    expect(passwordInputSchema.parse("")).toEqual(invalidInput);
    expect(passwordInputSchema.parse({ password })).toEqual(invalidInput);
  });

  it("accepts only six ASCII digits and preserves leading zeros", () => {
    expect(otpInputSchema.parse("001234")).toEqual({ ok: true, value: "001234" });
    for (const value of [
      123456,
      "12345",
      "1234567",
      "１２３４５６",
      "123456\n",
      " 123456",
      "12345a",
    ]) {
      expect(otpInputSchema.parse(value)).toEqual(invalidInput);
    }
  });

  it.each<[RegistrationMode, boolean, boolean, boolean]>([
    ["email-only", true, false, true],
    ["phone-only", false, true, true],
    ["either", true, true, true],
    ["both", false, false, true],
  ])("requires the configured identifiers in %s mode", (mode, emailOnly, phoneOnly, both) => {
    const schema = registrationIdentifiersSchema(mode);
    expect(schema.parse({ email })).toEqual(
      emailOnly ? { ok: true, value: { email } } : invalidInput,
    );
    expect(schema.parse({ phone })).toEqual(
      phoneOnly ? { ok: true, value: { phone } } : invalidInput,
    );
    expect(schema.parse({ email, phone })).toEqual(
      both ? { ok: true, value: { email, phone } } : invalidInput,
    );
    expect(schema.parse({})).toEqual(invalidInput);
  });

  it("rejects malformed supplied fields and projects only validated own data", () => {
    const schema = registrationIdentifiersSchema("either");
    const inherited = Object.create({ email });
    const accessor = {
      get email() {
        throw new Error("getter should not execute");
      },
    };
    for (const value of [
      0,
      null,
      [],
      inherited,
      accessor,
      { email, phone: null },
      { email: undefined, phone },
    ]) {
      expect(schema.parse(value)).toEqual(invalidInput);
    }
    expect(schema.parse({ email: ` ${email} `, password: "synthetic" })).toEqual({
      ok: true,
      value: { email },
    });
  });
});

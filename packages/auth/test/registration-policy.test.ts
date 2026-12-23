import { expect, test } from "vitest";
import {
  meetsRegistrationVerificationRequirement,
  parseAuthConfig,
  registrationIdentifiersSchema,
  type RegistrationMode,
} from "../src/core/index.js";

const outcomes = {
  "email-only": [false, true, false, true],
  "phone-only": [false, false, true, true],
  either: [false, true, true, true],
  both: [false, false, false, true],
} satisfies Record<RegistrationMode, boolean[]>;

test.each(Object.entries(outcomes))(
  "%s requires the configured verified contacts",
  (mode, expected) => {
    const config = parseAuthConfig({ registrationMode: mode });
    const combinations = [
      { email: false, phone: false },
      { email: true, phone: false },
      { email: false, phone: true },
      { email: true, phone: true },
    ];
    expect(
      combinations.map((verified) =>
        meetsRegistrationVerificationRequirement(config.registrationMode, verified),
      ),
    ).toEqual(expected);
  },
);

test("valid submitted identifiers do not satisfy the verification requirement", () => {
  expect(
    registrationIdentifiersSchema("both").parse({
      email: "person@example.test",
      phone: "+14155550123",
    }).ok,
  ).toBe(true);
  expect(meetsRegistrationVerificationRequirement("both", { email: false, phone: false })).toBe(
    false,
  );
});

test("unrecognized modes fail closed for untyped callers", () => {
  // @ts-expect-error JavaScript callers can bypass the RegistrationMode type.
  expect(meetsRegistrationVerificationRequirement("unknown", { email: true, phone: true })).toBe(
    false,
  );
});

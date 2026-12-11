import { expect, expectTypeOf, it } from "vitest";
import { cn, defineVariants } from "../src/styling.js";

it("combines conditional classes and keeps the last conflicting utility per modifier", () => {
  expect(
    cn(
      "card px-2 text-sm hover:px-2",
      false,
      ["hover:px-4", null],
      { "px-6": true, hidden: false },
      "text-lg",
    ),
  ).toBe("card hover:px-4 px-6 text-lg");
});

const classes = defineVariants("inline-flex px-1", {
  variants: {
    size: { small: "h-8 px-2", large: "h-12 px-4" },
    tone: { neutral: "bg-white", accent: "bg-blue-600" },
  },
  defaultVariants: { size: "small", tone: "neutral" },
  compoundVariants: [{ size: "large", tone: "accent", class: "font-semibold" }],
});

it("applies default variants and allows an explicit null to omit a variant", () => {
  type Props = NonNullable<Parameters<typeof classes>[0]>;
  expectTypeOf<Props["size"]>().toEqualTypeOf<"small" | "large" | null | undefined>();
  expect(classes()).toBe("inline-flex h-8 px-2 bg-white");
  expect(classes({ size: null })).toBe("inline-flex px-1 bg-white");
});

it("applies compound variants and lets caller classes override base and variant utilities", () => {
  expect(classes({ size: "large", tone: "accent", className: "px-6 bg-blue-700" })).toBe(
    "inline-flex h-12 font-semibold px-6 bg-blue-700",
  );
});

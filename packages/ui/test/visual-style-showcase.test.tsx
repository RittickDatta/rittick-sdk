import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { useTheme, useVisualStyle } from "../src/index.js";

function Example() {
  return <span>{`${useTheme().resolvedColorMode} ${useVisualStyle()}`}</span>;
}

const styles = [
  "claymorphism",
  "neumorphism",
  "skeuomorphism",
  "glassmorphism",
  "cyberpunk",
  "neubrutalism",
];

it.each(["light", "dark"] as const)(
  "renders the same example in all six %s style scopes",
  (mode) => {
    render(<VisualStyleShowcase colorMode={mode} renderExample={() => <Example />} />);
    expect(screen.getAllByRole("article")).toHaveLength(6);
    expect(
      screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent),
    ).toEqual([
      "Claymorphism",
      "Neumorphism",
      "Skeuomorphism",
      "Glassmorphism",
      "Cyberpunk",
      "Neubrutalism",
    ]);
    for (const style of styles) {
      expect(screen.getByText(`${mode} ${style}`)).toBeInTheDocument();
    }
  },
);

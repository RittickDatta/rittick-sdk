import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { expect, it } from "vitest";

function Counter() {
  const [count, setCount] = useState(0);

  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;
}

it("renders a React fixture and updates it after a click", () => {
  render(<Counter />);

  const button = screen.getByRole("button", { name: "Count: 0" });
  expect(button).toBeInTheDocument();
  fireEvent.click(button);
  expect(button).toHaveAccessibleName("Count: 1");
});

it("cleans up the rendered DOM between tests", () => {
  expect(screen.queryByRole("button")).not.toBeInTheDocument();
});

import { fireEvent, render, screen } from "@testing-library/react";
import { createRef, useState } from "react";
import { describe, expect, it } from "vitest";
import { Field, SearchInput, Textarea, ThemeProvider } from "../src/index.js";

describe("Textarea", () => {
  it("uses native multiline editing and forwards the form value, attributes, and ref", () => {
    const formRef = createRef<HTMLFormElement>();
    const ref = createRef<HTMLTextAreaElement>();
    render(
      <form ref={formRef}>
        <Field label="Notes" description="Add useful details." error="Review your notes." required>
          {(props) => (
            <Textarea
              {...props}
              name="notes"
              rows={4}
              maxLength={120}
              defaultValue="One"
              ref={ref}
            />
          )}
        </Field>
      </form>,
    );
    const notes = screen.getByRole("textbox", { name: "Notes" });
    expect(notes).toBe(ref.current);
    expect(notes).toHaveAttribute("rows", "4");
    expect(notes).toHaveAttribute("maxlength", "120");
    expect(notes).toHaveAttribute("aria-invalid", "true");
    expect(notes).toHaveAccessibleDescription("Add useful details. Review your notes.");
    expect(notes).toBeRequired();

    fireEvent.change(notes, { target: { value: "One\nTwo" } });
    expect(new FormData(formRef.current ?? undefined).get("notes")).toBe("One\nTwo");
  });

  it("preserves controlled edits, read-only state, and theme overrides", () => {
    function Example({ readOnly }: { readOnly: boolean }) {
      const [value, setValue] = useState("");
      return (
        <ThemeProvider colorMode="dark" visualStyle="glassmorphism">
          <Textarea
            aria-label="Notes"
            value={value}
            onChange={(event) => setValue(event.currentTarget.value.toUpperCase())}
            readOnly={readOnly}
            visualStyle="cyberpunk"
            style={{ resize: "none" }}
          />
        </ThemeProvider>
      );
    }
    const { rerender } = render(<Example readOnly={false} />);
    const notes = screen.getByRole("textbox", { name: "Notes" });
    fireEvent.change(notes, { target: { value: "one\ntwo" } });
    expect(notes).toHaveValue("ONE\nTWO");
    expect(notes).toHaveAttribute("data-rittick-color-mode", "dark");
    expect(notes).toHaveAttribute("data-rittick-visual-style", "cyberpunk");
    expect(notes).toHaveStyle({ resize: "none" });
    rerender(<Example readOnly />);
    expect(notes).toHaveAttribute("readonly");
    expect(notes).toHaveValue("ONE\nTWO");
  });
});

describe("SearchInput", () => {
  it("uses the native searchbox role and preserves form, Field, and reference behavior", () => {
    const formRef = createRef<HTMLFormElement>();
    const ref = createRef<HTMLInputElement>();
    render(
      <form ref={formRef}>
        <Field label="Search projects" description="Search by project name.">
          {(props) => (
            <SearchInput
              {...props}
              name="query"
              placeholder="Project name"
              defaultValue="Atlas"
              ref={ref}
            />
          )}
        </Field>
      </form>,
    );
    const query = screen.getByRole("searchbox", { name: "Search projects" });
    expect(query).toBe(ref.current);
    expect(query).toHaveAttribute("type", "search");
    expect(query).toHaveAttribute("data-rittick-appearance", "field");
    expect(query).toHaveAttribute("placeholder", "Project name");
    expect(query).toHaveAccessibleDescription("Search by project name.");
    expect(query).toHaveValue("Atlas");
    fireEvent.change(query, { target: { value: "Gemini" } });
    expect(new FormData(formRef.current ?? undefined).get("query")).toBe("Gemini");
  });

  it("forwards the controlled value and native disabled state", () => {
    render(<SearchInput aria-label="Search" value="Atlas" disabled />);
    const query = screen.getByRole("searchbox", { name: "Search" });
    expect(query).toHaveValue("Atlas");
    expect(query).toBeDisabled();
  });
});

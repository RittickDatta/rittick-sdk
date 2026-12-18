import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Button, Field, SearchInput, Textarea, VStack } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

interface StoryArgs {
  colorMode: ResolvedColorMode;
  disabled: boolean;
}

function Example({ disabled }: { disabled: boolean }) {
  const [query, setQuery] = useState("");

  return (
    <VStack gap="sm">
      <form
        aria-label="Project search"
        onSubmit={(event) => {
          event.preventDefault();
          setQuery(String(new FormData(event.currentTarget).get("query") ?? ""));
        }}
      >
        <VStack gap="sm">
          <Field label="Search projects" disabled={disabled}>
            {(props) => <SearchInput {...props} name="query" placeholder="Project name" />}
          </Field>
          <Button type="submit" size="sm" disabled={disabled}>
            Search
          </Button>
          {query && <output>Search query: {query}</output>}
        </VStack>
      </form>
      <Field label="Project notes" description="Summarize the latest changes." disabled={disabled}>
        {(props) => <Textarea {...props} name="notes" rows={3} placeholder="Add notes" />}
      </Field>
    </VStack>
  );
}

const meta = {
  title: "Components/Textarea and SearchInput",
  args: { disabled: false },
  argTypes: {
    colorMode: { control: "radio", options: ["light", "dark"] },
    disabled: { control: "boolean" },
  },
  render: ({ colorMode, disabled }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => <Example disabled={disabled} />}
    />
  ),
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };

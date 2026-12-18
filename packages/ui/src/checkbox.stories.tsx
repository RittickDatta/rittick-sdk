import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Card, Checkbox, CheckboxGroup, Label } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

interface StoryArgs {
  colorMode: ResolvedColorMode;
  disabled: boolean;
}

function NotificationPreferences({ disabled }: { disabled: boolean }) {
  const [releases, setReleases] = useState(true);
  const [maintenance, setMaintenance] = useState(false);

  return (
    <Card>
      <CheckboxGroup legend="Notifications" name="notifications" disabled={disabled}>
        <Label style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
          <Checkbox
            name="selectAll"
            checked={releases && maintenance}
            indeterminate={releases !== maintenance}
            onChange={(event) => {
              setReleases(event.currentTarget.checked);
              setMaintenance(event.currentTarget.checked);
            }}
          />
          Select all
        </Label>
        <Label style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
          <Checkbox
            value="releases"
            checked={releases}
            onChange={(event) => setReleases(event.currentTarget.checked)}
          />
          Release updates
        </Label>
        <Label style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
          <Checkbox
            value="maintenance"
            checked={maintenance}
            onChange={(event) => setMaintenance(event.currentTarget.checked)}
          />
          Maintenance alerts
        </Label>
        <Label style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
          <Checkbox value="billing" disabled />
          Billing alerts
        </Label>
      </CheckboxGroup>
    </Card>
  );
}

const meta = {
  title: "Components/Checkbox and CheckboxGroup",
  args: { disabled: false },
  argTypes: {
    colorMode: { control: "radio", options: ["light", "dark"] },
    disabled: { control: "boolean" },
  },
  render: ({ colorMode, disabled }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => <NotificationPreferences disabled={disabled} />}
    />
  ),
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };

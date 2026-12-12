import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Icon, IconButton } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

function Plus() {
  return (
    <Icon>
      <path d="M12 5v14M5 12h14" />
    </Icon>
  );
}

interface StoryArgs {
  colorMode: ResolvedColorMode;
  iconLabel: string;
  iconSize: string;
  actionLabel: string;
  size: "sm" | "md" | "lg";
  variant: "solid" | "outline";
  disabled: boolean;
  loading: boolean;
}

const meta = {
  title: "Components/Icon and IconButton",
  args: {
    iconLabel: "Complete",
    iconSize: "1em",
    actionLabel: "Add item",
    size: "md",
    variant: "solid",
    disabled: false,
    loading: false,
  },
  argTypes: {
    colorMode: { control: "radio", options: ["light", "dark"] },
    iconLabel: { control: "text" },
    iconSize: { control: "text" },
    actionLabel: { control: "text" },
    size: { control: "radio", options: ["sm", "md", "lg"] },
    variant: { control: "radio", options: ["solid", "outline"] },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
  },
  parameters: {
    controls: {
      include: [
        "colorMode",
        "iconLabel",
        "iconSize",
        "actionLabel",
        "size",
        "variant",
        "disabled",
        "loading",
      ],
    },
  },
  render: ({ colorMode, iconLabel, iconSize, actionLabel, size, variant, disabled, loading }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
          <IconButton
            aria-label={actionLabel}
            size={size}
            variant={variant}
            disabled={disabled}
            loading={loading}
            icon={<Plus />}
          />
          <IconButton aria-label="Add draft" icon={<Plus />} size="sm" variant="outline" />
          <IconButton aria-label="Add unavailable" icon={<Plus />} disabled />
          <IconButton aria-label="Adding item" icon={<Plus />} loading />
          <Icon label={iconLabel} size={iconSize}>
            <path d="m5 12 4 4L19 6" />
          </Icon>
        </div>
      )}
    />
  ),
} satisfies Meta<StoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };

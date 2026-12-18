import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Combobox, Field, MultiSelect, VStack } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

const options = [
  { value: "en", label: "English" },
  { value: "fr", label: "French", disabled: true },
  { value: "es", label: "Spanish" },
];

const meta = {
  title: "Components/Combobox and MultiSelect",
  render: ({ colorMode }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <VStack gap="md">
          <Field label="Preferred language">
            {(props) => <Combobox {...props} options={options} placeholder="Search languages" />}
          </Field>
          <Field label="Additional languages">
            {(props) => (
              <MultiSelect {...props} defaultValue={["en"]} size={3}>
                {options.map((option) => (
                  <option key={option.value} value={option.value} disabled={option.disabled}>
                    {option.label}
                  </option>
                ))}
              </MultiSelect>
            )}
          </Field>
        </VStack>
      )}
    />
  ),
} satisfies Meta<{ colorMode: ResolvedColorMode }>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };

import type { StorybookConfig } from "@storybook/react-vite";

const config = {
  framework: "@storybook/react-vite",
  stories: ["../src/**/*.stories.tsx"],
  typescript: { reactDocgen: false },
} satisfies StorybookConfig;

export default config;

import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["packages/ui/test/**/*.test.{ts,tsx}"],
    environment: "jsdom",
    setupFiles: ["./packages/ui/test/setup.ts"],
    coverage: {
      provider: "v8",
      include: ["packages/ui/src/**/*.{ts,tsx}"],
      exclude: ["**/*.d.ts", "**/*.test.{ts,tsx}", "**/*.stories.tsx"],
      thresholds: { lines: 80, branches: 80 },
    },
  },
});

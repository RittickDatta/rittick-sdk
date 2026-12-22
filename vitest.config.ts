import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: "ui",
          include: ["packages/ui/test/**/*.test.{ts,tsx}"],
          environment: "jsdom",
          setupFiles: ["./packages/ui/test/setup.ts"],
        },
      },
      {
        test: {
          name: "auth",
          include: ["packages/auth/test/**/*.test.ts"],
          environment: "node",
        },
      },
    ],
    coverage: {
      provider: "v8",
      include: ["packages/ui/src/**/*.{ts,tsx}"],
      exclude: ["**/*.d.ts", "**/*.test.{ts,tsx}", "**/*.stories.tsx"],
      thresholds: { lines: 80, branches: 80 },
    },
  },
});

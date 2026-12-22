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
      include: ["packages/ui/src/**/*.{ts,tsx}", "packages/auth/src/{core,backend}/**/*.ts"],
      exclude: ["**/*.d.ts", "**/*.test.{ts,tsx}", "**/*.stories.tsx"],
      thresholds: {
        lines: 80,
        branches: 80,
        "packages/ui/src/**/*.{ts,tsx}": { lines: 80, branches: 80 },
        "packages/auth/src/core/**/*.ts": { lines: 90, branches: 90 },
        "packages/auth/src/backend/**/*.ts": { lines: 80, branches: 80 },
      },
    },
  },
});

import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.js"],
    coverage: {
      provider: "v8",
      include: ["src/**"],
      thresholds: { lines: 80, branches: 80 },
    },
  },
});

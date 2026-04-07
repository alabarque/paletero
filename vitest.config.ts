import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@paletero/core": path.resolve(__dirname, "packages/core/src"),
      "@paletero/infrastructure": path.resolve(
        __dirname,
        "packages/infrastructure/src"
      )
    }
  },
  test: {
    environment: "node",
    include: [
      "packages/core/tests/**/*.test.ts",
      "apps/mobile/src/**/*.test.ts"
    ],
    setupFiles: ["packages/core/tests/setup.ts"]
  }
});

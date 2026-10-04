import { defineConfig } from "vitest/config";
import { baseConfig } from "../../vitest.config.base";

export default defineConfig({
  test: {
    ...baseConfig,
    environment: "jsdom",
  },
});

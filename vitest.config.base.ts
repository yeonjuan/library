export const baseConfig = {
  globals: true,
  coverage: {
    enabled: true,
    provider: "v8" as const,
    reporter: ["text", "lcov"],
    include: ["src/**/*.{js,ts}"],
    thresholds: {
      branches: 100,
      functions: 100,
      lines: 100,
      statements: 100,
    },
  },
};

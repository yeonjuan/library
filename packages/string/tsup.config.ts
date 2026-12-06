import { defineConfig } from "tsup";

const common = {
  dts: true,
  clean: true,
  sourcemap: false,
  skipNodeModulesBundle: true,
  minify: true,
} as const;

export default defineConfig([
  {
    ...common,
    format: ["cjs"],
    target: ["es2016"],
    outDir: "dist/cjs",
    entry: ["src/index.ts"],
  },
  {
    ...common,
    format: ["esm"],
    target: ["esnext"],
    outDir: "dist/esm",
    entry: ["src/**/*.ts", "!src/**/*.spec.ts"],
  },
]);

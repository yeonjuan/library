# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Yarn 4 workspaces monorepo (`packages/*`) publishing small, dependency-free TypeScript utility packages under the `@library/*` npm scope. Turborepo fans out `build`/`test` across packages; Lerna handles versioning and publishing (fixed version mode, all packages share one version from `lerna.json`).

Current packages:

- `@library/color` — hex/RGB color conversion (`hexToRgb`, `rgbToHex`, `rgbToCssString`), Node test env.
- `@library/dom` — DOM helpers (`uniqueSelectorOf`), jsdom test env.
- `@library/react` — React hooks (`useBoolean`, `useDisclosure`), jsdom test env, `react` peer dependency.

## Commands

Package manager is Yarn 4 (`yarnPath` pinned in `.yarnrc.yml`, `nodeLinker: node-modules`). Use `yarn`, not npm.

```bash
yarn install
yarn build          # turbo run build (--no-cache --force) across all packages
yarn test           # turbo run test across all packages
yarn format         # prettier --write on **/*.{ts,tsx,md}
yarn publish        # lerna publish --no-private (bumps lerna.json + package versions, tags, publishes)
yarn docs           # regenerate llms.txt files from TSDoc
yarn docs:check     # fail if llms.txt files are stale
```

Per-package (run via workspace or from the package dir):

```bash
yarn workspace @library/color test                           # all tests for one package
yarn workspace @library/color test src/hexToRgb.spec.ts      # single spec file (args pass through to vitest)
yarn workspace @library/color test -t "hexToRgb"             # by test name
yarn workspace @library/color build
```

Notes:

- `yarn lint` is wired through turbo but no package defines a `lint` script, so it is a no-op.
- `yarn docs` runs `scripts/generate-llms.mjs` (TypeScript compiler API, no extra deps). It reads each package's `src/index.ts`, follows the re-exports, and renders TSDoc (summary, `@param`, `@returns`, `@example`) plus exported types into `packages/<name>/llms.txt`, root `llms.txt` (index) and root `llms-full.txt`. These files are committed; regenerate after changing any public TSDoc. `yarn docs:check` exits 1 if they are stale.
- Vitest must be run from within a package (or via `yarn workspace`); there is no root vitest config/workspace file.

## Testing constraints

`vitest.config.base.ts` enforces **100% coverage** (branches, functions, lines, statements, v8 provider, `coverage.enabled: true`) over `src/**/*.{js,ts}`. Any new source file or uncovered branch fails `yarn test` even if all assertions pass. Add a co-located `*.spec.ts` for every new function and cover every branch. `globals: true` is set, so specs use `describe`/`it`/`expect`/`test.each` without importing them from `vitest`.

Tests are transformed by Vite/esbuild, so type errors do not fail tests; run `tsc --noEmit -p tsconfig.json` from the root to type-check.

Each package has a tiny `vitest.config.ts` that spreads `baseConfig` from the root `vitest.config.base.ts`; `packages/dom` additionally sets `environment: "jsdom"`. Copy that pattern for new packages.

## Build output and package layout

Every package follows the same shape (copy `packages/color` when adding a new one):

```
packages/<name>/
  package.json        # "type": "module", dual exports map
  tsup.config.ts      # identical across packages
  tsconfig.build.json # extends ../../tsconfig.build.json, excludes *.spec.ts
  vitest.config.ts
  README.md           # per-package API docs; root README links to it
  src/
    index.ts          # the only public entry; re-exports named functions + `export type *`
    <fn>.ts           # one function per file, with a TSDoc block including an @example
    <fn>.spec.ts
    types.ts          # shared types (optional)
```

`tsup` produces two builds from one config:

- `dist/cjs/` — single bundled `index.cjs` + `index.d.cts`, target es2016 (`main`/`require`).
- `dist/esm/` — one output file per source file (entry `src/**/*.ts` minus specs), target esnext (`module`/`import`). Because ESM is not bundled, internal imports in `src/` should use explicit `.js` extensions (as `packages/color/src/index.ts` does) so the emitted ESM resolves correctly.

Both outputs are minified with `dts: true`. `build` script runs `rimraf dist` first.

## TypeScript strictness

`tsconfig.base.json` turns on the full strict set plus `exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`, `noPropertyAccessFromIndexSignature`, `noImplicitReturns`, `noUnusedLocals/Parameters`, and `checkJs`. Expect to need non-null assertions or guards on indexed access (e.g. `hex[0]!`), and avoid optional properties set to `undefined` explicitly. `lib` includes `dom` (needed by `@library/dom`'s `HTMLElement`/`document` usage) and `types` is pinned to `["vitest/globals"]` for the ambient `describe`/`it`/`expect` globals.

TypeScript is pinned to `^6.0.3`, not the `latest` 7.x line: TS 7 is a from-scratch rewrite and removes `moduleResolution: "node"` (`node10`) outright, and tsup's bundled `rollup-plugin-dts@6.1.1` (vendored inside `tsup`'s own dist, not something `yarn add` can bump independently) crashes against TS 7's compiler-host shape during `dts` generation — no config workaround, since tsup injects its own internal `compilerOptions.baseUrl` for that step regardless of this repo's tsconfig. `moduleResolution` is `"bundler"` and `ignoreDeprecations: "6.0"` silences TS6's `baseUrl`-deprecated warning that same internal override triggers. Re-check tsup/rollup-plugin-dts TS7 support before attempting to move past 6.x.

## Conventions

- Public API functions get a TSDoc comment with `@param`, `@returns`, and a fenced `@example`; the same example is duplicated into the package `README.md` under an `### <fn>` heading linked from the `## API` list.
- Commits follow Conventional Commits with optional package scope, e.g. `feat(color): add rgbToHex`, `docs: add README.md`. Version bump commits (`v0.0.5`) are produced by `lerna publish`.
- Prettier uses defaults (`.prettierrc` is `{}`).

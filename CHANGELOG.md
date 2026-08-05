# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-08-04

Full modernization of the toolchain, dependencies, and theming.

### Added

- ESLint flat config for Vue + TypeScript, Prettier, and a `.prettierignore`.
- Vitest with `@vue/test-utils` and jsdom: unit tests for all six sort
  algorithms plus an app-mount smoke test.
- GitHub Actions CI that lints, checks formatting, type-checks, tests, and
  builds on every pull request and on pushes to `main`.
- `netlify.toml` pinning the production build to Node 24 (required by Vite 8).
- `lint`, `format`, `format:check`, `test`, and `test:run` npm scripts.

### Changed

- Upgraded PrimeVue 3 to 4, moving to styled-mode theming with the Aura preset.
  Dark mode is now a `.dark` class toggle via `darkModeSelector` instead of the
  old stylesheet-mutation hack.
- Renamed the PrimeVue `Dropdown` component to `Select` (the v4 rename).
- Migrated the design-token CSS variables to their v4 (`--p-*`) names.
- Defaulted the app to dark mode and an initial dataset of 60 bars.
- Upgraded Vue 3.2 to 3.5, Vite 4 to 8, and `@vitejs/plugin-vue`, `vue-tsc`,
  `@vue/tsconfig`, `@types/node`, and `primeicons` to their latest versions.
- Replaced the unmaintained `npm-run-all` with `npm-run-all2`.
- Pinned TypeScript to the latest 5.x (5.9) rather than 7. TypeScript 7 (the
  native rewrite) is not yet supported by `typescript-eslint` or `vue-tsc`.

### Removed

- `src/utils/helpers.ts` and its `manuallyUpdateTheme` stylesheet hack, made
  obsolete by PrimeVue 4 theming.
- The unused `@vitejs/plugin-vue-jsx` plugin (no JSX in the codebase) and the
  dead `COLORS_DARK` and `THEMES.file` constants.

### Fixed

- Selection sort used a malformed `var(--yellow-300` value (missing the closing
  parenthesis), so the "smallest value" highlight never rendered; it now uses
  the shared `COLORS.YELLOW` token.

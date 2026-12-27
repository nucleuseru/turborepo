A modern monorepo powered by [Turborepo](https://turborepo.dev/), [pnpm](https://pnpm.io/), and [TypeScript](https://www.typescriptlang.org/).

## Overview

This is a monorepo template configured with fast Rust/native tooling (`oxfmt` and `oxlint`), Effect v4, TypeScript 7 with `@effect/tsgo` (LSP and type-aware lint rules), and Turborepo task orchestration and generators.

## Project Structure

```
turborepo/
├── apps/                  # Application packages
├── packages/              # Shared TypeScript packages (@repo/*)
├── turbo/generators/      # Custom @turbo/gen package generator
├── .oxfmtrc.json          # oxfmt formatter configuration
├── .oxlintrc.json         # oxlint linter configuration
├── tsconfig.base.json     # Shared base TypeScript configuration
└── turbo.json             # Turborepo task pipeline
```

## Tech Stack

- **Build System**: [Turborepo](https://turborepo.dev/) v2.11.13
- **Package Manager**: [pnpm](https://pnpm.io/) v12.21.0
- **Language**: [TypeScript](https://www.typescriptlang.org/) v7.0.2 with [Effect](https://effect.website/) v4 and `@effect/tsgo`
- **Code Quality**:
  - `oxlint` v1.94.0 (`typescript`, `unicorn`, `oxc` plugins)
  - `oxfmt` v0.79.0 (import sorting & Tailwind CSS class sorting)

## Prerequisites

- Node.js >= 24
- pnpm 12.21.0 (enforced via `packageManager` field)

## Getting Started

```bash
# Install dependencies (also runs effect-tsgo patch --typescript --oxlint)
pnpm install
```

### Available Scripts

```bash
pnpm dev              # Run all apps in development mode
pnpm build            # Build all packages and apps
pnpm test             # Run tests across workspaces
pnpm lint             # Lint with oxlint
pnpm format           # Format files with oxfmt --write
pnpm format:check     # Check formatting without writing
pnpm typecheck        # Type-check all packages and apps
pnpm gen              # Run Turborepo generator interactively
pnpm clean            # Remove node_modules and run clean tasks
```

### Adding a New Package

```bash
pnpm gen
# or pass the name directly:
pnpm turbo gen package --args <name>
```

Scaffolds a new `@repo/<name>` TypeScript package under `packages/` extending `../../tsconfig.base.json`, validates kebab-case naming and duplicates, and runs `pnpm install --offline` to link the workspace.

## Tooling Configuration

- **`tsconfig.base.json`**: Strict TypeScript 7 base config (`ES2022` target, `ESNext` module, `bundler` resolution, `verbatimModuleSyntax`, `noUncheckedIndexedAccess`, Effect language service plugin via `@effect/tsgo`).
- **`.oxlintrc.json`**: Uses `@effect/tsgo/oxlint-schema.json`, extends `@effect/tsgo/oxlint-presets/recommended.json` (type-aware `effecttsgo` rules), with `typescript`, `unicorn`, and `oxc` plugins (`correctness: "error"`, `suspicious: "warn"`).
- **`.oxfmtrc.json`**: Enables `sortImports` and `sortTailwindcss` (`cn`, `cva`).
- **`turbo.json`**: Orchestrates `build`, `typecheck`, `test`, `clean`, and `dev` tasks.

# Turborepo Monorepo

A pnpm + Turborepo monorepo configured for full-stack web, mobile, Effect backend, and Convex PaaS development.

## Workspaces

```
turborepo/
├── apps/
│   ├── web/               # @repo/web — Next.js 16 (App Router) + Tailwind CSS v4 + Vitest/RTL + Playwright
│   ├── native/            # @repo/native — Expo 58 + Expo Router + Uniwind + EAS + jest-expo/RNTL + Maestro
│   └── api/               # @repo/api — Effect v4 HttpApi server (@effect/platform-node) + Dockerfile + @effect/vitest
├── packages/
│   ├── shared/            # @repo/shared — Shared Effect v4 schemas, HttpApi contract/client, env parser & CSS tokens
│   └── convex/            # @repo/convex — Convex schema & functions in src/ (convex.json) + convex-test (edge-runtime)
├── turbo/generators/      # Custom @turbo/gen generators (`package`, `init`)
├── .agents/
│   ├── rules/             # Workspace rules (meta, expo, fallow, graphify)
│   └── skills/            # Official agent skills (Effect, Fallow, Convex, Expo, Uniwind, shadcn, Vercel, Better Auth, TanStack Query)
├── .githooks/             # Tracked git hooks (fallow pre-commit, graphify post-*)
├── .github/               # CI workflow (verify, build, fallow PR audit), Dependabot & PR template
├── .vscode/               # Recommended extensions & oxfmt/oxlint/TS7 workspace settings
├── .editorconfig          # Cross-editor formatting defaults
├── .oxfmtrc.json          # oxfmt formatter configuration
├── .oxlintrc.json         # oxlint linter configuration
├── .fallowrc.json         # fallow dead-code & PR audit configuration
├── pnpm-workspace.yaml    # Workspace globs + shared dependency catalog
├── tsconfig.base.json     # Shared strict TypeScript 7 configuration
└── turbo.json             # Turborepo task pipeline
```

## Prerequisites

- Node.js >= 24
- pnpm 12.21.0 (enforced via `packageManager` field)

## Getting Started

```bash
# Install dependencies (hoisted linker for Expo/React Native + effect-tsgo patch)
pnpm install
```

### Common Scripts

```bash
pnpm dev              # Run dev servers across workspaces
pnpm build            # Build all packages and apps
pnpm typecheck        # Type-check all workspaces
pnpm test             # Run all unit/component tests (Vitest + jest-expo)
pnpm test:e2e         # Run Playwright E2E tests (builds web first)
pnpm lint             # Lint with oxlint (includes effecttsgo type-aware rules)
pnpm format           # Format files with oxfmt --write
pnpm format:check     # Check formatting without writing
pnpm verify           # Run format:check, lint, typecheck, and test
pnpm fallow:audit     # Run fallow audit against main
pnpm hooks:install    # Point git core.hooksPath at .githooks
pnpm gen              # Run Turborepo generators interactively (`package`, `init`)
pnpm clean            # Remove node_modules and run clean tasks
```

### Targeted Workspace Commands

```bash
pnpm --filter @repo/web dev
pnpm --filter @repo/web test:e2e
pnpm --filter @repo/native dev
pnpm --filter @repo/native e2e:maestro
pnpm --filter @repo/api dev
pnpm --filter @repo/convex dev
pnpm --filter @repo/convex codegen
```

### Adding a New Shared Package

```bash
pnpm turbo gen package --args <name>
```

Scaffolds a `@repo/<name>` TypeScript package under `packages/` extending `../../tsconfig.base.json` with Effect + `@effect/vitest` tests preconfigured via the pnpm `catalog:`.

## New Project Checklist

See [SETUP.md](./SETUP.md) for the full project-specific post-template setup guide (native bundle IDs, EAS, env files, Convex/Effect backend wiring, Playwright/Maestro, and CI secrets).

Quick start:

1. Run `pnpm install` (installs dependencies, patches `effect-tsgo`, and activates `.githooks/`).
2. Run `pnpm turbo gen init` to rename project identifiers (`package.json`, `apps/native/app.json`, `apps/web/src/app/layout.tsx`, `README.md`) and optionally prune unused backend workspaces (`apps/api` or `packages/convex`).
3. Copy workspace `.env.example` files to `.env.local` (or `.env`) and populate your values.
4. Replace or remove the disposable `task*` example files once the first real feature lands.
5. Run `pnpm verify` and `pnpm build`.

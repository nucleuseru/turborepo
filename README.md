# Turborepo Monorepo

A pnpm + Turborepo monorepo configured for full-stack web, mobile, Effect backend, and Convex PaaS development.

## Workspaces

```
turborepo/
├── apps/
│   ├── web/               # @repo/web — Next.js 16 (App Router) + Tailwind CSS v4 + Vitest/RTL
│   ├── native/            # @repo/native — Expo 58 + Expo Router + Uniwind + jest-expo/RNTL
│   └── api/               # @repo/api — Effect v4 HttpApi server (@effect/platform-node) + @effect/vitest
├── packages/
│   ├── shared/            # @repo/shared — Shared Effect v4 schemas & HttpApi contract + @effect/vitest
│   └── convex/            # @repo/convex — Convex schema & functions in src/ (convex.json) + convex-test (edge-runtime)
├── turbo/generators/      # Custom @turbo/gen package generator (includes Vitest setup)
├── .agents/
│   ├── rules/             # Workspace rules (meta, expo, fallow, graphify)
│   └── skills/            # Official agent skills (Effect, Fallow, Convex, Expo, Uniwind, shadcn, Vercel, Better Auth, TanStack Query)
├── .githooks/             # Tracked git hooks (fallow pre-commit, graphify post-*)
├── .github/workflows/     # CI workflow (pnpm verify && pnpm build)
├── .oxfmtrc.json          # oxfmt formatter configuration
├── .oxlintrc.json         # oxlint linter configuration
├── .fallowrc.json         # fallow dead-code & PR audit configuration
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
pnpm test             # Run all tests (Vitest + jest-expo)
pnpm lint             # Lint with oxlint (includes effecttsgo type-aware rules)
pnpm format           # Format files with oxfmt --write
pnpm format:check     # Check formatting without writing
pnpm verify           # Run format:check, lint, typecheck, and test
pnpm fallow:audit     # Run fallow audit against main
pnpm hooks:install    # Point git core.hooksPath at .githooks
pnpm gen              # Run Turborepo generator interactively
pnpm clean            # Remove node_modules and run clean tasks
```

### Targeted Workspace Commands

```bash
pnpm --filter @repo/web dev
pnpm --filter @repo/native dev
pnpm --filter @repo/api dev
pnpm --filter @repo/convex dev
pnpm --filter @repo/convex codegen
```

### Adding a New Shared Package

```bash
pnpm turbo gen package --args <name>
```

Scaffolds a `@repo/<name>` TypeScript package under `packages/` extending `../../tsconfig.base.json` with Effect + `@effect/vitest` tests preconfigured.

## New Project Checklist

1. Run `pnpm install` (installs dependencies, patches `effect-tsgo`, and activates `.githooks/`).
2. Rename project identifiers in `apps/native/app.json` (`name`, `slug`, `scheme`), root `package.json`, and `README.md`.
3. Choose your backend (`apps/api` and/or `packages/convex`), remove any unused workspace and its corresponding `.agents/skills/*` folders.
4. Replace or remove the disposable `task*` example files once the first real feature lands.
5. Add new environment variables to workspace `.env.example` files and run `pnpm verify`.

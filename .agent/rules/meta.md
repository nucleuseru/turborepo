---
trigger: always_on
---

# Project Meta

This project uses the following technologies and tools. All contributions and operations should adhere to their patterns and conventions:

- **Package Manager**: pnpm
- **Monorepo Management**: Turborepo
- **Runtime Environment**: Node.js
- **Tooling**: `oxfmt`, `oxlint`, TypeScript 7 (`@effect/tsgo`, `@effect/language-service`)

## Development Guidelines

1. **Package Management**: Always use `pnpm` for installing dependencies and running scripts. Avoid using `npm`, `npx`, `yarn` at all cost.
2. **Task Execution**: Use root scripts (`pnpm build`, `pnpm lint`, `pnpm format`, `pnpm format:check`, `pnpm typecheck`, `pnpm test`) or `turbo` commands to run tasks across the monorepo.
3. **Tooling**: Use the root-configured tools (`.oxfmtrc.json`, `.oxlintrc.json`, `tsconfig.base.json`). Do not add per-package ESLint or Prettier configs.
4. **Monorepo Structure**: The project is organized into `apps/` and `packages/`. Shared packages use the `@repo/*` scope and extend `../../tsconfig.base.json`.
5. **Package generation**: Use `pnpm turbo gen package --args [name]` to create a new shared TypeScript package in the monorepo.
6. **Verify before finishing**: Run `pnpm format:check && pnpm lint && pnpm typecheck` after code or config changes.

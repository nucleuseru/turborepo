---
trigger: always_on
---

# Project Meta

This project uses the following technologies and tools. All contributions and operations should adhere to their patterns and conventions:

- **Package Manager**: pnpm (`nodeLinker: hoisted` for React Native / Expo compatibility)
- **Monorepo Management**: Turborepo
- **Runtime Environment**: Node.js (`>=24`)
- **Workspaces**:
  - `apps/web` (`@repo/web`) — Next.js 16 + Tailwind CSS v4 + Vitest / RTL
  - `apps/native` (`@repo/native`) — Expo 58 + Expo Router + Uniwind + `jest-expo` / RNTL
  - `apps/api` (`@repo/api`) — Effect v4 `HttpApi` backend + `@effect/vitest`
  - `packages/convex` (`@repo/convex`) — Convex BaaS (`src/` via `convex.json`) + `convex-test`
  - `packages/shared` (`@repo/shared`) — Shared Effect v4 domain schemas & API contracts
- **Defaults**: **Better Auth** for authentication; **TanStack Query** for data fetching when not using Convex as the backend; **shadcn/ui** for web UI components.
- **Tooling**: `oxfmt`, `oxlint`, TypeScript 7 (`@effect/tsgo`), `effect` v4, `fallow`, `graphify`

## Development Guidelines

1. **Package Management**: Always use `pnpm` (and `pnpm dlx` instead of `npx`) for installing dependencies and running scripts. Avoid `npm`, `npx`, and `yarn`.
2. **Task Execution**: Use root scripts (`pnpm build`, `pnpm lint`, `pnpm format`, `pnpm format:check`, `pnpm typecheck`, `pnpm test`, `pnpm fallow:audit`) or `turbo` commands.
3. **Tooling**: Use the root-configured tools (`.oxfmtrc.json`, `.oxlintrc.json`, `tsconfig.base.json`). Do not add per-package ESLint or Prettier configs.
4. **Monorepo Structure**: Shared packages live in `packages/` under the `@repo/*` scope and extend `../../tsconfig.base.json`.
5. **Package Generation**: Use `pnpm turbo gen package --args [name]` to create a new shared TypeScript package in the monorepo.
6. **Verify Before Finishing**: Run `pnpm format:check && pnpm lint && pnpm typecheck && pnpm test` after code or config changes.

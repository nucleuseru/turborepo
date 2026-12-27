# Monorepo Agent Instructions

pnpm + Turborepo monorepo (`apps/*`, `packages/*`).

## Rules

Read and follow the workspace rules in `.agents/rules/`:

- `.agents/rules/meta.md` — Stack, workspace map, tooling, and verification
- `.agents/rules/expo.md` — Native UI and icon conventions for `apps/native`
- `.agents/rules/fallow.md` — Dead-code, coupling, and PR audit workflow
- `.agents/rules/graphify.md` — Knowledge graph queries and updates

## Non-Negotiables

- Use `pnpm` / `pnpm dlx` (not `npm`, `npx`, `yarn`).
- Verify changes with `pnpm verify` (`format:check`, `lint`, `typecheck`, `test`).
- Git hooks live in `.githooks/` (activated via `pnpm install` / `pnpm hooks:install`). Do not bypass with `--no-verify`.
- Do not hand-edit generated files: `packages/convex/src/_generated/**`, `next-env.d.ts`, `uniwind-types.d.ts`.

## Effect

Before writing any Effect code, first read `node_modules/effect/AGENTS.md`
**completely**, and follow the links in the file when required.

If you need to learn more about particular Effect apis and concepts that the
guide doesn't cover, search through the source code in `node_modules/effect/src`.

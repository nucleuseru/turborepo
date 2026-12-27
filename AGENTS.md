# Monorepo Agent Instructions

This repository is a pnpm + Turborepo monorepo with apps under `apps/` and shared packages under `packages/`.

- **Defaults**: Always use **Better Auth** for authentication, **TanStack Query** (`@tanstack/react-query`) for data fetching when not using Convex as the backend, and **shadcn/ui** for web UI components.

# Learning more about Effect

This repository uses the Effect Typescript library.

Before writing any Effect code, first read `node_modules/effect/AGENTS.md`
**completely**, and follow the links in the file when required.

If you need to learn more about particular Effect apis and concepts that the
guide doesn't cover, search through the source code in `node_modules/effect/src`.

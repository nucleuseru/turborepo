# Post-Template Setup Guide

Use this checklist after creating a new repository from this template. Everything here is **project-specific** and intentionally left generic in the starter.

---

## 1. Install & Bootstrap Project Identifiers

1. Install dependencies (sets up the hoisted linker, patches `@effect/tsgo`, and activates `.githooks/`):
   ```bash
   pnpm install
   ```
2. Run the interactive bootstrap generator to rename project identifiers and optionally prune unused backend workspaces (`apps/api` or `packages/convex`):
   ```bash
   pnpm turbo gen init
   ```
3. Review root `package.json` and update project metadata (`name`, `license`, `repository`, `author`) as needed.

---

## 2. Configure Native App Identifiers & EAS (`apps/native`)

1. Open `apps/native/app.json` and add platform identifiers (required for `expo prebuild`, EAS builds, deep linking, and Maestro):
   ```json
   {
     "expo": {
       "ios": {
         "bundleIdentifier": "com.yourorg.yourapp"
       },
       "android": {
         "package": "com.yourorg.yourapp"
       }
     }
   }
   ```
2. Update `name`, `slug`, `scheme`, app icons, and splash screen assets in `apps/native/app.json`.
3. If using Expo Development Builds (recommended for Maestro and custom native modules), install `expo-dev-client`:
   ```bash
   pnpm --filter @repo/native add expo-dev-client
   ```
4. Link your Expo / EAS project and configure store submission details in `apps/native/eas.json`:
   ```bash
   cd apps/native && pnpm dlx eas-cli init
   ```
   Populate `submit.production` in `apps/native/eas.json` with your Apple Developer / App Store Connect and Google Play service account details when ready to ship.

---

## 3. Environment Variables

Copy each workspace's `.env.example` into a local `.env` / `.env.local` file and fill in real values:

| Workspace      | Example file                   | Local file                   | Key variables                                   |
| -------------- | ------------------------------ | ---------------------------- | ----------------------------------------------- |
| `@repo/api`    | `apps/api/.env.example`        | `apps/api/.env`              | `PORT`, `HOST`                                  |
| `@repo/web`    | `apps/web/.env.example`        | `apps/web/.env.local`        | `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_CONVEX_URL` |
| `@repo/native` | `apps/native/.env.example`     | `apps/native/.env.local`     | `EXPO_PUBLIC_API_URL`, `EXPO_PUBLIC_CONVEX_URL` |
| `@repo/convex` | `packages/convex/.env.example` | `packages/convex/.env.local` | `CONVEX_DEPLOYMENT`, `CONVEX_URL`               |

When adding new environment variables:

- Validate them in `apps/api/src/env.ts` (server) or `packages/shared/src/env.ts` (shared client).
- Declare them in `turbo.json` (`globalEnv` or `tasks.build.env`) so Turborepo caches stay accurate.

---

## 4. Backend & Auth Wiring

### If using Convex (`packages/convex`)

1. Initialize and link your Convex deployment:
   ```bash
   pnpm --filter @repo/convex dev
   ```
2. Copy the generated deployment URL into `NEXT_PUBLIC_CONVEX_URL` (`apps/web/.env.local`) and `EXPO_PUBLIC_CONVEX_URL` (`apps/native/.env.local`).
3. Wrap your web and native root layouts with `ConvexProvider` using `createWebConvexClient()` (`apps/web/src/lib/convex.ts`) and `createNativeConvexClient()` (`apps/native/src/lib/convex.ts`).

### If using the Effect API (`apps/api`)

1. Update the OpenAPI title/metadata in `packages/shared/src/api.ts`.
2. Add your database/storage layers and auth middleware in `apps/api/src/`.
3. Configure deployment environment variables and health checks for `apps/api/Dockerfile` (e.g. Fly.io, Railway, Cloud Run, Render).

### Authentication & Data Fetching

- **Auth**: Configure Better Auth (`BETTER_AUTH_SECRET`, trusted origins, database adapter, OAuth providers).
- **Client data fetching**: If calling `apps/api` from React without Convex, wire TanStack Query around `callWebApi` (`apps/web/src/lib/api-client.ts`) and `callNativeApi` (`apps/native/src/lib/api-client.ts`).

---

## 5. Branding & Design Tokens

1. Customize shared cross-platform colors and radii in `packages/shared/src/tokens.css` (imported by both web Tailwind v4 and native Uniwind).
2. Customize shadcn/ui theme variables, fonts, and metadata in:
   - `apps/web/src/app/globals.css`
   - `apps/web/src/app/layout.tsx`
   - `apps/web/components.json`

---

## 6. E2E Testing Setup

### Web (Playwright)

1. Install the Chromium browser binary locally:
   ```bash
   pnpm --filter @repo/web exec playwright install chromium
   ```
2. Run the smoke test (builds `@repo/web` first):
   ```bash
   pnpm test:e2e
   ```
3. Replace `apps/web/e2e/home.spec.ts` with your real user journeys and optionally add a Playwright job to `.github/workflows/ci.yml`.

### Native (Maestro)

1. Install the Maestro CLI locally:
   ```bash
   curl -Ls "https://get.maestro.mobile.dev" | bash
   ```
2. Update `appId` in `apps/native/.maestro/smoke.yaml` to match your `ios.bundleIdentifier` / `android.package` from `apps/native/app.json` (or `host.exp.Exponent` if testing via Expo Go with `openLink`).
3. Boot an iOS Simulator or Android Emulator with a development/standalone build installed, then run:
   ```bash
   pnpm --filter @repo/native e2e:maestro
   ```

---

## 7. GitHub & CI/CD

1. Configure branch protection on `main` requiring the `verify` job from `.github/workflows/ci.yml`.
2. Add repository/environment secrets for your hosting and release targets (e.g. Vercel, EAS `EXPO_TOKEN`, `CONVEX_DEPLOY_KEY`, container registry credentials).
3. Review `.github/dependabot.yml` (schedule and dependency groups) and `.github/pull_request_template.md`.
4. If you want `fallow audit` enforced in CI on every PR, add a step to install the `fallow` CLI in `.github/workflows/ci.yml`.

---

## 8. Remove Template Scaffolding & Verify

Once your first real feature is in place:

1. Remove the disposable `task*` example files across `packages/shared`, `apps/api`, `packages/convex`, `apps/web`, and `apps/native`.
2. Run the full verification suite:
   ```bash
   pnpm verify
   pnpm build
   pnpm fallow:audit
   graphify update .
   ```

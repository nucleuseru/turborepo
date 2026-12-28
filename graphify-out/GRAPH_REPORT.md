# Graph Report - turborepo  (2026-12-28)

## Corpus Check
- 86 files · ~14,949 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: (none) 7, .hbs 5, .example 4)

## Summary
- 603 nodes · 800 edges · 49 communities (39 shown, 10 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2e115e43`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Package Manifest & Dependencies
- Turbo Task Pipeline
- Turbo Package Generator
- compilerOptions
- dependencies
- steps
- web/package.json
- .oxlintrc.json
- catalog
- index.ts
- api/package.json
- tasks.ts
- convex/package.json
- shared/package.json
- expo
- compilerOptions
- compilerOptions
- scripts
- convex.json
- css.d.ts
- native/package.json
- components.json
- dependencies
- layout.tsx
- metro.config.js
- button.tsx
- .oxfmtrc.json
- _layout.tsx
- scripts
- task-card.tsx
- updates
- tasks.ts
- @testing-library/jest-dom
- tsconfig.base.json
- api/tsconfig.json
- convex/tsconfig.json
- shared/tsconfig.json
- @playwright/test
- pull_request_template.md
- Post-Template Setup Guide
- react@catalog:
- settings

## God Nodes (most connected - your core abstractions)
1. `scripts` - 16 edges
2. `compilerOptions` - 13 edges
3. `expo` - 10 edges
4. `compilerOptions` - 9 edges
5. `generator()` - 9 edges
6. `scripts` - 8 edges
7. `catalog` - 8 edges
8. `tasks` - 8 edges
9. `with` - 7 edges
10. `scripts` - 7 edges

## Surprising Connections (you probably didn't know these)
- `If using Convex (`packages/convex`)` --references--> `createNativeConvexClient()`  [INFERRED]
  SETUP.md → apps/native/src/lib/convex.ts
- `If using Convex (`packages/convex`)` --references--> `createWebConvexClient()`  [INFERRED]
  SETUP.md → apps/web/src/lib/convex.ts
- `TaskCardProps` --references--> `TaskStatus`  [EXTRACTED]
  apps/native/src/components/task-card.tsx → packages/shared/src/task.ts
- `TaskSummaryProps` --references--> `TaskStatus`  [EXTRACTED]
  apps/web/src/components/task-summary.tsx → packages/shared/src/task.ts
- `getNativeEnv()` --calls--> `parseClientEnv()`  [EXTRACTED]
  apps/native/src/lib/env.ts → packages/shared/src/env.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Root Monorepo Tooling Configuration** — tsconfig_base, oxlintrc, oxfmtrc, turbo [EXTRACTED 1.00]

## Communities (49 total, 10 thin omitted)

### Community 0 - "Package Manifest & Dependencies"
Cohesion: 0.06
Nodes (41): devDependencies, effect@catalog:, @effect/tsgo@0.73.4, oxfmt@^0.79.0, oxlint@1.94.0, oxlint-tsgolint@7.0.2008, turbo@^2.11.13, @turbo/gen@^2.11.13 (+33 more)

### Community 1 - "Turbo Task Pipeline"
Cohesion: 0.08
Nodes (24): Turborepo, dependsOn, env, inputs, outputs, cache, cache, cache (+16 more)

### Community 2 - "Turbo Package Generator"
Cohesion: 0.19
Nodes (18): assertValid(), findExistingTsPackageByName(), generator(), getRepoRoot(), getTsPackageShortName(), isRecord(), normalizeTsInput(), pruneUnusedBackends() (+10 more)

### Community 3 - "compilerOptions"
Cohesion: 0.15
Nodes (13): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, module, moduleResolution, noUncheckedIndexedAccess, plugins (+5 more)

### Community 4 - "dependencies"
Cohesion: 0.10
Nodes (20): dependencies, convex@catalog:, expo-constants@~58.0.16, expo-linking@~58.0.18, expo-symbols@~58.0.5, expo-system-ui@~58.0.7, @expo/ui@~58.2.1, react-native@0.88.2 (+12 more)

### Community 5 - "steps"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, jobs, verify, name, on, pull_request (+15 more)

### Community 6 - "web/package.json"
Cohesion: 0.11
Nodes (23): devDependencies, babel-plugin-react-compiler@^1.0.0, jsdom@^31.3.0, tailwindcss@catalog:, @tailwindcss/turbopack@^4.3.5, @testing-library/react@^16.3.3, @types/react@catalog:, @types/react-dom@^19.3.0 (+15 more)

### Community 7 - ".oxlintrc.json"
Cohesion: 0.13
Nodes (14): categories, correctness, suspicious, env, builtin, extends, ignorePatterns, overrides (+6 more)

### Community 8 - "catalog"
Cohesion: 0.13
Nodes (14): allowBuilds, esbuild, @parcel/watcher, @swc/core, catalog, convex, effect, @effect/vitest (+6 more)

### Community 9 - "index.ts"
Cohesion: 0.11
Nodes (29): AllRoutes, ApiHandlersLayer, ApiRoutes, DocsRoute, ServerConfig, SystemApiHandlers, TasksApiHandlers, ServerLive (+21 more)

### Community 10 - "api/package.json"
Cohesion: 0.10
Nodes (24): dependencies, effect@catalog:, @effect/platform-node@^4.2.2, @repo/shared@workspace:*, devDependencies, @effect/vitest@catalog:, esbuild@^0.25.0, vitest@catalog: (+16 more)

### Community 11 - "tasks.ts"
Cohesion: 0.17
Nodes (14): callNativeApi, createNativeConvexClient(), getNativeEnv(), callWebApi, createWebConvexClient(), getWebEnv(), ClientEnv, NonEmptyUrl (+6 more)

### Community 12 - "convex/package.json"
Cohesion: 0.11
Nodes (21): dependencies, convex@catalog:, devDependencies, convex-test@^0.0.76, @edge-runtime/vm@^5.0.0, vite@^8.4.6, vitest@catalog:, convex (+13 more)

### Community 13 - "shared/package.json"
Cohesion: 0.13
Nodes (17): dependencies, effect@catalog:, devDependencies, @effect/vitest@catalog:, vitest@catalog:, exports, ./tokens.css, effect (+9 more)

### Community 14 - "expo"
Cohesion: 0.17
Nodes (11): typedRoutes, expo, experiments, name, newArchEnabled, orientation, plugins, scheme (+3 more)

### Community 15 - "compilerOptions"
Cohesion: 0.17
Nodes (11): compilerOptions, allowImportingTsExtensions, allowJs, incremental, jsx, lib, noEmit, paths (+3 more)

### Community 16 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, allowImportingTsExtensions, jsx, noEmit, paths, types, extends, include

### Community 17 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, android, dev, e2e:maestro, ios, test, typecheck, web

### Community 20 - "native/package.json"
Cohesion: 0.17
Nodes (15): devDependencies, jest@^30.5.2, jest-expo@~58.0.18, @testing-library/react-native@^14.1.1, @types/jest@^30.0.0, @types/react@catalog:, @types/react, main (+7 more)

### Community 23 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 24 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, convex@catalog:, @phosphor-icons/react@^2.1.10, react@catalog:, react-dom@^19.3.1, @repo/shared@workspace:*, shadcn@^4.24.1, tw-animate-css@^1.5.0 (+7 more)

### Community 25 - "layout.tsx"
Cohesion: 0.18
Nodes (5): nextConfig, next@^16.5.3, geist, metadata, next

### Community 26 - "metro.config.js"
Cohesion: 0.25
Nodes (7): config, { getDefaultConfig }, { withUniwindConfig }, expo@~58.1.5, uniwind@^1.14.1, expo, uniwind

### Community 27 - "button.tsx"
Cohesion: 0.22
Nodes (8): @base-ui/react@^1.10.0, class-variance-authority@^0.7.1, cn@^0.5.2, Button(), buttonVariants, @base-ui/react, class-variance-authority, cn

### Community 28 - ".oxfmtrc.json"
Cohesion: 0.25
Nodes (7): ignorePatterns, overrides, $schema, sortImports, sortTailwindcss, functions, oxfmt

### Community 29 - "_layout.tsx"
Cohesion: 0.29
Nodes (4): expo-router@~58.1.2, expo-status-bar@~58.0.6, expo-router, expo-status-bar

### Community 30 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, start, test, test:e2e, typecheck

### Community 31 - "task-card.tsx"
Cohesion: 0.48
Nodes (4): HomeScreen(), TaskCard(), TaskCardProps, react-native

### Community 32 - "updates"
Cohesion: 0.11
Nodes (17): patterns, patterns, effect, expo, oxc, testing, patterns, day (+9 more)

### Community 33 - "tasks.ts"
Cohesion: 0.10
Nodes (6): taskStatusValidator, create, list, taskDocValidator, updateStatus, modules

### Community 40 - "tsconfig.base.json"
Cohesion: 0.27
Nodes (9): @effect/language-service, @effect/tsgo, Node.js, oxlint, pnpm, Turborepo Package Generator, Turborepo Monorepo Template, TypeScript 7 (+1 more)

### Community 41 - "api/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, allowImportingTsExtensions, noEmit, extends, include

### Community 42 - "convex/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, jsx, noEmit, extends, include

### Community 43 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, allowImportingTsExtensions, noEmit, extends, include

### Community 44 - "@playwright/test"
Cohesion: 0.40
Nodes (3): @playwright/test@^1.66.1, port, @playwright/test

### Community 45 - "pull_request_template.md"
Cohesion: 0.50
Nodes (3): Changes, Summary, Verification

### Community 46 - "Post-Template Setup Guide"
Cohesion: 0.18
Nodes (10): 1. Install & Bootstrap Project Identifiers, 2. Configure Native App Identifiers & EAS (`apps/native`), 3. Environment Variables, 5. Branding & Design Tokens, 6. E2E Testing Setup, 7. GitHub & CI/CD, 8. Remove Template Scaffolding & Verify, Native (Maestro) (+2 more)

### Community 47 - "react@catalog:"
Cohesion: 0.33
Nodes (4): react@catalog:, react-native-screens@~4.31.0, react, react-native-screens

### Community 48 - "settings"
Cohesion: 0.67
Nodes (3): rootDir, settings, next

## Knowledge Gaps
- **1 isolated node(s):** `Node.js`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 273 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-native` connect `task-card.tsx` to `dependencies`, `native/package.json`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **What connects `Node.js` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Package Manifest & Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.05807200929152149 - nodes in this community are weakly interconnected._
- **Why does `@turbo/gen` connect `Package Manifest & Dependencies` to `Turbo Package Generator`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Should `Turbo Task Pipeline` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._
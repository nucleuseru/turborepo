# Graph Report - turborepo  (2026-12-27)

## Corpus Check
- 64 files · ~12,519 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .hbs 5, (none) 4, .example 1)

## Summary
- 503 nodes · 643 edges · 40 communities (30 shown, 10 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b431c574`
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
- pnpm Workspace Settings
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
- expo-linking@~58.0.18
- next
- @testing-library/jest-dom

## God Nodes (most connected - your core abstractions)
1. `scripts` - 15 edges
2. `compilerOptions` - 13 edges
3. `expo` - 10 edges
4. `compilerOptions` - 9 edges
5. `scripts` - 7 edges
6. `TaskStatus` - 7 edges
7. `tasks` - 7 edges
8. `generator()` - 7 edges
9. `scripts` - 6 edges
10. `compilerOptions` - 6 edges

## Surprising Connections (you probably didn't know these)
- `TaskCardProps` --references--> `TaskStatus`  [EXTRACTED]
  apps/native/src/components/task-card.tsx → packages/shared/src/task.ts
- `TaskSummaryProps` --references--> `TaskStatus`  [EXTRACTED]
  apps/web/src/components/task-summary.tsx → packages/shared/src/task.ts
- `TaskSummary()` --calls--> `summarizeTasks()`  [EXTRACTED]
  apps/web/src/components/task-summary.tsx → packages/shared/src/task.ts
- `HomePage()` --calls--> `TaskSummary()`  [EXTRACTED]
  apps/web/src/app/page.tsx → apps/web/src/components/task-summary.tsx
- `HomeScreen()` --calls--> `TaskCard()`  [EXTRACTED]
  apps/native/src/app/index.tsx → apps/native/src/components/task-card.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Root Monorepo Tooling Configuration** — tsconfig_base, oxlintrc, oxfmtrc, turbo [EXTRACTED 1.00]

## Communities (40 total, 10 thin omitted)

### Community 0 - "Package Manifest & Dependencies"
Cohesion: 0.06
Nodes (40): devDependencies, effect@^4.2.2, @effect/tsgo@0.73.4, oxfmt@^0.79.0, oxlint@1.94.0, oxlint-tsgolint@7.0.2008, turbo@^2.11.13, @turbo/gen@^2.11.13 (+32 more)

### Community 1 - "Turbo Task Pipeline"
Cohesion: 0.10
Nodes (19): Turborepo, dependsOn, inputs, outputs, cache, cache, cache, persistent (+11 more)

### Community 2 - "Turbo Package Generator"
Cohesion: 0.25
Nodes (11): assertValid(), findExistingTsPackageByName(), generator(), getRepoRoot(), getTsPackageShortName(), normalizeTsInput(), runWorkspaceSync(), SyncAttempt (+3 more)

### Community 3 - "compilerOptions"
Cohesion: 0.05
Nodes (36): compilerOptions, allowImportingTsExtensions, noEmit, extends, include, compilerOptions, jsx, noEmit (+28 more)

### Community 4 - "dependencies"
Cohesion: 0.10
Nodes (20): dependencies, convex@^1.52.0, expo-constants@~58.0.16, expo-symbols@~58.0.5, expo-system-ui@~58.0.7, @expo/ui@~58.2.1, react@^19.3.1, react-native@0.88.2 (+12 more)

### Community 5 - "steps"
Cohesion: 0.12
Nodes (16): jobs, verify, name, on, pull_request, push, branches, name (+8 more)

### Community 6 - "web/package.json"
Cohesion: 0.11
Nodes (23): devDependencies, babel-plugin-react-compiler@^1.0.0, jsdom@^31.3.0, tailwindcss@^4.3.5, @tailwindcss/turbopack@^4.3.5, @testing-library/react@^16.3.3, @types/react@^19.3.4, @types/react-dom@^19.3.0 (+15 more)

### Community 7 - ".oxlintrc.json"
Cohesion: 0.11
Nodes (18): categories, correctness, suspicious, env, builtin, extends, ignorePatterns, rootDir (+10 more)

### Community 8 - "pnpm Workspace Settings"
Cohesion: 0.29
Nodes (6): allowBuilds, esbuild, @parcel/watcher, @swc/core, nodeLinker, packages

### Community 9 - "index.ts"
Cohesion: 0.13
Nodes (24): AllRoutes, ApiHandlersLayer, ApiRoutes, DocsRoute, SystemApiHandlers, TasksApiHandlers, ServerLive, TasksStore (+16 more)

### Community 10 - "api/package.json"
Cohesion: 0.10
Nodes (24): dependencies, effect@^4.2.2, @effect/platform-node@^4.2.2, @repo/shared@workspace:*, devDependencies, @effect/vitest@^4.2.2, esbuild@^0.25.0, vitest@^5.1.2 (+16 more)

### Community 11 - "tasks.ts"
Cohesion: 0.10
Nodes (6): taskStatusValidator, create, list, taskDocValidator, updateStatus, modules

### Community 12 - "convex/package.json"
Cohesion: 0.11
Nodes (21): dependencies, convex@^1.52.0, devDependencies, convex-test@^0.0.76, @edge-runtime/vm@^5.0.0, vite@^8.4.6, vitest@^5.1.2, convex (+13 more)

### Community 13 - "shared/package.json"
Cohesion: 0.14
Nodes (16): dependencies, effect@^4.2.2, devDependencies, @effect/vitest@^4.2.2, vitest@^5.1.2, exports, effect, @effect/vitest (+8 more)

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
Cohesion: 0.29
Nodes (7): scripts, android, dev, ios, test, typecheck, web

### Community 20 - "native/package.json"
Cohesion: 0.17
Nodes (15): devDependencies, jest@^30.5.2, jest-expo@~58.0.18, @testing-library/react-native@^14.1.1, @types/jest@^30.0.0, @types/react@^19.3.4, @types/react, main (+7 more)

### Community 23 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 24 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, convex@^1.52.0, @phosphor-icons/react@^2.1.10, react@^19.3.1, react-dom@^19.3.1, @repo/shared@workspace:*, shadcn@^4.24.1, tw-animate-css@^1.5.0 (+7 more)

### Community 25 - "layout.tsx"
Cohesion: 0.20
Nodes (4): cn@^0.5.2, geist, metadata, cn

### Community 26 - "metro.config.js"
Cohesion: 0.25
Nodes (7): config, { getDefaultConfig }, { withUniwindConfig }, expo@~58.1.5, uniwind@^1.14.1, expo, uniwind

### Community 27 - "button.tsx"
Cohesion: 0.33
Nodes (6): @base-ui/react@^1.10.0, class-variance-authority@^0.7.1, Button(), buttonVariants, @base-ui/react, class-variance-authority

### Community 28 - ".oxfmtrc.json"
Cohesion: 0.25
Nodes (7): ignorePatterns, overrides, $schema, sortImports, sortTailwindcss, functions, oxfmt

### Community 29 - "_layout.tsx"
Cohesion: 0.29
Nodes (4): expo-router@~58.1.2, expo-status-bar@~58.0.6, expo-router, expo-status-bar

### Community 30 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, typecheck

### Community 31 - "task-card.tsx"
Cohesion: 0.48
Nodes (4): HomeScreen(), TaskCard(), TaskCardProps, react-native

### Community 32 - "expo-linking@~58.0.18"
Cohesion: 0.33
Nodes (4): expo-linking@~58.0.18, @repo/shared@workspace:*, @repo/shared, expo-linking

### Community 33 - "next"
Cohesion: 0.50
Nodes (3): nextConfig, next@^16.5.3, next

## Knowledge Gaps
- **1 isolated node(s):** `Node.js`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 226 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-native` connect `task-card.tsx` to `dependencies`, `native/package.json`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **What connects `Node.js` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Package Manifest & Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.05975609756097561 - nodes in this community are weakly interconnected._
- **Why does `@turbo/gen` connect `Package Manifest & Dependencies` to `Turbo Package Generator`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Should `Turbo Task Pipeline` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.05384615384615385 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
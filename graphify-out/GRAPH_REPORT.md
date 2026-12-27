# Graph Report - turborepo  (2026-12-27)

## Corpus Check
- Corpus is ~1,068 words - fits in a single context window. You may not need a graph.

## Summary
- 118 nodes · 138 edges · 9 communities
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Package Manifest & Dependencies
- Turbo Task Pipeline
- Turbo Package Generator
- Oxlint Configuration
- TypeScript Base Configuration
- Root Workspace Scripts
- Template Docs & Stack
- Oxfmt Configuration
- pnpm Workspace Settings

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 13 edges
2. `scripts` - 11 edges
3. `generator()` - 7 edges
4. `tasks` - 6 edges
5. `validatePackageName()` - 6 edges
6. `allowBuilds` - 4 edges
7. `build` - 4 edges
8. `TypeScript 7` - 4 edges
9. `categories` - 3 edges
10. `rules` - 3 edges

## Surprising Connections (you probably didn't know these)
- `Turborepo Monorepo Template` --references--> `oxfmt`  [EXTRACTED]
  README.md → README.md  _Bridges community 6 → community 7_
- `Turborepo Monorepo Template` --references--> `Turborepo`  [EXTRACTED]
  README.md → README.md  _Bridges community 6 → community 1_
- `TypeScript 7` --conceptually_related_to--> `@effect/tsgo`  [EXTRACTED]
  README.md → README.md  _Bridges community 6 → community 3_

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Root Monorepo Tooling Configuration** — tsconfig_base, oxlintrc, oxfmtrc, turbo [EXTRACTED 1.00]

## Communities (9 total, 0 thin omitted)

### Community 0 - "Package Manifest & Dependencies"
Cohesion: 0.10
Nodes (25): devDependencies, @effect/language-service@^0.87.5, @effect/tsgo@0.73.4, oxfmt@^0.79.0, oxlint@1.94.0, oxlint-tsgolint@7.0.2008, turbo@^2.11.13, @turbo/gen@^2.11.13 (+17 more)

### Community 1 - "Turbo Task Pipeline"
Cohesion: 0.11
Nodes (17): Turborepo, dependsOn, inputs, outputs, cache, cache, persistent, $schema (+9 more)

### Community 2 - "Turbo Package Generator"
Cohesion: 0.23
Nodes (11): assertValid(), findExistingTsPackageByName(), generator(), getRepoRoot(), getTsPackageShortName(), normalizeTsInput(), runWorkspaceSync(), SyncAttempt (+3 more)

### Community 3 - "Oxlint Configuration"
Cohesion: 0.15
Nodes (12): categories, correctness, suspicious, env, builtin, ignorePatterns, plugins, rules (+4 more)

### Community 4 - "TypeScript Base Configuration"
Cohesion: 0.15
Nodes (13): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, module, moduleResolution, noUncheckedIndexedAccess, plugins (+5 more)

### Community 5 - "Root Workspace Scripts"
Cohesion: 0.18
Nodes (11): scripts, build, clean, dev, format, format:check, gen, lint (+3 more)

### Community 6 - "Template Docs & Stack"
Cohesion: 0.31
Nodes (8): @effect/language-service, Node.js, oxlint, pnpm, Turborepo Package Generator, Turborepo Monorepo Template, TypeScript 7, $schema

### Community 7 - "Oxfmt Configuration"
Cohesion: 0.29
Nodes (6): ignorePatterns, $schema, sortImports, sortTailwindcss, functions, oxfmt

### Community 8 - "pnpm Workspace Settings"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, @parcel/watcher, @swc/core, packages

## Knowledge Gaps
- **1 isolated node(s):** `Node.js`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 60 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Turborepo Monorepo Template` connect `Template Docs & Stack` to `Turbo Task Pipeline`, `Oxfmt Configuration`?**
  _High betweenness centrality (0.156) - this node is a cross-community bridge._
- **What connects `Node.js` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Package Manifest & Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10461538461538461 - nodes in this community are weakly interconnected._
- **Why does `Turborepo` connect `Turbo Task Pipeline` to `Template Docs & Stack`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Should `Turbo Task Pipeline` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
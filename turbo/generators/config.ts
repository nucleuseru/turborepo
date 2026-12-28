import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

import type { PlopTypes } from "@turbo/gen";

const KEBAB_NAME_REGEX = /^[a-z](?:[a-z0-9]|-(?=[a-z0-9]))*$/;

interface TurboAnswers extends PlopTypes.Answers {
  name?: string;
  projectName?: string;
  slug?: string;
  backend?: "both" | "api" | "convex" | "none";
  turbo?: {
    paths?: {
      root?: string;
    };
  };
}

interface SyncAttempt {
  command: string;
  args: string[];
  env?: NodeJS.ProcessEnv;
}

function getRepoRoot(answers?: TurboAnswers): string {
  return answers?.turbo?.paths?.root ?? process.cwd();
}

function normalizeTsInput(raw: string): string {
  return raw.trim().replace(/^@repo\//, "");
}

function getTsPackageShortName(dirName: string): string {
  return dirName.endsWith("-ts") && dirName.length > 3 ? dirName.slice(0, -3) : dirName;
}

function findExistingTsPackageByName(rootDir: string, packageName: string): string | undefined {
  const packagesDir = path.join(rootDir, "packages");
  if (!fs.existsSync(packagesDir)) {
    return undefined;
  }

  for (const entry of fs.readdirSync(packagesDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) {
      continue;
    }
    const pkgJsonPath = path.join(packagesDir, entry.name, "package.json");
    if (!fs.existsSync(pkgJsonPath)) {
      continue;
    }
    try {
      const parsed = JSON.parse(fs.readFileSync(pkgJsonPath, "utf8")) as { name?: string };
      if (parsed.name === packageName) {
        return `packages/${entry.name}`;
      }
    } catch {
      // Ignore malformed package.json files
    }
  }
  return undefined;
}

function validateBaseName(
  normalized: string,
  example: string,
  rootDir: string,
  dirName: string,
): true | string {
  if (!normalized) {
    return "Package name is required.";
  }
  if (!KEBAB_NAME_REGEX.test(normalized)) {
    return `Use lowercase kebab-case starting with a letter (e.g. ${example}).`;
  }
  if (fs.existsSync(path.join(rootDir, "packages", dirName))) {
    return `Directory 'packages/${dirName}' already exists.`;
  }
  return true;
}

function validatePackageName(raw: string, rootDir: string): true | string {
  const dirName = normalizeTsInput(raw);
  const baseResult = validateBaseName(dirName, "'ui' or 'shared-utils'", rootDir, dirName);
  if (baseResult !== true) {
    return baseResult;
  }
  const fullPackageName = `@repo/${getTsPackageShortName(dirName)}`;
  const existing = findExistingTsPackageByName(rootDir, fullPackageName);
  if (existing) {
    return `Package '${fullPackageName}' already exists at '${existing}'.`;
  }
  return true;
}

function assertValid(result: true | string): void {
  if (result !== true) {
    throw new Error(result);
  }
}

function runWorkspaceSync(attempts: SyncAttempt[], rootDir: string, fallbackHint: string): string {
  for (const { command, args, env } of attempts) {
    try {
      execFileSync(command, args, {
        cwd: rootDir,
        stdio: "inherit",
        env: env ? { ...process.env, ...env } : process.env,
      });
      return `Ran '${command} ${args.join(" ")}'`;
    } catch {
      // Try next sync strategy
    }
  }
  return `Warning: automatic sync skipped (${fallbackHint}).`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function updateJsonFile(
  filePath: string,
  mutate: (obj: Record<string, unknown>) => boolean,
): boolean {
  if (!fs.existsSync(filePath)) {
    return false;
  }
  const parsed: unknown = JSON.parse(fs.readFileSync(filePath, "utf8"));
  if (!isRecord(parsed) || !mutate(parsed)) {
    return false;
  }
  fs.writeFileSync(filePath, `${JSON.stringify(parsed, null, 2)}\n`);
  return true;
}

function replaceInFile(filePath: string, pattern: RegExp, replacement: string): boolean {
  if (!fs.existsSync(filePath)) {
    return false;
  }
  const content = fs.readFileSync(filePath, "utf8");
  const updated = content.replace(pattern, replacement);
  if (updated === content) {
    return false;
  }
  fs.writeFileSync(filePath, updated);
  return true;
}

function updateProjectIdentifiers(rootDir: string, projectName: string, slug: string): string {
  const updates: string[] = [];

  if (
    updateJsonFile(path.join(rootDir, "package.json"), (pkg) => {
      pkg.name = slug;
      return true;
    })
  ) {
    updates.push("package.json");
  }

  if (
    updateJsonFile(path.join(rootDir, "apps/native/app.json"), (appJson) => {
      if (!isRecord(appJson.expo)) {
        return false;
      }
      appJson.expo.name = projectName;
      appJson.expo.slug = slug;
      appJson.expo.scheme = slug;
      return true;
    })
  ) {
    updates.push("apps/native/app.json");
  }

  if (
    replaceInFile(
      path.join(rootDir, "apps/web/src/app/layout.tsx"),
      /title:\s*"[^"]*"/,
      `title: "${projectName}"`,
    )
  ) {
    updates.push("apps/web/src/app/layout.tsx");
  }

  if (replaceInFile(path.join(rootDir, "README.md"), /^# .+$/m, `# ${projectName}`)) {
    updates.push("README.md");
  }

  return `Updated project identifiers in ${updates.join(", ")}`;
}

function removeDirIfPresent(rootDir: string, relPath: string, removed: string[]): void {
  const fullPath = path.join(rootDir, relPath);
  if (fs.existsSync(fullPath)) {
    fs.rmSync(fullPath, { recursive: true, force: true });
    removed.push(relPath);
  }
}

function removeConvexSkills(rootDir: string, removed: string[]): void {
  const skillsDir = path.join(rootDir, ".agents/skills");
  if (!fs.existsSync(skillsDir)) {
    return;
  }
  for (const entry of fs.readdirSync(skillsDir)) {
    if (entry.startsWith("convex")) {
      removeDirIfPresent(rootDir, `.agents/skills/${entry}`, removed);
    }
  }
}

function pruneUnusedBackends(rootDir: string, removeApi: boolean, removeConvex: boolean): string {
  const removed: string[] = [];
  if (removeApi) {
    removeDirIfPresent(rootDir, "apps/api", removed);
  }
  if (removeConvex) {
    removeDirIfPresent(rootDir, "packages/convex", removed);
    removeConvexSkills(rootDir, removed);
  }
  return removed.length > 0
    ? `Removed unused backend files: ${removed.join(", ")}`
    : "Kept both apps/api and packages/convex";
}

export default function generator(plop: PlopTypes.NodePlopAPI): void {
  plop.setGenerator("package", {
    description: "Add a new TypeScript package (@repo/*) under packages/",
    prompts: [
      {
        type: "input",
        name: "name",
        message: "Package name (e.g. ui or shared-utils):",
        validate: (input: string, answers?: TurboAnswers) =>
          validatePackageName(input, getRepoRoot(answers)),
      },
    ],
    actions: (answers?: TurboAnswers) => {
      const rootDir = getRepoRoot(answers);
      const rawName = answers?.name ?? "";
      assertValid(validatePackageName(rawName, rootDir));

      const dirName = normalizeTsInput(rawName);
      const packageShortName = getTsPackageShortName(dirName);
      const data = { dirName, packageShortName };

      return [
        {
          type: "add",
          path: "packages/{{dirName}}/package.json",
          templateFile: "templates/package/package.json.hbs",
          data,
        },
        {
          type: "add",
          path: "packages/{{dirName}}/tsconfig.json",
          templateFile: "templates/package/tsconfig.json.hbs",
          data,
        },
        {
          type: "add",
          path: "packages/{{dirName}}/src/index.ts",
          templateFile: "templates/package/src/index.ts.hbs",
          data,
        },
        {
          type: "add",
          path: "packages/{{dirName}}/vitest.config.ts",
          templateFile: "templates/package/vitest.config.ts.hbs",
          data,
        },
        {
          type: "add",
          path: "packages/{{dirName}}/test/index.test.ts",
          templateFile: "templates/package/test/index.test.ts.hbs",
          data,
        },
        () =>
          runWorkspaceSync(
            [{ command: "pnpm", args: ["install", "--offline"] }],
            rootDir,
            "run 'pnpm install' to link the workspace package",
          ),
      ];
    },
  });

  plop.setGenerator("init", {
    description: "Bootstrap a new project from this template (rename identifiers & prune backends)",
    prompts: [
      {
        type: "input",
        name: "projectName",
        message: "Project display name (e.g. Acme):",
        validate: (input: string) => (input.trim() ? true : "Project name is required."),
      },
      {
        type: "input",
        name: "slug",
        message: "Project slug in kebab-case (e.g. acme):",
        default: (answers: TurboAnswers) =>
          (answers.projectName ?? "")
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, ""),
        validate: (input: string) =>
          KEBAB_NAME_REGEX.test(input.trim())
            ? true
            : "Use lowercase kebab-case starting with a letter (e.g. acme-app).",
      },
      {
        type: "list",
        name: "backend",
        message: "Which backend workspace(s) do you want to keep?",
        choices: [
          { name: "Both Effect API (apps/api) and Convex (packages/convex)", value: "both" },
          { name: "Effect API only (remove packages/convex)", value: "api" },
          { name: "Convex only (remove apps/api)", value: "convex" },
          { name: "Neither (remove apps/api and packages/convex)", value: "none" },
        ],
        default: "both",
      },
    ],
    actions: (answers?: TurboAnswers) => {
      const rootDir = getRepoRoot(answers);
      const projectName = (answers?.projectName ?? "").trim();
      const slug = (answers?.slug ?? "").trim();
      const backend = answers?.backend ?? "both";

      assertValid(projectName ? true : "Project name is required.");
      assertValid(
        KEBAB_NAME_REGEX.test(slug)
          ? true
          : "Use lowercase kebab-case starting with a letter (e.g. acme-app).",
      );

      const removeApi = backend === "convex" || backend === "none";
      const removeConvex = backend === "api" || backend === "none";

      return [
        () => updateProjectIdentifiers(rootDir, projectName, slug),
        () => pruneUnusedBackends(rootDir, removeApi, removeConvex),
        () =>
          removeApi || removeConvex
            ? runWorkspaceSync(
                [{ command: "pnpm", args: ["install"] }],
                rootDir,
                "run 'pnpm install' to update the lockfile",
              )
            : "No workspace sync needed",
      ];
    },
  });
}

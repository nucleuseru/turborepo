import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

import type { PlopTypes } from "@turbo/gen";

export const KEBAB_NAME_REGEX = /^[a-z](?:[a-z0-9]|-(?=[a-z0-9]))*$/;

export interface TurboAnswers extends PlopTypes.Answers {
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

export function getRepoRoot(answers?: TurboAnswers): string {
  return answers?.turbo?.paths?.root ?? process.cwd();
}

export function normalizeTsInput(raw: string): string {
  return raw.trim().replace(/^@repo\//, "");
}

export function getTsPackageShortName(dirName: string): string {
  return dirName.endsWith("-ts") && dirName.length > 3 ? dirName.slice(0, -3) : dirName;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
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
      const parsed: unknown = JSON.parse(fs.readFileSync(pkgJsonPath, "utf8"));
      if (isRecord(parsed) && parsed.name === packageName) {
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

export function validatePackageName(raw: string, rootDir: string): true | string {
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

export function assertValid(result: true | string): void {
  if (result !== true) {
    throw new Error(result);
  }
}

export function runWorkspaceSync(
  attempts: SyncAttempt[],
  rootDir: string,
  fallbackHint: string,
): string {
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

export function updateProjectIdentifiers(
  rootDir: string,
  projectName: string,
  slug: string,
): string {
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

export function pruneUnusedBackends(
  rootDir: string,
  removeApi: boolean,
  removeConvex: boolean,
): string {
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

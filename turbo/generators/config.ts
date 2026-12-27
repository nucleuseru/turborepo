import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

import type { PlopTypes } from "@turbo/gen";

const KEBAB_NAME_REGEX = /^[a-z](?:[a-z0-9]|-(?=[a-z0-9]))*$/;

interface TurboAnswers extends PlopTypes.Answers {
  name?: string;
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
}

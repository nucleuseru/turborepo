import type { PlopTypes } from "@turbo/gen";

import {
  KEBAB_NAME_REGEX,
  type TurboAnswers,
  assertValid,
  getRepoRoot,
  getTsPackageShortName,
  normalizeTsInput,
  pruneUnusedBackends,
  runWorkspaceSync,
  updateProjectIdentifiers,
  validatePackageName,
} from "./helpers";

function buildPackageActions(answers?: TurboAnswers): PlopTypes.ActionType[] {
  const rootDir = getRepoRoot(answers);
  const rawName = answers?.name ?? "";
  assertValid(validatePackageName(rawName, rootDir));

  const dirName = normalizeTsInput(rawName);
  const data = { dirName, packageShortName: getTsPackageShortName(dirName) };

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
}

const REMOVE_API_BACKENDS = new Set(["convex", "none"]);
const REMOVE_CONVEX_BACKENDS = new Set(["api", "none"]);

function validateSlug(input: string): true | string {
  return KEBAB_NAME_REGEX.test(input.trim())
    ? true
    : "Use lowercase kebab-case starting with a letter (e.g. acme-app).";
}

function resolveInitOptions(answers?: TurboAnswers) {
  const rootDir = getRepoRoot(answers);
  const projectName = (answers?.projectName ?? "").trim();
  const slug = (answers?.slug ?? "").trim();
  const backend = answers?.backend ?? "both";

  assertValid(projectName ? true : "Project name is required.");
  assertValid(validateSlug(slug));

  return {
    rootDir,
    projectName,
    slug,
    removeApi: REMOVE_API_BACKENDS.has(backend),
    removeConvex: REMOVE_CONVEX_BACKENDS.has(backend),
  };
}

function buildInitActions(answers?: TurboAnswers): PlopTypes.ActionType[] {
  const { rootDir, projectName, slug, removeApi, removeConvex } = resolveInitOptions(answers);
  const needsSync = removeApi || removeConvex;

  return [
    () => updateProjectIdentifiers(rootDir, projectName, slug),
    () => pruneUnusedBackends(rootDir, removeApi, removeConvex),
    () =>
      needsSync
        ? runWorkspaceSync(
            [{ command: "pnpm", args: ["install"] }],
            rootDir,
            "run 'pnpm install' to update the lockfile",
          )
        : "No workspace sync needed",
  ];
}

function registerPackageGenerator(plop: PlopTypes.NodePlopAPI): void {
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
    actions: buildPackageActions,
  });
}

function registerInitGenerator(plop: PlopTypes.NodePlopAPI): void {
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
        validate: validateSlug,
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
    actions: buildInitActions,
  });
}

export default function generator(plop: PlopTypes.NodePlopAPI): void {
  registerPackageGenerator(plop);
  registerInitGenerator(plop);
}

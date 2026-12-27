import { assert, describe, it } from "@effect/vitest";
import { Effect, Schema } from "effect";

import { CreateTaskInput, summarizeTasks, Task, TaskId, TaskStatus } from "../src/index.ts";

describe("shared task schemas", () => {
  it.effect("decodes a valid task payload", () =>
    Effect.gen(function* () {
      const task = yield* Schema.decodeEffect(Task)({
        id: "task-1",
        title: "Ship monorepo",
        status: "in_progress",
        createdAt: 1_700_000_000_000,
      });

      assert.strictEqual(task.id, TaskId.make("task-1"));
      assert.strictEqual(task.status, "in_progress");
    }),
  );

  it.effect("rejects empty task titles", () =>
    Effect.gen(function* () {
      const error = yield* Schema.decodeEffect(CreateTaskInput)({ title: "" }).pipe(Effect.flip);
      assert.strictEqual(error._tag, "SchemaError");
    }),
  );

  it("summarizes task counts by status", () => {
    const summary = summarizeTasks([
      { status: "todo" },
      { status: "in_progress" },
      { status: "done" },
      { status: "done" },
    ]);
    assert.deepStrictEqual(summary, {
      total: 4,
      todo: 1,
      inProgress: 1,
      done: 2,
    });
  });

  it.effect.prop("preserves valid task status literals", [TaskStatus], ([status]) =>
    Effect.gen(function* () {
      const decoded = yield* Schema.decodeEffect(TaskStatus)(status);
      assert.strictEqual(decoded, status);
    }),
  );
});

import { assert, layer } from "@effect/vitest";
import { Api, TaskId } from "@repo/shared";
import { Effect, Layer } from "effect";
import { HttpServer } from "effect/http";
import { HttpApiTest } from "effect/http-api";

import { ApiHandlersLayer } from "../src/app.ts";

const makeClient = HttpApiTest.groups(Api, ["system", "tasks"]);

layer(Layer.provideMerge(ApiHandlersLayer, HttpServer.layerServices))("Api", (it) => {
  it.effect("responds to health checks", () =>
    Effect.gen(function* () {
      const client = yield* makeClient;
      yield* client.health();
    }),
  );

  it.effect("creates, fetches, updates, lists, and deletes tasks", () =>
    Effect.gen(function* () {
      const client = yield* makeClient;

      const created = yield* client.tasks.create({
        payload: { title: "Wire Effect HttpApi" },
      });
      assert.strictEqual(created.title, "Wire Effect HttpApi");
      assert.strictEqual(created.status, "todo");

      const fetched = yield* client.tasks.getById({
        params: { id: created.id },
      });
      assert.deepStrictEqual(fetched, created);

      const updated = yield* client.tasks.update({
        params: { id: created.id },
        payload: { status: "done" },
      });
      assert.strictEqual(updated.status, "done");

      const all = yield* client.tasks.list();
      assert.isTrue(all.some((task) => task.id === created.id));

      yield* client.tasks.remove({
        params: { id: created.id },
      });

      const error = yield* client.tasks
        .getById({
          params: { id: created.id },
        })
        .pipe(Effect.flip);
      assert.strictEqual(error._tag, "TaskNotFound");
    }),
  );

  it.effect("returns TaskNotFound for unknown task ids", () =>
    Effect.gen(function* () {
      const client = yield* makeClient;

      const error = yield* client.tasks
        .getById({
          params: { id: TaskId.make("missing-task") },
        })
        .pipe(Effect.flip);
      assert.strictEqual(error._tag, "TaskNotFound");
    }),
  );
});

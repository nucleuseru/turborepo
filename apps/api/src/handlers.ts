import { Api } from "@repo/shared";
import { Effect } from "effect";
import { HttpApiBuilder } from "effect/http-api";

import { TasksStore } from "./services/tasks-store.ts";

export const SystemApiHandlers = HttpApiBuilder.group(Api, "system", (handlers) =>
  Effect.succeed(
    handlers.handleAll({
      health: () => Effect.void,
    }),
  ),
);

export const TasksApiHandlers = HttpApiBuilder.group(Api, "tasks", (handlers) =>
  Effect.gen(function* () {
    const store = yield* TasksStore;
    return handlers.handleAll({
      list: () => store.list,
      getById: ({ params }) => store.getById(params.id),
      create: ({ payload }) => store.create(payload),
      update: ({ params, payload }) => store.update(params.id, payload),
      remove: ({ params }) => store.remove(params.id),
    });
  }),
);

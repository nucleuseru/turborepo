import { Api } from "@repo/shared";
import { Layer } from "effect";
import { HttpApiBuilder, HttpApiScalar } from "effect/http-api";

import { SystemApiHandlers, TasksApiHandlers } from "./handlers.ts";
import { TasksStore } from "./services/tasks-store.ts";

export const ApiHandlersLayer = Layer.mergeAll(SystemApiHandlers, TasksApiHandlers).pipe(
  Layer.provide(TasksStore.layerMemory),
);

const ApiRoutes = HttpApiBuilder.layer(Api, {
  openapiPath: "/openapi.json",
}).pipe(Layer.provide(ApiHandlersLayer));

const DocsRoute = HttpApiScalar.layer(Api, {
  path: "/docs",
});

export const AllRoutes = Layer.mergeAll(ApiRoutes, DocsRoute);

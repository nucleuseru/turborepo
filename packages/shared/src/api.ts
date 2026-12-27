import { Schema } from "effect";
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSchema, OpenApi } from "effect/http-api";

import { CreateTaskInput, Task, TaskId, TaskNotFound, UpdateTaskInput } from "./task.ts";

export class SystemApi extends HttpApiGroup.make("system", { topLevel: true }).add(
  HttpApiEndpoint.get("health", "/health", {
    success: HttpApiSchema.NoContent,
  }),
) {}

export class TasksApiGroup extends HttpApiGroup.make("tasks")
  .add(
    HttpApiEndpoint.get("list", "/", {
      success: Schema.Array(Task),
    }),
    HttpApiEndpoint.get("getById", "/:id", {
      params: {
        id: TaskId,
      },
      success: Task,
      error: TaskNotFound,
    }),
    HttpApiEndpoint.post("create", "/", {
      payload: CreateTaskInput,
      success: Task,
    }),
    HttpApiEndpoint.patch("update", "/:id", {
      params: {
        id: TaskId,
      },
      payload: UpdateTaskInput,
      success: Task,
      error: TaskNotFound,
    }),
    HttpApiEndpoint.delete("remove", "/:id", {
      params: {
        id: TaskId,
      },
      success: HttpApiSchema.NoContent,
      error: TaskNotFound,
    }),
  )
  .prefix("/tasks")
  .annotateMerge(
    OpenApi.annotations({
      title: "Tasks",
      description: "Task management endpoints",
    }),
  ) {}

export class Api extends HttpApi.make("repo-api")
  .add(SystemApi)
  .add(TasksApiGroup)
  .annotateMerge(
    OpenApi.annotations({
      title: "Monorepo API",
    }),
  ) {}

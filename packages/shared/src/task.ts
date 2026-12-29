import { Schema } from "effect";

export const TaskId = Schema.NonEmptyString.pipe(Schema.brand("TaskId"));
export type TaskId = typeof TaskId.Type;

export const TaskStatus = Schema.Literals(["todo", "in_progress", "done"]);
export type TaskStatus = typeof TaskStatus.Type;

export class Task extends Schema.Class<Task, { readonly brand: unique symbol }>("shared/Task")({
  id: TaskId,
  title: Schema.NonEmptyString,
  status: TaskStatus,
  createdAt: Schema.Finite,
}) {}

export const CreateTaskInput = Schema.Struct({
  title: Schema.NonEmptyString,
});
export type CreateTaskInput = typeof CreateTaskInput.Type;

export const UpdateTaskInput = Schema.Struct({
  title: Schema.optional(Schema.NonEmptyString),
  status: Schema.optional(TaskStatus),
});
export type UpdateTaskInput = typeof UpdateTaskInput.Type;

export class TaskNotFound extends Schema.TaggedError<
  TaskNotFound,
  { readonly brand: unique symbol }
>()("TaskNotFound", { id: TaskId }, { httpApiStatus: 404 }) {}

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  todo: "To do",
  in_progress: "In progress",
  done: "Done",
};

export function summarizeTasks(tasks: ReadonlyArray<{ status: TaskStatus }>) {
  let todo = 0;
  let inProgress = 0;
  let done = 0;

  for (const task of tasks) {
    if (task.status === "todo") {
      todo += 1;
    } else if (task.status === "in_progress") {
      inProgress += 1;
    } else {
      done += 1;
    }
  }

  return { total: tasks.length, todo, inProgress, done };
}

import {
  type CreateTaskInput,
  Task,
  TaskId,
  TaskNotFound,
  type UpdateTaskInput,
} from "@repo/shared";
import { Context, DateTime, Effect, Layer, Ref } from "effect";

export class TasksStore extends Context.Service<
  TasksStore,
  {
    readonly list: Effect.Effect<ReadonlyArray<Task>>;
    readonly getById: (id: TaskId) => Effect.Effect<Task, TaskNotFound>;
    readonly create: (input: CreateTaskInput) => Effect.Effect<Task>;
    readonly update: (id: TaskId, input: UpdateTaskInput) => Effect.Effect<Task, TaskNotFound>;
    readonly remove: (id: TaskId) => Effect.Effect<void, TaskNotFound>;
  }
>()("@repo/api/services/TasksStore") {
  static readonly layerMemory = Layer.effect(
    TasksStore,
    Effect.gen(function* () {
      const stateRef = yield* Ref.make<{
        nextId: number;
        items: ReadonlyArray<Task>;
      }>({
        nextId: 1,
        items: [],
      });

      const list = Ref.get(stateRef).pipe(Effect.map((state) => state.items));

      const getById = Effect.fn("TasksStore.getById")(function* (id: TaskId) {
        const state = yield* Ref.get(stateRef);
        const found = state.items.find((task) => task.id === id);
        if (!found) {
          return yield* new TaskNotFound({ id });
        }
        return found;
      });

      const create = Effect.fn("TasksStore.create")(function* (input: CreateTaskInput) {
        const now = yield* DateTime.now;
        return yield* Ref.modify(stateRef, (state) => {
          const task = new Task({
            id: TaskId.make(`task-${state.nextId}`),
            title: input.title,
            status: "todo",
            createdAt: DateTime.toEpochMillis(now),
          });
          return [
            task,
            {
              nextId: state.nextId + 1,
              items: [...state.items, task],
            },
          ];
        });
      });

      const update = Effect.fn("TasksStore.update")(function* (id: TaskId, input: UpdateTaskInput) {
        const updated = yield* Ref.modify(stateRef, (state) => {
          const existing = state.items.find((task) => task.id === id);
          if (!existing) {
            return [undefined, state];
          }
          const nextTask = new Task({
            id: existing.id,
            title: input.title ?? existing.title,
            status: input.status ?? existing.status,
            createdAt: existing.createdAt,
          });
          return [
            nextTask,
            {
              ...state,
              items: state.items.map((task) => (task.id === id ? nextTask : task)),
            },
          ];
        });
        if (!updated) {
          return yield* new TaskNotFound({ id });
        }
        return updated;
      });

      const remove = Effect.fn("TasksStore.remove")(function* (id: TaskId) {
        const deleted = yield* Ref.modify(stateRef, (state) => {
          const exists = state.items.some((task) => task.id === id);
          if (!exists) {
            return [false, state];
          }
          return [
            true,
            {
              ...state,
              items: state.items.filter((task) => task.id !== id),
            },
          ];
        });
        if (!deleted) {
          return yield* new TaskNotFound({ id });
        }
        return undefined;
      });

      return TasksStore.of({ list, getById, create, update, remove });
    }),
  );
}

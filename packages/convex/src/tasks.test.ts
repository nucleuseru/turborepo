import { convexTest } from "convex-test";
import { describe, expect, it } from "vitest";

import { api } from "./_generated/api";
import schema from "./schema";
import { modules } from "./test.setup";

describe("convex tasks", () => {
  it("creates, lists, and filters tasks by status", async () => {
    const t = convexTest(schema, modules);

    const firstId = await t.mutation(api.tasks.create, { title: "Write tests" });
    await t.mutation(api.tasks.create, { title: "Ship app" });

    await t.mutation(api.tasks.updateStatus, { id: firstId, status: "done" });

    const allTasks = await t.query(api.tasks.list, {});
    expect(allTasks).toHaveLength(2);

    const doneTasks = await t.query(api.tasks.list, { status: "done" });
    expect(doneTasks).toHaveLength(1);
    expect(doneTasks[0]?.title).toBe("Write tests");
  });

  it("rejects empty task titles", async () => {
    const t = convexTest(schema, modules);
    await expect(t.mutation(api.tasks.create, { title: "   " })).rejects.toThrow(
      "Task title cannot be empty.",
    );
  });

  it("prevents another user from updating an owned task", async () => {
    const t = convexTest(schema, modules);
    const asAlice = t.withIdentity({ subject: "alice" });
    const asBob = t.withIdentity({ subject: "bob" });

    const taskId = await asAlice.mutation(api.tasks.create, { title: "Alice private task" });
    await expect(
      asBob.mutation(api.tasks.updateStatus, { id: taskId, status: "done" }),
    ).rejects.toThrow("Not authorized to update this task.");
  });
});

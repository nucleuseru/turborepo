import { v } from "convex/values";

import { mutation, query } from "./_generated/server";
import { taskStatusValidator } from "./schema";

const taskDocValidator = v.object({
  _id: v.id("tasks"),
  _creationTime: v.number(),
  title: v.string(),
  status: taskStatusValidator,
  ownerId: v.optional(v.string()),
  createdAt: v.number(),
});

export const list = query({
  args: {
    status: v.optional(taskStatusValidator),
  },
  returns: v.array(taskDocValidator),
  handler: async (ctx, args) => {
    if (args.status !== undefined) {
      const status = args.status;
      return await ctx.db
        .query("tasks")
        .withIndex("by_status", (q) => q.eq("status", status))
        .order("desc")
        .collect();
    }
    return await ctx.db.query("tasks").order("desc").collect();
  },
});

export const create = mutation({
  args: {
    title: v.string(),
  },
  returns: v.id("tasks"),
  handler: async (ctx, args) => {
    const title = args.title.trim();
    if (!title) {
      throw new Error("Task title cannot be empty.");
    }
    const identity = await ctx.auth.getUserIdentity();
    return await ctx.db.insert("tasks", {
      title,
      status: "todo",
      ...(identity?.subject !== undefined ? { ownerId: identity.subject } : {}),
      createdAt: Date.now(),
    });
  },
});

export const updateStatus = mutation({
  args: {
    id: v.id("tasks"),
    status: taskStatusValidator,
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const task = await ctx.db.get(args.id);
    if (!task) {
      throw new Error("Task not found.");
    }
    const identity = await ctx.auth.getUserIdentity();
    if (task.ownerId !== undefined && task.ownerId !== identity?.subject) {
      throw new Error("Not authorized to update this task.");
    }
    await ctx.db.patch(args.id, { status: args.status });
    return null;
  },
});

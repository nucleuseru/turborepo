import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export const taskStatusValidator = v.union(
  v.literal("todo"),
  v.literal("in_progress"),
  v.literal("done"),
);

export default defineSchema({
  tasks: defineTable({
    title: v.string(),
    status: taskStatusValidator,
    ownerId: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_status", ["status"]),
});

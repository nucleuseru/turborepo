import { describe, expect, it } from "vitest";

import { callWebApi } from "@/lib/api-client";
import { createWebConvexClient } from "@/lib/convex";
import { getWebEnv } from "@/lib/env";

describe("web client helpers", () => {
  it("resolves default web env", () => {
    const env = getWebEnv();
    expect(env.apiUrl).toBe("http://localhost:3001");
  });

  it("returns undefined Convex client when NEXT_PUBLIC_CONVEX_URL is unset", () => {
    expect(createWebConvexClient()).toBeUndefined();
  });

  it("exposes typed Effect API runner", () => {
    expect(typeof callWebApi).toBe("function");
  });
});

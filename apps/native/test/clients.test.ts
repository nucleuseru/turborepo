import { callNativeApi } from "@/lib/api-client";
import { createNativeConvexClient } from "@/lib/convex";
import { getNativeEnv } from "@/lib/env";

describe("native client helpers", () => {
  it("resolves default native env", () => {
    const env = getNativeEnv();
    expect(env.apiUrl).toBe("http://localhost:3001");
  });

  it("returns undefined Convex client when EXPO_PUBLIC_CONVEX_URL is unset", () => {
    expect(createNativeConvexClient()).toBeUndefined();
  });

  it("exposes typed Effect API runner", () => {
    expect(typeof callNativeApi).toBe("function");
  });
});

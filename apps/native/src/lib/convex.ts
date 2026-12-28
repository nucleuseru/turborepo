import { ConvexReactClient } from "convex/react";

import { getNativeEnv } from "./env";

export function createNativeConvexClient(): ConvexReactClient | undefined {
  const { convexUrl } = getNativeEnv();
  if (!convexUrl) {
    return undefined;
  }
  return new ConvexReactClient(convexUrl);
}

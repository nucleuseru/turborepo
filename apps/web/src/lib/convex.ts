import { ConvexReactClient } from "convex/react";

import { getWebEnv } from "./env";

export function createWebConvexClient(): ConvexReactClient | undefined {
  const { convexUrl } = getWebEnv();
  if (!convexUrl) {
    return undefined;
  }
  return new ConvexReactClient(convexUrl);
}

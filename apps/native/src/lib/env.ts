import { parseClientEnv, type ClientEnv } from "@repo/shared";

export function getNativeEnv(): ClientEnv {
  return parseClientEnv({
    apiUrl: process.env.EXPO_PUBLIC_API_URL,
    convexUrl: process.env.EXPO_PUBLIC_CONVEX_URL,
  });
}

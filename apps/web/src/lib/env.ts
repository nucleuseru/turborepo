import { parseClientEnv, type ClientEnv } from "@repo/shared";

export function getWebEnv(): ClientEnv {
  return parseClientEnv({
    apiUrl: process.env.NEXT_PUBLIC_API_URL,
    convexUrl: process.env.NEXT_PUBLIC_CONVEX_URL,
  });
}

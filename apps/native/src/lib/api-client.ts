import { createApiRunner } from "@repo/shared";

import { getNativeEnv } from "./env";

export const callNativeApi = createApiRunner(getNativeEnv().apiUrl);

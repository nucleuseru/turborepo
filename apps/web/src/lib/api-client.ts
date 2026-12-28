import { createApiRunner } from "@repo/shared";

import { getWebEnv } from "./env";

export const callWebApi = createApiRunner(getWebEnv().apiUrl);

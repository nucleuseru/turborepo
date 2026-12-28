import { createServer } from "node:http";

import { NodeHttpServer, NodeRuntime } from "@effect/platform-node";
import { Effect, Layer } from "effect";
import { HttpRouter } from "effect/http";

import { AllRoutes } from "./app.ts";
import { ServerConfig } from "./env.ts";

const ServerLive = Layer.unwrap(
  Effect.gen(function* () {
    const { port, host } = yield* ServerConfig;
    return HttpRouter.serve(AllRoutes).pipe(
      Layer.provide(NodeHttpServer.layer(createServer, { port, host })),
    );
  }),
);

Layer.launch(ServerLive).pipe(NodeRuntime.runMain);

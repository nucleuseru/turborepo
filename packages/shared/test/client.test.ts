import { describe, expect, layer } from "@effect/vitest";
import { Effect } from "effect";
import { FetchHttpClient } from "effect/http";

import { makeApiClient, parseClientEnv } from "../src/index.ts";

describe("client helpers", () => {
  layer(FetchHttpClient.layer)("HttpApiClient", (it) => {
    it("parses client env with defaults", () => {
      expect(parseClientEnv({})).toEqual({
        apiUrl: "http://localhost:3001",
      });

      expect(
        parseClientEnv({
          apiUrl: " https://api.example.com ",
          convexUrl: " https://demo.convex.cloud ",
        }),
      ).toEqual({
        apiUrl: "https://api.example.com",
        convexUrl: "https://demo.convex.cloud",
      });
    });

    it.effect("constructs a typed HttpApiClient", () =>
      Effect.gen(function* () {
        const client = yield* makeApiClient("http://localhost:3001");
        expect(typeof client.health).toBe("function");
        expect(typeof client.tasks.list).toBe("function");
      }),
    );
  });
});

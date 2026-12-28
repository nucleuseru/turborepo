import { Effect, Schedule } from "effect";
import { FetchHttpClient, HttpClient, HttpClientRequest } from "effect/http";
import { HttpApiClient } from "effect/http-api";

import { Api } from "./api.ts";

export type RepoApiClient = HttpApiClient.ForApi<typeof Api>;

export const makeApiClient = (baseUrl: string) =>
  HttpApiClient.make(Api, {
    transformClient: (client) =>
      client.pipe(
        HttpClient.mapRequest(HttpClientRequest.prependUrl(baseUrl)),
        HttpClient.retryTransient({
          schedule: Schedule.exponential(100),
          times: 3,
        }),
      ),
  });

export const runApiCall = <A, E>(
  baseUrl: string,
  fn: (client: RepoApiClient) => Effect.Effect<A, E>,
): Promise<A> =>
  Effect.gen(function* () {
    const client = yield* makeApiClient(baseUrl);
    return yield* fn(client);
  }).pipe(Effect.provide(FetchHttpClient.layer), Effect.runPromise);

export const createApiRunner =
  (baseUrl: string) =>
  <A, E>(fn: (client: RepoApiClient) => Effect.Effect<A, E>): Promise<A> =>
    runApiCall(baseUrl, fn);

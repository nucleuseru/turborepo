import { Schema } from "effect";

const DEFAULT_API_URL = "http://localhost:3001";

const NonEmptyUrl = Schema.String.check(Schema.isMinLength(1));

export const ClientEnv = Schema.Struct({
  apiUrl: NonEmptyUrl,
  convexUrl: Schema.optional(NonEmptyUrl),
});

export type ClientEnv = typeof ClientEnv.Type;

export interface RawClientEnv {
  readonly apiUrl?: string | undefined;
  readonly convexUrl?: string | undefined;
}

export const parseClientEnv = (raw: RawClientEnv): ClientEnv => {
  const apiUrl = raw.apiUrl?.trim() || DEFAULT_API_URL;
  const convexUrl = raw.convexUrl?.trim() || undefined;
  return Schema.decodeSync(ClientEnv)({
    apiUrl,
    ...(convexUrl !== undefined ? { convexUrl } : {}),
  });
};

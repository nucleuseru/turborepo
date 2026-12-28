import { Config } from "effect";

export const ServerConfig = Config.all({
  port: Config.Number("PORT").pipe(Config.withDefault(3001)),
  host: Config.String("HOST").pipe(Config.withDefault("0.0.0.0")),
});

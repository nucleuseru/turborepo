import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import { defineConfig } from "eslint/config";
import baseConfigs from "./base.js";

export default defineConfig(baseConfigs, ...nextVitals, ...nextTs, {
  rules: {
    "@typescript-eslint/require-await": "off",
  },
});

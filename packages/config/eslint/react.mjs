import { defineConfig } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";
import base from "./base.mjs";

export default defineConfig([
  ...base,
  reactHooks.configs.flat.recommended,
  {
    languageOptions: {
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
  },
]);

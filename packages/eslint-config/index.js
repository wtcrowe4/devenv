// @ts-check
import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

/** Build output and generated dirs nobody should lint. */
export const DEFAULT_IGNORES = [
  "**/node_modules/",
  "**/dist/",
  "**/build/",
  "**/out/",
  "**/coverage/",
  "**/.next/",
  "**/.netlify/",
  "**/next-env.d.ts",
];

/**
 * @typedef {object} Options
 * @property {string} tsconfigRootDir
 *   Absolute path to the project root (pass `import.meta.dirname`). The type-aware
 *   rules use it to find the right tsconfig.json for each file.
 * @property {string[]} [ignores]
 *   Extra glob patterns to ignore, on top of DEFAULT_IGNORES.
 */

/**
 * Shared flat config: ESLint recommended + typescript-eslint strictTypeChecked.
 * Type-aware rules run on TS files; plain JS files get the non-type-aware subset.
 *
 * @param {Options} options
 */
export function createConfig({ tsconfigRootDir, ignores = [] }) {
  return defineConfig(
    globalIgnores([...DEFAULT_IGNORES, ...ignores]),
    js.configs.recommended,
    tseslint.configs.strictTypeChecked,
    {
      name: "@wtcrowe4/eslint-config/type-info",
      languageOptions: {
        parserOptions: {
          projectService: true,
          tsconfigRootDir,
        },
      },
    },
    {
      name: "@wtcrowe4/eslint-config/javascript",
      files: ["**/*.{js,mjs,cjs,jsx}"],
      extends: [tseslint.configs.disableTypeChecked],
      languageOptions: {
        globals: globals.node,
      },
    },
  );
}

export default createConfig;

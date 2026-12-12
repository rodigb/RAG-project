/// <reference types="node" />
import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import jsxA11y from "eslint-plugin-jsx-a11y";
import checkFile from "eslint-plugin-check-file";
import prettierConfig from "eslint-config-prettier";
import tseslint from "typescript-eslint";
import { defineConfig, globalIgnores } from "eslint/config";

// Source of truth for the rules listed under "Enforced by tooling" in
// .github/instructions/*.instructions.md — update both together.
//
// Version limits: typescript-eslint supports TypeScript < 6.1 and
// eslint-plugin-jsx-a11y supports ESLint <= 9, so keep `typescript` on ~6.0
// and `eslint` on ^9 until they catch up.
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommendedTypeChecked,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
      jsxA11y.flatConfigs.recommended,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        // Type-aware linting; finds tsconfig.app.json / tsconfig.node.json automatically.
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      "check-file": checkFile,
    },
    rules: {
      // typescript.instructions.md: "Never use any" / "Never use !"
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-non-null-assertion": "error",

      // typescript.instructions.md: "Use import type"
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "separate-type-imports" },
      ],

      // react-components.instructions.md: "Always use braces for if statements"
      curly: ["error", "all"],

      // project-structure.instructions.md: "No barrel files" (flags index.ts/index.tsx)
      "check-file/filename-blocklist": [
        "error",
        { "**/index.{ts,tsx}": "*.{ts,tsx}" },
      ],
    },
  },
  // Must be last: turns off style rules that would fight Prettier.
  prettierConfig,
]);

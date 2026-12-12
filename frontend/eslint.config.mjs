// ESLint flat config (ESLint 9+).
//
// Requires, once the frontend is scaffolded:
//   yarn add -D eslint @eslint/js typescript-eslint eslint-plugin-react-hooks \
//     eslint-plugin-jsx-a11y eslint-plugin-filenames eslint-config-prettier
//
// This file is the single source of truth for the rules listed under
// "Enforced by tooling" in .github/instructions/*.instructions.md — update
// both together if a rule changes.
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";
import filenames from "eslint-plugin-filenames";
import prettierConfig from "eslint-config-prettier";

export default tseslint.config(
  { ignores: ["dist", "node_modules"] },
  js.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  jsxA11y.flatConfigs.recommended,
  prettierConfig,
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parserOptions: {
        project: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      "react-hooks": reactHooks,
      filenames,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,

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

      // project-structure.instructions.md: "No barrel files"
      "filenames/no-index": "error",
    },
  },
);

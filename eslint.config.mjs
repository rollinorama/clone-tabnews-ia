import js from "@eslint/js";
import vitest from "@vitest/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  prettier,
  {
    files: ["tests/**/*.{js,jsx,mjs,cjs}"],
    extends: [vitest.configs.recommended],
    rules: {
      // os testes usam o servidor e o banco de verdade (AGENTS.md)
      "vitest/no-restricted-vi-methods": [
        "error",
        Object.fromEntries(
          [
            "mock",
            "doMock",
            "mockObject",
            "importMock",
            "fn",
            "spyOn",
            "stubGlobal",
            "stubEnv",
            "useFakeTimers",
            "setSystemTime",
          ].map((metodo) => [
            metodo,
            `vi.${metodo} é mock, e os testes não usam mocks (AGENTS.md)`,
          ]),
        ),
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;

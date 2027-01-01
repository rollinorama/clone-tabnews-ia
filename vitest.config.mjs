import { defineConfig } from "vitest/config";

// o Next só lê o .env.development no `next dev`, e os testes usam o build
process.loadEnvFile(".env.development");

export default defineConfig({
  test: {
    globalSetup: "./tests/servidor.mjs",
  },
});

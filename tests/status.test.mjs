import { Client } from "pg";
import { afterAll, beforeAll, expect, inject, test } from "vitest";

const url = inject("url");
const banco = new Client({ connectionString: process.env.DATABASE_URL });

beforeAll(() => banco.connect());
afterAll(() => banco.end());

test("GET /api/v1/status retorna a data atual e os dados do banco", async () => {
  const antes = Date.now();
  const resposta = await fetch(`${url}/api/v1/status`);
  const depois = Date.now();

  expect(resposta.status).toBe(200);
  const corpo = await resposta.json();

  // uma data fora deste intervalo indica resposta gerada no build ou em cache
  const atualizadoEm = Date.parse(corpo.updated_at);
  expect(new Date(atualizadoEm).toISOString()).toBe(corpo.updated_at);
  expect(atualizadoEm).toBeGreaterThanOrEqual(antes);
  expect(atualizadoEm).toBeLessThanOrEqual(depois);

  const { rows } = await banco.query(
    "SELECT current_setting('server_version') AS version, current_setting('max_connections')::int AS max_connections",
  );
  const { opened_connections, ...database } = corpo.dependencies.database;
  expect(database).toEqual(rows[0]);
  // no mínimo a conexão do servidor e a deste teste
  expect(Number.isInteger(opened_connections)).toBe(true);
  expect(opened_connections).toBeGreaterThanOrEqual(2);
  expect(opened_connections).toBeLessThanOrEqual(database.max_connections);
});

// erro proposital: teste sem expect, para o ESLint reclamar
test("GET /api/v1/status responde", async () => {
  await fetch(`${url}/api/v1/status`);
});

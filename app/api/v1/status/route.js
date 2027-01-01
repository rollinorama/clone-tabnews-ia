import { Pool } from "pg";

const {
  DATABASE_URL,
  POSTGRES_HOST,
  POSTGRES_PORT,
  POSTGRES_USER,
  POSTGRES_PASSWORD,
  POSTGRES_DB,
} = process.env;

const host = DATABASE_URL ? new URL(DATABASE_URL).hostname : POSTGRES_HOST;

const pool = new Pool({
  ...(DATABASE_URL
    ? { connectionString: DATABASE_URL }
    : {
        host: POSTGRES_HOST,
        port: POSTGRES_PORT,
        user: POSTGRES_USER,
        password: POSTGRES_PASSWORD,
        database: POSTGRES_DB,
      }),
  // o banco local não tem SSL; fora dele, a conexão é sempre criptografada
  ssl: !["localhost", "127.0.0.1"].includes(host),
  connectionTimeoutMillis: 5000,
});

// sem este listener, uma conexão ociosa que cai derruba o processo
pool.on("error", console.error);

export async function GET() {
  const { rows } = await pool.query(`
    SELECT
      current_setting('server_version') AS version,
      current_setting('max_connections')::int AS max_connections,
      (
        SELECT count(*)::int FROM pg_stat_activity
        WHERE datname = current_database()
      ) AS opened_connections
  `);

  return Response.json({
    updated_at: new Date().toISOString(),
    dependencies: { database: rows[0] },
  });
}

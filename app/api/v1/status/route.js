import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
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

  // erro proposital: versão fixa e errada, para o teste falhar
  rows[0].version = "18.0";

  return Response.json({
    updated_at: new Date().toISOString(),
    dependencies: { database: rows[0] },
  });
}

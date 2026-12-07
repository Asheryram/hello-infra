// A tiny app for testing the platform: a page, a health check, and (when DATABASE_URL is set) a users table whose
// row count shows where this environment's data came from (empty, a copy of staging, a dump file…).
const http = require("http");
const { Pool } = require("pg");

const port = process.env.PORT || 3000;
const env = process.env.INFRA_ENV || "local";
const greeting = process.env.GREETING || "(GREETING is not set)";
// Never print a secret: only whether it arrived.
const secret = process.env.SECRET_TOKEN ? `set (${process.env.SECRET_TOKEN.length} characters)` : "not set";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const pool = process.env.DATABASE_URL ? new Pool({ connectionString: process.env.DATABASE_URL, max: 2 }) : null;

async function migrate() {
  if (!pool) return;
  await pool.query("CREATE TABLE IF NOT EXISTS users (id serial PRIMARY KEY, email text NOT NULL, created_at timestamptz DEFAULT now())");
}

async function dbLine() {
  if (!pool) return "no database (DATABASE_URL is not set)";
  try {
    const { rows } = await pool.query("SELECT count(*)::int AS n, (SELECT email FROM users ORDER BY id LIMIT 1) AS first FROM users");
    return `${rows[0].n} user(s)${rows[0].first ? `, first: ${rows[0].first}` : ""}`;
  } catch (e) {
    return `database error: ${e.code || "unknown"}`;
  }
}

http.createServer(async (req, res) => {
  if (req.url === "/health") { res.writeHead(200, { "content-type": "text/plain" }); return res.end("ok"); }
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(`<!doctype html><title>hello-infra</title><meta name="viewport" content="width=device-width, initial-scale=1">
<body style="font-family:system-ui;max-width:40rem;margin:4rem auto;padding:0 1rem">
<h1>hello-infra · ${esc(env)} · database test</h1>
<p>Environment: <b>${esc(env)}</b></p>
<p>GREETING: <b>${esc(greeting)}</b></p>
<p>SECRET_TOKEN: <b>${secret}</b></p>
<p>Database: <b>${esc(await dbLine())}</b></p>
</body>`);
}).listen(port, () => {
  console.log(`listening on ${port} (${env})`);
  migrate().catch((e) => console.error("migration failed:", e.code || e.message));
});

import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function loadEnv() {
  const file = join(root, ".env.local");
  let text = "";
  try {
    text = readFileSync(file, "utf8");
  } catch {
    return;
  }
  for (const line of text.split(/\r?\n/)) {
    const match = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line);
    if (!match) continue;
    const [, key, raw] = match;
    if (process.env[key] === undefined) {
      process.env[key] = raw.replace(/^["']|["']$/g, "");
    }
  }
}

loadEnv();

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is missing (set it in .env.local).");
  process.exit(1);
}

const migrations = join(root, "supabase", "migrations");
const seed = join(root, "supabase", "seed.sql");

const client = new pg.Client({
  connectionString: url,
  statement_timeout: 30000,
  ssl: { rejectUnauthorized: false },
});

await client.connect();
try {
  await client.query(
    "create table if not exists public.schema_migrations (name text primary key, applied_at timestamptz not null default now())",
  );
  const applied = new Set(
    (
      await client.query("select name from public.schema_migrations")
    ).rows.map((row) => row.name),
  );
  const files = readdirSync(migrations)
    .filter((name) => name.endsWith(".sql"))
    .sort();
  for (const name of [...files, "seed.sql"]) {
    if (name !== "seed.sql" && applied.has(name)) {
      console.log(`Skipping ${name} (already applied)`);
      continue;
    }
    const path = name === "seed.sql" ? seed : join(migrations, name);
    const sql = readFileSync(path, "utf8");
    process.stdout.write(`Applying ${name}… `);
    await client.query(sql);
    await client.query(
      "insert into public.schema_migrations (name) values ($1) on conflict (name) do nothing",
      [name],
    );
    console.log("done");
  }
  const { rows } = await client.query(
    "select count(*)::int as tables from information_schema.tables where table_schema = 'public'",
  );
  console.log(`public tables: ${rows[0].tables}`);
} finally {
  await client.end();
}
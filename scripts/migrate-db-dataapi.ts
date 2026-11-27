// Aplica el esquema Postgres (db/migrations/*.sql, en orden) sobre la
// base de Neon usando el Data API por HTTPS (/sql), en lugar de una
// conexión directa pg (puerto 5432). Útil cuando la red local bloquea
// las conexiones directas de base de datos (esta VM lo hace).
// Uso: node /tmp/run-with-env.mjs .env.local npx tsx scripts/migrate-db-dataapi.ts
//
// Misma lógica que migrate-db.ts: divide por "--> statement-breakpoint"
// y aplica cada sentencia en orden. Idempotente (IF NOT EXISTS).
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const connStr = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
if (!connStr) throw new Error("Falta DATABASE_URL (o DATABASE_URL_UNPOOLED).");
const u = new URL(connStr);
const endpoint = `https://${u.hostname}/sql`;

async function sql(query: string, params?: unknown[]): Promise<unknown> {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Neon-Connection-String": connStr,
      "Neon-Raw-Text-Output": "true",
      "Neon-Array-Mode": "true",
    },
    body: JSON.stringify(params ? { query, params } : { query }),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Data API ${res.status}: ${text.slice(0, 500)}`);
  return JSON.parse(text);
}

const dir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../db/migrations",
);
const files = (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort();
for (const file of files) {
  const content = await readFile(path.join(dir, file), "utf8");
  const stmts = content
    .split("--> statement-breakpoint")
    .map((s) => s.trim())
    .filter(Boolean);
  for (const stmt of stmts) await sql(stmt);
  console.log(`Aplicada: ${file} (${stmts.length} sentencias)`);
}
console.log("Esquema listo. SIGUIENTE PASO OBLIGATORIO: importar los datos ANTES de abrir la app al público.");

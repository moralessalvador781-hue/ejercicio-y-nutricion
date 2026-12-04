// Consulta rápida a Neon por Data API (solo lectura/administración local).
// Uso: node scripts/db-query.mjs "SELECT ..." [param1 param2 ...]
// Los parámetros se pasan como $1, $2... Nunca imprime .env.local.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const query = process.argv[2];
if (!query) {
  console.error("Uso: node scripts/db-query.mjs \"SELECT ...\" [params...]");
  process.exit(1);
}
const params = process.argv.slice(3);

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const envText = await readFile(path.join(root, ".env.local"), "utf8");
const env = {};
for (const line of envText.split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) {
    let v = m[2].trim();
    if (v.length >= 2 && v.startsWith('"') && v.endsWith('"')) v = v.slice(1, -1);
    env[m[1]] = v;
  }
}
const connStr = env.DATABASE_URL_UNPOOLED || env.DATABASE_URL;
if (!connStr) throw new Error("Falta DATABASE_URL en .env.local.");
const u = new URL(connStr);
const endpoint = `https://${u.hostname}/sql`;

const res = await fetch(endpoint, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Neon-Connection-String": connStr,
    "Neon-Raw-Text-Output": "true",
    "Neon-Array-Mode": "true",
  },
  body: JSON.stringify(params.length ? { query, params } : { query }),
});
const text = await res.text();
if (!res.ok) throw new Error(`Data API ${res.status}: ${text.slice(0, 500)}`);
const data = JSON.parse(text);
console.log(JSON.stringify(data.rows ?? data));

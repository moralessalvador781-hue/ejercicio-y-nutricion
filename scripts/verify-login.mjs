// Verifica que una cuenta pueda entrar: relee salt+hash de Neon y
// recomputa sha256("ejercicio-y-nutricion:<salt>:<password>").
// Uso: echo -n '<contraseña>' | node scripts/verify-login.mjs <usuario>
// Solo imprime COINCIDE o NO COINCIDE. Nunca imprime la contraseña,
// el salt ni el hash.
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const username = process.argv[2];
if (!username) {
  console.error("Uso: node scripts/verify-login.mjs <usuario>");
  process.exit(1);
}
let password = "";
for await (const chunk of process.stdin) password += chunk;
password = password.replace(/[\r\n]+$/, "");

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

async function sql(query, params) {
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

const row = await sql(
  `SELECT password_salt, password_hash FROM accounts WHERE username = $1`,
  [username],
);
if (!row.rows?.length) {
  console.log("NO EXISTE");
  process.exit(0);
}
const [salt, storedHash] = row.rows[0];
const computed = createHash("sha256")
  .update(`ejercicio-y-nutricion:${salt}:${password}`)
  .digest("hex");
console.log(computed === storedHash ? "COINCIDE" : "NO COINCIDE");

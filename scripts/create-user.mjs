// Crea una cuenta normal en Ejercicio y Nutrición (bypass del registro
// cerrado por MIGRATION_MODE=1), con acceso libre por 7 días.
// Uso: echo -n '<contraseña>' | node scripts/create-user.mjs <usuario>
// La contraseña llega por stdin, nunca se imprime ni se guarda.
// El usuario creado NO es creador: el panel de creador solo lo ve la
// cuenta 'salvador' (isOwnerAccount compara el username).
import { readFile } from "node:fs/promises";
import { randomBytes, createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const username = process.argv[2];
if (!username || !/^[a-z0-9_]{3,30}$/.test(username)) {
  console.error("Uso: node scripts/create-user.mjs <usuario>");
  process.exit(1);
}

let password = "";
for await (const chunk of process.stdin) password += chunk;
password = password.replace(/[\r\n]+$/, "");
if (password.length < 6) {
  console.error("La contraseña debe tener al menos 6 caracteres.");
  process.exit(1);
}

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

const sha256Hex = (s) => createHash("sha256").update(s).digest("hex");

// 1. ¿Ya existe?
const existing = await sql(`SELECT id, username FROM accounts WHERE username = $1`, [username]);
if ((existing.rows ?? []).length) {
  console.error(`El usuario ${username} ya existe.`);
  process.exit(1);
}

// 2. Crear cuenta (misma fórmula que el servidor: salt randomHex(16),
// hash sha256("ejercicio-y-nutricion:<salt>:<password>")).
const salt = randomBytes(16).toString("hex");
const hash = sha256Hex(`ejercicio-y-nutricion:${salt}:${password}`);
const inserted = await sql(
  `INSERT INTO accounts (username, password_hash, password_salt) VALUES ($1, $2, $3) RETURNING id, username`,
  [username, hash, salt],
);
const accountId = inserted.rows[0][0];
console.log("Cuenta creada:", JSON.stringify(inserted.rows));

// 3. Membresía libre por 7 días (igual que el acceso de Fernanda).
await sql(
  `INSERT INTO memberships (account_id, active_until, payment_status, payment_detail) VALUES ($1, now() + interval '7 days', 'confirmado', $2)`,
  [accountId, "Libre 1 semana por orden del creador"],
);
console.log("Membresía creada: libre por 7 días.");

// 4. Verificación (sin secretos).
const verifyA = await sql(`SELECT id, username FROM accounts WHERE username = $1`, [username]);
console.log("Verificación cuenta:", JSON.stringify(verifyA.rows));
const verifyM = await sql(
  `SELECT account_id, active_until, payment_status FROM memberships WHERE account_id = $1`,
  [accountId],
);
console.log("Verificación membresía:", JSON.stringify(verifyM.rows));
console.log("Listo: usuario normal, sin acceso al panel de creador.");

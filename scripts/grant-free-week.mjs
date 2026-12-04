// Otorga acceso libre por 7 días a un correo en Ejercicio y Nutrición.
// Uso: node scripts/grant-free-week.mjs tovargfernanda@gmail.com
// Lee DATABASE_URL de .env.local (nunca la imprime) y usa el Data API
// de Neon por HTTPS (/sql), igual que scripts/migrate-db-dataapi.ts.
// - Si el correo ya es cuenta registrada: actualiza memberships.
// - Si solo es invitado (access_codes): actualiza access_codes.
// - Si no existe: crea la fila de invitado con el acceso activo.
// El acceso queda en active_until = ahora + 7 días; el barrido de pagos
// no toca active_until, así que no se revierte solo.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const email = process.argv[2];
if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error("Uso: node scripts/grant-free-week.mjs <correo>");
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

const DETAIL = "Libre 1 semana por orden del creador";

// 1. ¿Existe como invitado?
const guest = await sql(
  `SELECT id, email, account_id, active_until, free_forever, payment_status FROM access_codes WHERE email = $1`,
  [email],
);
console.log("Invitado:", JSON.stringify(guest.rows ?? guest));

let member = { rows: [] };
const accountId = guest.rows?.[0]?.[2];
if (accountId != null) {
  member = await sql(
    `SELECT id, account_id, active_until, free_forever, payment_status FROM memberships WHERE account_id = $1`,
    [accountId],
  );
  console.log("Membresía:", JSON.stringify(member.rows ?? member));
}

// 2. Aplicar la semana libre donde corresponda.
if (member.rows?.length) {
  await sql(
    `UPDATE memberships SET active_until = now() + interval '7 days', payment_status = 'confirmado', payment_detail = $2, updated_at = now() WHERE account_id = $1`,
    [accountId, DETAIL],
  );
  console.log("Actualizada memberships (cuenta registrada).");
} else if (guest.rows?.length) {
  await sql(
    `UPDATE access_codes SET active_until = now() + interval '7 days', payment_status = 'confirmado', payment_detail = $2, updated_at = now() WHERE email = $1`,
    [email, DETAIL],
  );
  console.log("Actualizada access_codes (invitado).");
} else {
  await sql(
    `INSERT INTO access_codes (email, active_until, payment_status, payment_detail) VALUES ($1, now() + interval '7 days', 'confirmado', $2)`,
    [email, DETAIL],
  );
  console.log("Creada fila de invitado con acceso activo.");
}

// 3. Verificación: leer de nuevo.
const verify = await sql(
  `SELECT email, active_until, payment_status, payment_detail FROM access_codes WHERE email = $1`,
  [email],
);
console.log("Verificación access_codes:", JSON.stringify(verify.rows ?? verify));
if (accountId != null) {
  const verifyM = await sql(
    `SELECT account_id, active_until, payment_status, payment_detail FROM memberships WHERE account_id = $1`,
    [accountId],
  );
  console.log("Verificación memberships:", JSON.stringify(verifyM.rows ?? verifyM));
}
console.log("Listo: acceso libre por 7 días.");

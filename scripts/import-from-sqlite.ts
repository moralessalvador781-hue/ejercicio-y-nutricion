// Importa los datos EXISTENTES de la app de Muse (app.db, SQLite)
// a la base Postgres (Neon), sin pedir a nadie que se re-registre:
// - password_hash y password_salt se copian tal cual: cada quien
//   entra con su misma contraseña.
// - memberships.active_until, payment_status, payment_amount y
//   free_forever se conservan: nadie pierde días pagados ni su marca
//   gratis de por vida (Salvador creador y Chaparrita).
// - access_codes conserva hashes, intentos, vencimientos y la ventana
//   de prueba de 24 h (que solo empieza una vez por correo).
// - Las sesiones también se copian: quien tenga sesión abierta en su
//   dispositivo sigue dentro (los tokens son los mismos).
//
// ORDEN DE LA MIGRACIÓN (ver docs/PLAN-MIGRACION.md):
//   1. npm run db:migrate          (esquema sobre la base vacía)
//   2. MIGRATION_MODE=1 desplegado (registro público cerrado)
//   3. SQLITE_PATH=...app.db npm run db:import-sqlite
//   4. Verificar los conteos que imprime este script contra el origen
//   5. Recién entonces MIGRATION_MODE=0 y compartir el enlace
//
// Uso: SQLITE_PATH=/ruta/app.db DATABASE_URL=postgres://... npm run db:import-sqlite
// El script es de una sola corrida sobre tablas vacías: si una tabla
// destino ya tiene filas, se detiene (para no duplicar ni pisar).
import Database from "better-sqlite3";
import pg from "pg";

const sqlitePath = process.env.SQLITE_PATH;
const url = process.env.DATABASE_URL;
if (!sqlitePath) throw new Error("Falta SQLITE_PATH (ruta al app.db de Muse).");
if (!url) throw new Error("Falta DATABASE_URL.");

const sqlite = new Database(sqlitePath, { readonly: true });
const client = new pg.Client({ connectionString: url });
await client.connect();

// Tablas en orden de importación y sus columnas (las mismas en ambos
// esquemas). Las columnas de tiempo en SQLite son epoch-ms (o null) y
// en Postgres timestamptz: se convierten al insertar.
const TABLES: { name: string; timeCols: string[] }[] = [
  { name: "accounts", timeCols: ["created_at"] },
  { name: "sessions", timeCols: ["created_at"] },
  {
    name: "memberships",
    timeCols: ["payment_reported_at", "active_until", "code_expires_at", "code_sent_at", "updated_at"],
  },
  {
    name: "access_codes",
    timeCols: [
      "code_expires_at", "code_sent_at", "trial_started_at", "trial_ends_at",
      "payment_reported_at", "active_until", "ingreso_code_expires_at",
      "ingreso_code_sent_at", "pay_code_expires_at", "pay_code_sent_at",
      "created_at", "updated_at",
    ],
  },
  { name: "profiles", timeCols: ["updated_at"] },
  { name: "evaluations", timeCols: ["created_at"] },
  { name: "food_logs", timeCols: ["created_at"] },
  { name: "suggestions", timeCols: ["created_at", "reviewed_at"] },
  { name: "workout_logs", timeCols: ["created_at"] },
];

function tableExists(name: string): boolean {
  const row = sqlite
    .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name=?")
    .get(name);
  return Boolean(row);
}

try {
  await client.query("BEGIN");
  for (const { name, timeCols } of TABLES) {
    if (!tableExists(name)) {
      console.log(`${name}: no existe en el origen (se salta)`);
      continue;
    }
    const existing = await client.query(`SELECT COUNT(*)::int AS n FROM ${name}`);
    if (existing.rows[0].n > 0) {
      throw new Error(
        `La tabla destino ${name} ya tiene ${existing.rows[0].n} filas: importación detenida para no duplicar.`,
      );
    }
    const rows = sqlite.prepare(`SELECT * FROM ${name}`).all() as Record<string, unknown>[];
    if (rows.length === 0) {
      console.log(`${name}: 0 filas en el origen`);
      continue;
    }
    const cols = Object.keys(rows[0]!);
    for (const row of rows) {
      const values = cols.map((c) => {
        const v = row[c];
        if (v == null) return null;
        if (timeCols.includes(c)) return new Date(Number(v)).toISOString();
        return v;
      });
      const placeholders = cols.map((_, i) => `$${i + 1}`).join(", ");
      await client.query(
        `INSERT INTO ${name} (${cols.join(", ")}) VALUES (${placeholders})`,
        values,
      );
    }
    // La secuencia del id debe seguir después del mayor id importado.
    await client.query(
      `SELECT setval(pg_get_serial_sequence('${name}', 'id'), (SELECT COALESCE(MAX(id), 1) FROM ${name}))`,
    );
    const check = await client.query(`SELECT COUNT(*)::int AS n FROM ${name}`);
    console.log(`${name}: ${rows.length} filas en origen -> ${check.rows[0].n} en destino`);
    if (check.rows[0].n !== rows.length) {
      throw new Error(`Conteo distinto en ${name}: la importación se revierte.`);
    }
  }
  await client.query("COMMIT");
  console.log("Importación completa y verificada. Ya puedes poner MIGRATION_MODE=0 y compartir el enlace.");
} catch (err) {
  await client.query("ROLLBACK");
  throw err;
} finally {
  await client.end();
  sqlite.close();
}

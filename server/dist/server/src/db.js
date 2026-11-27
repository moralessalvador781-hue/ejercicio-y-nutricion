// Conexión a Postgres (Neon) con Drizzle — sustituye al ctx.db de Muse.
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "../../db/schema.js";
const url = process.env.DATABASE_URL;
if (!url)
    throw new Error("Falta DATABASE_URL (cadena de conexión de Neon).");
export const pool = new pg.Pool({
    connectionString: url,
    // Neon escala a cero: el pool debe tolerar conexiones que despiertan.
    max: 5,
    idleTimeoutMillis: 30_000,
});
export const db = drizzle(pool, { schema });
export { schema };

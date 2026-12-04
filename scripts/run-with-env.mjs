// Carga .env.local y ejecuta el comando dado con esas variables.
// Uso: node scripts/run-with-env.mjs <comando> [args...]
// Ejemplo: node scripts/run-with-env.mjs ./node_modules/.bin/tsx scripts/migrate-db-dataapi.ts
// El contenido de .env.local nunca se imprime.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const envText = await readFile(path.join(root, ".env.local"), "utf8");
const env = { ...process.env };
for (const line of envText.split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (!m) continue;
  let v = m[2].trim();
  if (v.length >= 2 && v.startsWith('"') && v.endsWith('"')) v = v.slice(1, -1);
  if (!(m[1] in env)) env[m[1]] = v;
}
const [cmd, ...args] = process.argv.slice(2);
if (!cmd) {
  console.error("Uso: node scripts/run-with-env.mjs <comando> [args...]");
  process.exit(1);
}
const child = spawn(cmd, args, { stdio: "inherit", env, cwd: root });
child.on("exit", (code) => process.exit(code ?? 1));

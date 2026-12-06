// Pre-genera las voces fijas de Gemini (Kore/Fenrir) para los
// ejercicios sin clip grabado y el saludo del nutriólogo, y las
// guarda como mp3 en client/public/guia-tts/.
//
// Uso (lo corre el agente principal con una sesión de navegador
// como salvador, porque el token de sesión solo se consigue así):
//   EYN_TTS_TOKEN=<token de sesión> node scripts/gen-fixed-tts.mjs [--force] [--limit N] [--dry-run]
//
// Cómo se consigue el token (sin reproducir ningún secreto): entrar
// a la app en vivo como salvador y copiar el token de sesión que la
// app guarda en el navegador tras iniciar sesión. El token SOLO se
// pasa por la variable de entorno EYN_TTS_TOKEN: este script NUNCA
// lo imprime ni lo guarda en ningún archivo.
//
// Qué hace, un texto por llamada (POST /api/tts del servidor en
// vivo, body {token, text, voice}): pide el WAV, lo convierte a
// MP3 con ffmpeg (libmp3lame, -q:a 4) y lo guarda como
// client/public/guia-tts/<clave>-<guia>.mp3 (ejercicios) o
// client/public/guia-tts/nutriologo-saludo-<guia>.mp3 (saludo).
// Entre llamadas espera 1 s (el servidor también espacía y la
// cuota gratis de Gemini es limitada). Los archivos que ya existen
// se saltan, salvo con --force. Al terminar reescribe
// client/src/exerciseTtsClips.ts con SOLO las entradas cuyo mp3
// existe de verdad en disco.
//
// Opciones:
//   --force      vuelve a generar también los mp3 que ya existen.
//   --limit N    genera como mucho N archivos (para probar).
//   --dry-run    solo lista lo que generaría, sin llamar al servidor.
//   --base URL   base del servidor (por defecto
//                https://ejercicio-y-nutricion.onrender.com).
//   --delay-ms N milisegundos entre llamadas (por defecto 1000).
// La voz es SIEMPRE la de Gemini del servidor (Valeria: Kore,
// Marco: Fenrir): jamás la voz del teléfono ni ningún TTS local.
import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = join(repoRoot, "scripts", "fixed-tts-texts.json");
const outDir = join(repoRoot, "client", "public", "guia-tts");
const mapPath = join(repoRoot, "client", "src", "exerciseTtsClips.ts");
const DEFAULT_BASE = "https://ejercicio-y-nutricion.onrender.com";
const TTS_MAX_CHARS = 2000;

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] !== undefined ? args[i + 1] : fallback;
};
const force = flag("--force");
const dryRun = flag("--dry-run");
const limit = Number(opt("--limit", "0")) || 0;
const base = (opt("--base", DEFAULT_BASE) ?? DEFAULT_BASE).replace(/\/$/, "");
const delayMs = Number(opt("--delay-ms", "1000")) || 1000;

const token = process.env.EYN_TTS_TOKEN ?? "";
if (!dryRun && !token) {
  console.error(
    "Falta EYN_TTS_TOKEN: pasa el token de sesión por variable de entorno (ver la cabecera del script).",
  );
  process.exit(1);
}

const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
const entries = [
  ...manifest.exercises.map((e) => ({
    kind: "ejercicio",
    id: e.id,
    guia: e.guia,
    file: e.file,
    text: e.text,
  })),
  ...manifest.greeting.map((g) => ({
    kind: "saludo",
    id: "nutriologo-saludo",
    guia: g.guia,
    file: g.file,
    text: g.text,
  })),
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Reescribe el mapa con SOLO las entradas cuyo mp3 existe de
// verdad en client/public/guia-tts/. Se llama siempre al final,
// también si no se generó nada (así el mapa nunca miente).
function rewriteMap() {
  const onDisk = new Set(
    existsSync(outDir)
      ? readdirSync(outDir).filter((f) => f.endsWith(".mp3"))
      : [],
  );
  const byKey = {};
  const greeting = {};
  for (const e of entries) {
    if (!onDisk.has(e.file)) continue;
    const route = `/guia-tts/${e.file}`;
    if (e.kind === "ejercicio") byKey[`${e.id}|${e.guia}`] = route;
    else greeting[e.guia] = route;
  }
  const lines = [
    "// Clips pregrabados con la voz Gemini del guía (Valeria: Kore,",
    "// Marco: Fenrir) para los ejercicios SIN clip grabado y el saludo",
    "// del nutriólogo. Suenan también sin internet: son archivos de la",
    "// app (client/public/guia-tts/).",
    "//",
    "// GENERADO por scripts/gen-fixed-tts.mjs — no editar a mano: al",
    "// terminar, ese script reescribe este mapa con SOLO las entradas",
    "// cuyo mp3 existe de verdad en disco. Mientras no haya ningún",
    "// mp3, el mapa está vacío y la app sigue usando la voz Gemini en",
    "// línea, sin romperse.",
    "",
    'export type FixedTtsGuia = "marco" | "valeria";',
    "",
    "// Clave \"<id-ejercicio>|<guia>\" -> ruta del clip.",
    `export const EXERCISE_TTS_CLIPS: Record<string, string> = ${JSON.stringify(byKey, null, 2)};`,
    "",
    "// Saludo pregrabado del nutriólogo, por guía.",
    `export const NUTRIOLOGO_GREETING_CLIPS: Partial<Record<FixedTtsGuia, string>> = ${JSON.stringify(greeting, null, 2)};`,
    "",
    "// Ruta del clip pregrabado de un ejercicio, o null si aún no",
    "// existe (entonces la app usa la voz Gemini en línea).",
    "export function exerciseTtsClip(",
    "  id: string,",
    "  guia: FixedTtsGuia,",
    "): string | null {",
    "  return EXERCISE_TTS_CLIPS[`${id}|${guia}`] ?? null;",
    "}",
    "",
    "// Ruta del saludo pregrabado del nutriólogo, o null si aún no",
    "// existe (entonces la app usa la voz Gemini en línea).",
    "export function nutriologoGreetingClipPath(",
    "  guia: FixedTtsGuia,",
    "): string | null {",
    "  return NUTRIOLOGO_GREETING_CLIPS[guia] ?? null;",
    "}",
    "",
  ];
  writeFileSync(mapPath, `${lines.join("\n")}`);
  return { exercises: Object.keys(byKey).length, greeting: Object.keys(greeting).length };
}

async function generateOne(entry) {
  if (entry.text.length > TTS_MAX_CHARS) {
    throw new Error(
      `Texto demasiado largo (${entry.text.length} caracteres, máx. ${TTS_MAX_CHARS}): ${entry.file}`,
    );
  }
  const res = await fetch(`${base}/api/tts`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      token,
      text: entry.text,
      voice: entry.guia,
    }),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(
      `El servidor respondió ${res.status} para ${entry.file}.${detail ? ` ${detail.slice(0, 200)}` : ""}`,
    );
  }
  const wav = Buffer.from(await res.arrayBuffer());
  if (wav.length < 12 || wav.toString("ascii", 0, 4) !== "RIFF") {
    throw new Error(`El servidor no devolvió un WAV para ${entry.file}.`);
  }
  const tmpWav = join(tmpdir(), `eyn-tts-${Date.now()}.wav`);
  const outPath = join(outDir, entry.file);
  try {
    writeFileSync(tmpWav, wav);
    execFileSync(
      "ffmpeg",
      ["-y", "-v", "error", "-i", tmpWav, "-codec:a", "libmp3lame", "-q:a", "4", outPath],
      { stdio: "inherit" },
    );
  } finally {
    rmSync(tmpWav, { force: true });
  }
  const size = statSync(outPath).size;
  if (size === 0) throw new Error(`ffmpeg dejó un mp3 vacío: ${entry.file}`);
  return size;
}

mkdirSync(outDir, { recursive: true });

let done = 0;
let skipped = 0;
let generated = 0;
for (const entry of entries) {
  if (limit > 0 && done >= limit) break;
  done++;
  const outPath = join(outDir, entry.file);
  if (!force && existsSync(outPath)) {
    console.log(`salto (ya existe): ${entry.file}`);
    skipped++;
    continue;
  }
  if (dryRun) {
    console.log(`generaría: ${entry.file} (${entry.guia}, ${entry.text.length} caracteres)`);
    continue;
  }
  try {
    const size = await generateOne(entry);
    generated++;
    console.log(`ok: ${entry.file} (${Math.round(size / 1024)} KB)`);
  } catch (err) {
    // 401 (sesión no válida) o 429 (cuota): no tiene sentido seguir
    // quemando llamadas; se para y el mapa se reescribe con lo que
    // sí se generó.
    console.error(`FALLO ${entry.file}: ${err instanceof Error ? err.message : err}`);
    break;
  }
  if (done < entries.length) await sleep(delayMs);
}

const map = rewriteMap();
console.log(
  `Resumen: ${generated} generados, ${skipped} saltados (ya existían). Mapa: ${map.exercises} ejercicios + ${map.greeting} saludos con mp3 en disco.`,
);

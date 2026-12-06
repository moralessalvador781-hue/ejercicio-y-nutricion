// Genera SOLO los 2 saludos pregrabados del nutriólogo (Marco y
// Valeria) llamando directo a la API de Gemini, sin esperar a que
// termine la generación completa de los 35. Es un atajo urgente: el
// saludo es lo que Salvador está probando ahora mismo y en la lista
// completa va al final.
//
// Misma vía que scripts/gen-fixed-tts-direct.mjs (POST
// {base}/interactions, x-goog-api-key, cadena de modelos
// gemini-3.8-flash-tts -> gemini-3.8-flash-lite-tts ->
// gemini-2.5-flash-preview-tts, voces Kore/Fenrir). Ante un 429
// prueba el siguiente modelo; si todos dan 429 espera 65 s y
// reintenta (3 rondas). Al terminar reescribe el mapa
// (client/src/exerciseTtsClips.ts) con SOLO los mp3 que existen de
// verdad en disco, igual que el script completo.
//
// Uso:
//   GEMINI_API_KEY=<clave> node scripts/gen-greeting-now.mjs
//
// La clave SOLO se pasa por variable de entorno: nunca se imprime
// ni se guarda.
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

const TTS_TIMEOUT_MS = 30_000;
const TTS_STYLE = "warm and friendly, speaking at a natural pace";
const MODELS = [
  "gemini-3.8-flash-tts",
  "gemini-3.8-flash-lite-tts",
  "gemini-2.5-flash-preview-tts",
];
const NATIVE_BASE = "https://generativelanguage.googleapis.com/v1beta";

const apiKey = process.env.GEMINI_API_KEY ?? "";
if (!apiKey) {
  console.error("Falta GEMINI_API_KEY por variable de entorno.");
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
const greetings = entries.filter((e) => e.kind === "saludo");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function voiceName(guia) {
  return guia === "valeria" ? "Kore" : "Fenrir";
}

async function callTtsModel(model, text, guia) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TTS_TIMEOUT_MS);
  try {
    const textContent =
      model === "gemini-2.5-flash-preview-tts"
        ? { type: "text", text }
        : {
            type: "text",
            text,
            annotations: [{ type: "speech_metadata", style: TTS_STYLE }],
          };
    const res = await fetch(`${NATIVE_BASE}/interactions`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        model,
        input: [{ type: "user_input", content: [textContent] }],
        response_format: { type: "audio" },
        generation_config: { speech_config: [{ voice: voiceName(guia) }] },
      }),
      signal: controller.signal,
    });
    if (!res.ok) {
      const detail = (await res.text()).slice(0, 200);
      const err = new Error(
        `Gemini respondió ${res.status}${res.status === 429 ? " (cuota)" : ""}: ${detail}`,
      );
      err.status = res.status;
      throw err;
    }
    const payload = await res.json();
    const step = payload.steps?.[0];
    const data = step?.content?.find(
      (c) => typeof c.data === "string" && c.data.length > 0,
    )?.data;
    if (!data) throw new Error(`Sin audio en la respuesta de ${model}.`);
    const raw = Buffer.from(data, "base64");
    if (raw.toString("ascii", 0, 4) === "RIFF") return raw;
    const header = Buffer.alloc(44);
    header.write("RIFF", 0);
    header.writeUInt32LE(36 + raw.length, 4);
    header.write("WAVE", 8);
    header.write("fmt ", 12);
    header.writeUInt32LE(16, 16);
    header.writeUInt16LE(1, 20);
    header.writeUInt16LE(1, 22);
    header.writeUInt32LE(24000, 24);
    header.writeUInt32LE(48000, 28);
    header.writeUInt16LE(2, 32);
    header.writeUInt16LE(16, 34);
    header.write("data", 36);
    header.writeUInt32LE(raw.length, 40);
    return Buffer.concat([header, raw]);
  } finally {
    clearTimeout(timer);
  }
}

async function synthesizeSpeech(text, guia) {
  for (let round = 0; round < 3; round++) {
    let lastErr = null;
    let saw429 = false;
    for (const model of MODELS) {
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          return await callTtsModel(model, text, guia);
        } catch (err) {
          lastErr = err;
          const status = err.status;
          if (status === 404) break;
          if (status === 429) {
            saw429 = true;
            break;
          }
          if (status === 500 && attempt === 0) continue;
          if (status === 500) break;
          throw err;
        }
      }
    }
    if (saw429 && round < 2) {
      console.log(`  cuota (429): esperando 65 s antes de reintentar...`);
      await sleep(65000);
      continue;
    }
    throw lastErr;
  }
  throw new Error("Sin cuota tras 3 rondas.");
}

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
    "// GENERADO por scripts/gen-fixed-tts-direct.mjs — no editar a mano: al",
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

mkdirSync(outDir, { recursive: true });

for (const entry of greetings) {
  const outPath = join(outDir, entry.file);
  if (existsSync(outPath)) {
    console.log(`salto (ya existe): ${entry.file}`);
    continue;
  }
  try {
    const wav = await synthesizeSpeech(entry.text, entry.guia);
    if (wav.length < 12 || wav.toString("ascii", 0, 4) !== "RIFF") {
      throw new Error(`No se obtuvo un WAV para ${entry.file}.`);
    }
    const tmpWav = join(tmpdir(), `eyn-tts-greet-${Date.now()}.wav`);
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
    console.log(`ok: ${entry.file} (${Math.round(size / 1024)} KB)`);
  } catch (err) {
    console.error(`FALLO ${entry.file}: ${err instanceof Error ? err.message : err}`);
    process.exit(1);
  }
  await sleep(1000);
}

const map = rewriteMap();
console.log(
  `Mapa: ${map.exercises} ejercicios + ${map.greeting} saludos con mp3 en disco.`,
);

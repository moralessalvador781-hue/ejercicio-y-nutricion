// Pre-genera las voces fijas de Gemini (Kore/Fenrir) para los
// ejercicios sin clip grabado y el saludo del nutriólogo, llamando
// DIRECTO a la API de Gemini — sin pasar por /api/tts de la app en
// vivo (la VM no llega a onrender.com; a Google sí).
//
// Es el gemelo de scripts/gen-fixed-tts.mjs: mismo manifiesto, mismos
// archivos de salida (client/public/guia-tts/*.mp3) y mismo mapa
// (client/src/exerciseTtsClips.ts). La única diferencia es la vía:
// replica exacta de server/src/services/tts.ts (synthesizeSpeech +
// callTtsModel): POST {base}/interactions, cabecera x-goog-api-key,
// cadena de modelos gemini-3.8-flash-tts -> gemini-3.8-flash-lite-tts
// -> gemini-2.5-flash-preview-tts, estilo fijo, voces Kore (Valeria)
// y Fenrir (Marco), WAV o PCM envuelto en WAV.
//
// Uso:
//   GEMINI_API_KEY=<clave> node scripts/gen-fixed-tts-direct.mjs [--force] [--limit N] [--dry-run]
//
// La clave SOLO se pasa por la variable de entorno GEMINI_API_KEY:
// el script nunca la imprime ni la guarda en ningún archivo.
// Sin clave (o con --dry-run) no llama a Google.
// Entre llamadas espera 1 s. Los archivos que ya existen se saltan,
// salvo con --force. Al terminar reescribe el mapa con SOLO las
// entradas cuyo mp3 existe de verdad en disco.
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
const outDir = join(repoRoot, "client", "public", "guia-tts");

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] !== undefined ? args[i + 1] : fallback;
};
const force = flag("--force");
const dryRun = flag("--dry-run");
const limit = Number(opt("--limit", "0")) || 0;
const delayMs = Number(opt("--delay-ms", "1000")) || 1000;
const kind = opt("--kind", "ejercicio");
if (!["ejercicio", "exigente", "frase"].includes(kind)) {
  console.error(`--kind debe ser ejercicio, exigente o frase (vino: ${kind}).`);
  process.exit(1);
}
const manifestPath = resolve(
  repoRoot,
  opt("--manifest", "scripts/fixed-tts-texts.json"),
);
const mapPath = resolve(
  repoRoot,
  opt("--out-map", "client/src/exerciseTtsClips.ts"),
);

const TTS_MAX_CHARS = 2000;
const TTS_TIMEOUT_MS = 30_000;
const TTS_STYLE = "warm and friendly, speaking at a natural pace";
const MODELS = [
  "gemini-3.8-flash-tts",
  "gemini-3.8-flash-lite-tts",
  "gemini-2.5-flash-preview-tts",
];
const NATIVE_BASE = "https://generativelanguage.googleapis.com/v1beta";

// Qué mapa se reescribe según --kind. El de ejercicio es el de
// siempre (con el saludo del nutriólogo); el exigente y el de frases
// no llevan saludo.
const MAP_CONFIG = {
  ejercicio: {
    constName: "EXERCISE_TTS_CLIPS",
    fnName: "exerciseTtsClip",
    withGreeting: true,
    keyOf: (e) => `${e.id}|${e.guia}`,
    header: [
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
    ],
    fnBody: [
      "// Ruta del clip pregrabado de un ejercicio, o null si aún no",
      "// existe (entonces la app usa la voz Gemini en línea).",
      "export function exerciseTtsClip(",
      "  id: string,",
      '  guia: FixedTtsGuia,',
      "): string | null {",
      "  return EXERCISE_TTS_CLIPS[`${id}|${guia}`] ?? null;",
      "}",
    ],
  },
  exigente: {
    constName: "EXERCISE_TTS_CLIPS_EXIGENTE",
    fnName: "exerciseTtsClipExigente",
    withGreeting: false,
    keyOf: (e) => `${e.id}|${e.guia}`,
    header: [
      "// Clips pregrabados de la técnica de cada ejercicio en modo",
      "// EXIGENTE (Marco exigente / Valeria exigente): la misma técnica",
      "// que en el modo normal, pero leída con el tono grosero y",
      "// sarcástico. Suenan también sin internet: son archivos de la app",
      "// (client/public/guia-tts/*-exigente.mp3).",
      "//",
      "// GENERADO por scripts/gen-fixed-tts-direct.mjs con",
      "// --manifest scripts/fixed-tts-texts-exigente.json — no editar a",
      "// mano: al terminar, ese script reescribe este mapa con SOLO las",
      "// entradas cuyo mp3 existe de verdad en disco. Mientras no haya",
      "// ningún mp3, el mapa está vacío y la app lee la técnica en línea",
      "// con la voz Gemini, sin romperse.",
    ],
    fnBody: [
      "// Ruta del clip exigente de un ejercicio, o null si aún no existe",
      "// (entonces la app lee la técnica en línea).",
      "export function exerciseTtsClipExigente(",
      "  id: string,",
      '  guia: "marco" | "valeria",',
      "): string | null {",
      "  return EXERCISE_TTS_CLIPS_EXIGENTE[`${id}|${guia}`] ?? null;",
      "}",
    ],
  },
  frase: {
    constName: "GUIA_FRASES_CLIPS",
    fnName: "guiaFraseClip",
    withGreeting: false,
    keyOf: (e) => e.key,
    header: [
      "// Clips pregrabados de las FRASES del guía (Marco y Valeria):",
      "// los avisos groseros del modo exigente, la presentación exigente,",
      "// los estiramientos del calentamiento y las frases fijas del modo",
      "// normal. Suenan también sin internet: son archivos de la",
      "// app (client/public/guia-tts/).",
      "//",
      "// GENERADO por scripts/gen-fixed-tts-direct.mjs con",
      "// --manifest scripts/fixed-frases-texts.json — no editar a mano: al",
      "// terminar, ese script reescribe este mapa con SOLO las entradas",
      "// cuyo mp3 existe de verdad en disco. Mientras no haya ningún mp3,",
      "// el mapa está vacío y la app lee las frases en línea con la voz",
      "// Gemini, sin romperse.",
      "//",
      '// Clave "<momento>|<guia>|<nivel>|<índice>" -> ruta del clip.',
    ],
    fnBody: [
      "// Ruta del clip grabado de una frase, o null si aún no existe",
      "// (entonces la app lee la frase en línea).",
      "export function guiaFraseClip(key: string): string | null {",
      "  return GUIA_FRASES_CLIPS[key] ?? null;",
      "}",
    ],
  },
}[kind];

const apiKey = process.env.GEMINI_API_KEY ?? "";
if (!dryRun && !apiKey) {
  console.error(
    "Falta GEMINI_API_KEY: pasa la clave de Gemini por variable de entorno. El script nunca la imprime ni la guarda.",
  );
  process.exit(1);
}

const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
const allEntries = [
  ...(manifest.exercises ?? []).map((e) => ({
    kind: "ejercicio",
    id: e.id,
    guia: e.guia,
    file: e.file,
    text: e.text,
  })),
  ...(manifest.greeting ?? []).map((g) => ({
    kind: "saludo",
    id: "nutriologo-saludo",
    guia: g.guia,
    file: g.file,
    text: g.text,
  })),
  ...(manifest.frases ?? []).map((f) => ({
    kind: "frase",
    key: f.key,
    guia: f.guia,
    file: f.file,
    text: f.text,
  })),
];
// Solo las entradas del mapa que se está generando: el ejercicio
// normal genera ejercicios + saludo; el exigente, ejercicios; el
// de frases, solo frases.
const entries = allEntries.filter((e) =>
  kind === "ejercicio"
    ? e.kind === "ejercicio" || e.kind === "saludo"
    : kind === "exigente"
      ? e.kind === "ejercicio"
      : e.kind === "frase",
);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const voiceName = (guia) => (guia === "valeria" ? "Kore" : "Fenrir");

function pcmToWav(pcm) {
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(24000, 24);
  header.writeUInt32LE(24000 * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

function isWav(bytes) {
  return (
    bytes.length >= 12 &&
    bytes.toString("ascii", 0, 4) === "RIFF" &&
    bytes.toString("ascii", 8, 12) === "WAVE"
  );
}

function extractAudioBase64(data) {
  const steps = Array.isArray(data.steps) ? data.steps : [];
  for (let i = steps.length - 1; i >= 0; i--) {
    const step = steps[i];
    if (step?.type !== "model_output") continue;
    const contents = Array.isArray(step.content) ? step.content : [];
    for (let j = contents.length - 1; j >= 0; j--) {
      const item = contents[j];
      if (item?.type === "audio" && typeof item.data === "string" && item.data) {
        return item.data;
      }
    }
  }
  const candidates = Array.isArray(data.candidates) ? data.candidates : [];
  for (const c of candidates) {
    const parts = c?.content?.parts ?? [];
    for (const p of parts) {
      const b64 = p?.inlineData?.data;
      if (typeof b64 === "string" && b64) return b64;
    }
  }
  return null;
}

async function callTtsModel(model, text, name) {
  const url = `${NATIVE_BASE}/interactions`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TTS_TIMEOUT_MS);
  try {
    // gemini-2.5-flash-preview-tts no acepta anotaciones de voz:
    // se le manda el texto sin annotations.
    const textContent =
      model === "gemini-2.5-flash-preview-tts"
        ? { type: "text", text }
        : {
            type: "text",
            text,
            annotations: [{ type: "speech_metadata", style: TTS_STYLE }],
          };
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        model,
        input: [
          {
            type: "user_input",
            content: [textContent],
          },
        ],
        response_format: { type: "audio" },
        generation_config: { speech_config: [{ voice: name }] },
      }),
      signal: controller.signal,
    });
    if (res.status === 429) {
      const err = new Error("Gemini respondió 429 (cuota).");
      err.status = 429;
      throw err;
    }
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      const err = new Error(
        `Gemini respondió ${res.status}.${detail ? ` ${detail.slice(0, 200)}` : ""}`,
      );
      err.status = res.status;
      throw err;
    }
    const data = await res.json();
    const b64 = extractAudioBase64(data);
    if (!b64) throw new Error("Gemini no devolvió audio.");
    const bytes = Buffer.from(b64, "base64");
    if (bytes.length === 0) throw new Error("Gemini devolvió audio vacío.");
    return isWav(bytes) ? bytes : pcmToWav(bytes);
  } finally {
    clearTimeout(timer);
  }
}

async function synthesizeSpeech(text, guia) {
  const name = voiceName(guia);
  // La cuota es POR MODELO: si el principal da 429 se prueba el
  // siguiente de la cadena (el lite suele estar libre cuando el
  // principal está saturado). Si todos dan 429, se espera 65 s y se
  // reintenta la entrada hasta 3 rondas; solo entonces se abandona.
  for (let round = 0; round < 3; round++) {
    let lastErr = null;
    let saw429 = false;
    for (const model of MODELS) {
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          return await callTtsModel(model, text, name);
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
    if (e.kind === "ejercicio" || e.kind === "frase")
      byKey[MAP_CONFIG.keyOf(e)] = route;
    else greeting[e.guia] = route;
  }
  const lines = [
    ...MAP_CONFIG.header,
    "",
    ...(kind === "ejercicio"
      ? ['export type FixedTtsGuia = "marco" | "valeria";', ""]
      : []),
    `export const ${MAP_CONFIG.constName}: Record<string, string> = ${JSON.stringify(byKey, null, 2)};`,
    "",
    ...(MAP_CONFIG.withGreeting
      ? [
          "// Saludo pregrabado del nutriólogo, por guía.",
          `export const NUTRIOLOGO_GREETING_CLIPS: Partial<Record<FixedTtsGuia, string>> = ${JSON.stringify(greeting, null, 2)};`,
          "",
          "// Ruta del saludo pregrabado del nutriólogo, o null si aún no",
          "// existe (entonces la app usa la voz Gemini en línea).",
          "export function nutriologoGreetingClipPath(",
          "  guia: FixedTtsGuia,",
          "): string | null {",
          "  return NUTRIOLOGO_GREETING_CLIPS[guia] ?? null;",
          "}",
          "",
        ]
      : []),
    ...MAP_CONFIG.fnBody,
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
  const wav = await synthesizeSpeech(entry.text, entry.guia);
  if (wav.length < 12 || wav.toString("ascii", 0, 4) !== "RIFF") {
    throw new Error(`No se obtuvo un WAV para ${entry.file}.`);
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
    console.error(`FALLO ${entry.file}: ${err instanceof Error ? err.message : err}`);
    continue;
  }
  if (done < entries.length) await sleep(delayMs);
}

const map = rewriteMap();
console.log(
  `Resumen: ${generated} generados, ${skipped} saltados (ya existían). Mapa: ${map.exercises} ejercicios + ${map.greeting} saludos con mp3 en disco.`,
);

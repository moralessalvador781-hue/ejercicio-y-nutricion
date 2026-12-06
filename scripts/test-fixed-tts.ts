// Prueba de las voces fijas pre-generadas de Gemini (Kore/Fenrir).
// Uso: npx tsx scripts/test-fixed-tts.ts
// Pruebas puras, sin base de datos y sin llamar al servidor: el
// manifiesto se compara con el conjunto que se calcula de nuevo
// desde el código (EXERCISES + WOMEN_VIDEOS sin clip en guia.ts,
// texto con exerciseSpeechText en español, saludo con
// nutriologoGreeting), y el mapa solo puede tener entradas cuyo
// mp3 existe de verdad en client/public/guia-tts/. Mientras no
// haya ningún mp3 generado, el mapa está vacío y el test lo
// comprueba igual: la app sigue cayendo a Gemini en línea.
// El catálogo importa vídeos/GIFs (./assets/...) que solo resuelve
// el plugin de Vite, así que el cálculo se empaqueta con esbuild y
// esos imports se sustituyen por su URL /media/... (para el texto
// hablado solo hacen falta nombre, pasos y error común).
import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import esbuild from "esbuild";
import {
  EXERCISE_TTS_CLIPS,
  NUTRIOLOGO_GREETING_CLIPS,
  exerciseTtsClip,
  nutriologoGreetingClipPath,
} from "../client/src/exerciseTtsClips.ts";
import { TTS_MAX_CHARS } from "../server/src/services/tts.ts";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = join(repoRoot, "scripts", "fixed-tts-texts.json");
const guiaTtsDir = join(repoRoot, "client", "public", "guia-tts");

let pass = 0;
let fail = 0;
function check(name: string, cond: boolean, extra?: string) {
  if (cond) {
    pass++;
    console.log(`  PASS ${name}`);
  } else {
    fail++;
    console.log(`  FAIL ${name}${extra ? ` — ${extra}` : ""}`);
  }
}

// Calcula el manifiesto esperado desde el código, independiente
// del archivo scripts/fixed-tts-texts.json.
async function expectedManifest(): Promise<{
  exercises: { id: string; guia: string; file: string; text: string }[];
  greeting: { guia: string; file: string; text: string }[];
}> {
  const dir = mkdtempSync(join(tmpdir(), "eyn-test-fixed-tts-"));
  try {
    const entry = `import { EXERCISES, WOMEN_VIDEOS } from ${JSON.stringify(`${repoRoot}/client/src/catalog.ts`)};
import { GUIA_MARCO, GUIA_VALERIA } from ${JSON.stringify(`${repoRoot}/client/src/guia.ts`)};
import { exerciseSpeechText } from ${JSON.stringify(`${repoRoot}/client/src/exerciseSpeech.ts`)};
import { nutriologoGreeting, cleanSpeechText } from ${JSON.stringify(`${repoRoot}/client/src/nutriologoVoice.ts`)};
const byId = new Map(EXERCISES.map((e) => [e.id, e]));
const marcoMissing = EXERCISES.filter((e) => !(e.id in GUIA_MARCO.ejercicios));
const valeriaMissing = Object.keys(WOMEN_VIDEOS).filter((id) => !(id in GUIA_VALERIA.ejercicios));
const exercises = [];
for (const e of marcoMissing) exercises.push({ id: e.id, guia: "marco", file: e.id + "-marco.mp3", text: exerciseSpeechText(e) });
for (const id of valeriaMissing) exercises.push({ id, guia: "valeria", file: id + "-valeria.mp3", text: exerciseSpeechText(byId.get(id)) });
exercises.sort((a, b) => a.id === b.id ? a.guia.localeCompare(b.guia) : a.id.localeCompare(b.id));
const greetingText = cleanSpeechText(nutriologoGreeting());
const greeting = ["marco", "valeria"].map((guia) => ({ guia, file: "nutriologo-saludo-" + guia + ".mp3", text: greetingText }));
console.log(JSON.stringify({ exercises, greeting }));
`;
    const entryPath = join(dir, "entry.ts");
    const bundlePath = join(dir, "bundle.mjs");
    writeFileSync(entryPath, entry);
    await esbuild.build({
      entryPoints: [entryPath],
      bundle: true,
      platform: "node",
      format: "esm",
      outfile: bundlePath,
      logLevel: "silent",
      plugins: [
        {
          name: "stub-assets",
          setup(build) {
            build.onResolve(
              { filter: /\/assets\/|\.(mp4|gif|webp|mp3|png|jpe?g)$/ },
              (args) => ({ path: args.path, namespace: "stub-asset" }),
            );
            build.onLoad(
              { filter: /.*/, namespace: "stub-asset" },
              (args) => ({
                contents: `export default ${JSON.stringify("/media/" + args.path.replace(/^.*assets\//, "assets/"))};`,
                loader: "js",
              }),
            );
          },
        },
      ],
    });
    return JSON.parse(
      execFileSync("node", [bundlePath], { encoding: "utf8" }),
    ) as ReturnType<typeof expectedManifest>;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const manifest = JSON.parse(readFileSync(manifestPath, "utf8")) as {
  version: number;
  exercises: { id: string; guia: string; file: string; text: string }[];
  greeting: { guia: string; file: string; text: string }[];
};
const expected = await expectedManifest();

/* ------------------------- Manifiesto ------------------------- */

const key = (e: { id: string; guia: string }) => `${e.id}|${e.guia}`;
const manifestKeys = new Set(manifest.exercises.map(key));
const expectedKeys = new Set(expected.exercises.map(key));
const missing = [...expectedKeys].filter((k) => !manifestKeys.has(k));
const extra = [...manifestKeys].filter((k) => !expectedKeys.has(k));

check(
  "el manifiesto cubre todos los ejercicios sin clip (ni uno más ni uno menos)",
  missing.length === 0 && extra.length === 0,
  `faltan: ${missing.join(", ") || "ninguno"}; sobran: ${extra.join(", ") || "ninguno"}`,
);
console.log(
  `  INFO manifiesto: ${manifest.exercises.length} ejercicios (${manifest.exercises.filter((e) => e.guia === "marco").length} Marco + ${manifest.exercises.filter((e) => e.guia === "valeria").length} Valeria), ${manifest.greeting.length} saludos`,
);

const textMismatch = manifest.exercises.filter((e) => {
  const exp = expected.exercises.find((x) => key(x) === key(e));
  return !exp || exp.text !== e.text;
});
check(
  "cada texto del manifiesto coincide con exerciseSpeechText() en español",
  textMismatch.length === 0,
  textMismatch.map((e) => key(e)).join(", "),
);

const dupes = manifest.exercises.filter(
  (e, i) => manifest.exercises.findIndex((x) => key(x) === key(e)) !== i,
);
check("el manifiesto no tiene entradas duplicadas", dupes.length === 0);

check(
  "cada archivo del manifiesto sigue <clave>-<guia>.mp3",
  manifest.exercises.every((e) => e.file === `${e.id}-${e.guia}.mp3`),
);

const tooLong = [
  ...manifest.exercises,
  ...manifest.greeting.map((g) => ({ ...g, id: "nutriologo-saludo" })),
].filter((e) => e.text.length > TTS_MAX_CHARS);
check(
  `ningún texto pasa el límite de /api/tts (${TTS_MAX_CHARS} caracteres)`,
  tooLong.length === 0,
  tooLong.map((e) => `${e.id}: ${e.text.length}`).join(", "),
);

// Los ejercicios en ambas listas llevan las dos voces.
const bothGuides = ["elevaciones-laterales", "plancha-lateral", "sentadilla-bulgara", "peso-muerto-una-pierna", "sentadilla-frontal-pesa-rusa"];
check(
  "los ejercicios en ambas listas tienen clip de Marco y de Valeria",
  bothGuides.every(
    (id) => manifestKeys.has(`${id}|marco`) && manifestKeys.has(`${id}|valeria`),
  ),
);

check(
  "el saludo viene en las dos voces con el mismo texto",
  manifest.greeting.length === 2 &&
    manifest.greeting.some((g) => g.guia === "marco") &&
    manifest.greeting.some((g) => g.guia === "valeria") &&
    manifest.greeting[0]?.text === manifest.greeting[1]?.text &&
    manifest.greeting.every((g) => g.file === `nutriologo-saludo-${g.guia}.mp3`),
);

const greetingExpected = expected.greeting.find((g) => g.guia === "marco");
check(
  "el texto del saludo coincide con nutriologoGreeting()",
  manifest.greeting.every((g) => g.text === greetingExpected?.text),
);

/* ------------------------- Mapa ------------------------- */

const onDisk = new Set(
  existsSync(guiaTtsDir)
    ? readdirSync(guiaTtsDir).filter((f) => f.endsWith(".mp3"))
    : [],
);
const mapEntries = Object.entries(EXERCISE_TTS_CLIPS);
check(
  "el mapa solo tiene entradas con archivo existente en disco",
  mapEntries.every(([, route]) => {
    const file = route.replace("/guia-tts/", "");
    return onDisk.has(file) && route.startsWith("/guia-tts/");
  }),
  mapEntries
    .filter(([k, route]) => !onDisk.has(route.replace("/guia-tts/", "")))
    .map(([k]) => k)
    .join(", "),
);

check(
  "cada mp3 del manifiesto que existe en disco está en el mapa",
  manifest.exercises.every((e) =>
    !onDisk.has(e.file) ? true : EXERCISE_TTS_CLIPS[key(e)] === `/guia-tts/${e.file}`,
  ),
);

check(
  "el mapa no tiene claves fuera del manifiesto",
  mapEntries.every(([k]) => manifestKeys.has(k)),
);

check(
  "el saludo del mapa solo tiene entradas con archivo existente",
  Object.entries(NUTRIOLOGO_GREETING_CLIPS).every(([guia, route]) =>
    onDisk.has(route.replace("/guia-tts/", "")),
  ),
);

check(
  "exerciseTtsClip devuelve null cuando no hay clip",
  exerciseTtsClip("sentadilla-barra", "marco") === null &&
    exerciseTtsClip("lagartijas-diamante", "valeria") === null,
);
check(
  "nutriologoGreetingClipPath devuelve la ruta si el clip existe y null si no",
  (["marco", "valeria"] as const).every((guia) =>
    onDisk.has(`nutriologo-saludo-${guia}.mp3`)
      ? nutriologoGreetingClipPath(guia) === `/guia-tts/nutriologo-saludo-${guia}.mp3`
      : nutriologoGreetingClipPath(guia) === null,
  ),
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail ? 1 : 0);

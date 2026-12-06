// Genera scripts/fixed-tts-texts.json DESDE EL CÓDIGO (no a mano):
// todos los ejercicios de EXERCISES + WOMEN_VIDEOS sin clip grabado
// en guia.ts, con su guía y su texto exacto en español
// (exerciseSpeechText), más el saludo del nutriólogo en las dos
// voces. Uso: node scripts/gen-fixed-tts-manifest.mjs
//
// El catálogo importa vídeos/GIFs (./assets/...) que solo resuelve
// el plugin de Vite, así que aquí se empaqueta una entrada temporal
// con esbuild y se sustituyen esos imports por su URL /media/...:
// para el texto hablado solo hacen falta nombre, pasos y error
// común, así que el valor del stub no importa.
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import esbuild from "esbuild";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outPath = join(repoRoot, "scripts", "fixed-tts-texts.json");

const ENTRY = `import { EXERCISES, WOMEN_VIDEOS } from ${JSON.stringify(`${repoRoot}/client/src/catalog.ts`)};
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

const dir = mkdtempSync(join(tmpdir(), "eyn-fixed-tts-"));
try {
  const entryPath = join(dir, "entry.ts");
  const bundlePath = join(dir, "bundle.mjs");
  writeFileSync(entryPath, ENTRY);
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
  const raw = execFileSync("node", [bundlePath], { encoding: "utf8" });
  const { exercises, greeting } = JSON.parse(raw);
  const manifest = {
    version: 1,
    note: "Textos fijos en español para pre-generar con la voz Gemini del guía (Marco: Fenrir, Valeria: Kore) vía POST /api/tts. Generado desde el código con scripts/gen-fixed-tts-manifest.mjs: ejercicios de EXERCISES + WOMEN_VIDEOS sin clip grabado en guia.ts, más el saludo del nutriólogo. Los textos en otros idiomas NO se pre-generan: en otro idioma la app sigue usando Gemini en línea.",
    exercises,
    greeting,
  };
  writeFileSync(outPath, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(
    `Manifiesto escrito: ${outPath} (${exercises.length} ejercicios + ${greeting.length} saludos)`,
  );
} finally {
  rmSync(dir, { recursive: true, force: true });
}

// Prueba del modo exigente del guía (Marco exigente / Valeria exigente).
// Uso: npx tsx scripts/test-guia-exigente.ts
// Importa guiaExigente.ts directo (no trae imports de medios de vite,
// así que tsx lo resuelve). Verifica que las frases groseras y burlonas
// existen para cada momento (descanso, cuenta regresiva, calentamiento,
// técnica y presentación), que los insultos suben de nivel, que las
// frases que dictó Salvador están tal cual, que en mujeres son más
// fuertes, que cada frase tiene su llave de clip, que los manifiestos
// de grabación coinciden con las frases y que el modo está enganchado
// en la tarjeta del guía, en el temporizador y en el calentamiento.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import {
  EXIGENTE_FRASES,
  NORMAL_COMENZAMOS_TEXT,
  NORMAL_DESCANSO_TEXT,
  exigenteCalentamiento,
  exigenteComenzamos,
  exigenteDescanso,
  exigenteNivelActual,
  exigentePresentacion,
  exigenteTecnica,
  resetExigenteNivel,
  type GuiaId,
} from "../client/src/guiaExigente.js";
import { exerciseTtsClipExigente } from "../client/src/exerciseTtsClipsExigente.js";
import { guiaFraseClip } from "../client/src/guiaFrasesClips.js";

let pass = 0;
let fail = 0;
function check(name: string, ok: boolean, extra = "") {
  if (ok) {
    pass++;
    console.log(`  PASS ${name}`);
  } else {
    fail++;
    console.log(`  FAIL ${name}${extra ? ` — ${extra}` : ""}`);
  }
}

const srcDir = path.dirname(fileURLToPath(import.meta.url));
const readSrc = (name: string) =>
  readFileSync(path.resolve(srcDir, `../client/src/${name}`), "utf8");
const readScript = (name: string) =>
  readFileSync(path.resolve(srcDir, name), "utf8");

const GUIAS: GuiaId[] = ["marco", "valeria"];

// Las frases existen y son groseras y burlonas, sobre el esfuerzo.
for (const [fn, label] of [
  [exigenteDescanso, "descanso"],
  [exigenteComenzamos, "cuenta regresiva"],
  [exigenteCalentamiento, "calentamiento"],
  [exigenteTecnica, "técnica"],
  [exigentePresentacion, "presentación"],
] as const) {
  for (const guia of GUIAS) {
    const frase = fn(guia);
    check(
      `guiaExigente: frase de ${label} (${guia}) no vacía`,
      typeof frase.text === "string" && frase.text.trim().length > 0,
    );
    check(
      `guiaExigente: llave de clip de ${label} (${guia}) con formato momento|guia|nivel|índice`,
      /^(descanso|comenzamos|calentamiento|tecnica|presentacion)\|(marco|valeria)\|[123]\|\d+$/.test(
        frase.clipKey,
      ),
      frase.clipKey,
    );
  }
}

// Las frases que dictó Salvador están tal cual.
const allLines = (Object.values(EXIGENTE_FRASES) as unknown as Record<
  GuiaId,
  Record<number, string[]>
>[]).flatMap((momento) =>
  GUIAS.flatMap((guia) =>
    [1, 2, 3].flatMap((nivel) => momento[guia][nivel] as string[]),
  ),
);
for (const [linea, donde] of [
  ["Calienta y haz ejercicio, puto obeso de mierda", "Marco nivel 3"],
  ["Puerco marrano", "Marco nivel 2"],
  ["Por eso estás como estás, cerdo", "Marco nivel 2"],
  ["Quieres verte bien pero no vales verga para entrenar", "Marco nivel 2"],
  [
    "Mírate, eres una puerca asquerosa, por eso no consigues novio y nadie te quiere coger por puerca",
    "Valeria nivel 3",
  ],
  ["¿Y así quieres estar bien? ¡Maldita aguada!", "Valeria nivel 3"],
] as const) {
  check(
    `guiaExigente: frase dictada presente (${donde}): "${linea.slice(0, 40)}…"`,
    allLines.some((l) => l.includes(linea)),
  );
}

// Los insultos suben de nivel: el nivel empieza en 1 y sube con
// cada frase que habla el guía (nivel 2 tras 3 frases, nivel 3 tras 6).
resetExigenteNivel();
check("guiaExigente: el nivel empieza en 1", exigenteNivelActual() === 1);
exigenteDescanso("marco");
exigenteDescanso("marco");
exigenteDescanso("marco");
check(
  "guiaExigente: tras 3 frases el nivel sube a 2",
  exigenteNivelActual() === 2,
);
exigenteDescanso("valeria");
exigenteDescanso("valeria");
exigenteDescanso("valeria");
check(
  "guiaExigente: tras 6 frases el nivel sube a 3",
  exigenteNivelActual() === 3,
);
check(
  "guiaExigente: la frase que se devuelve lleva su nivel",
  exigenteDescanso("marco").nivel === 3,
);
resetExigenteNivel();
check(
  "guiaExigente: al reiniciar vuelve a nivel 1",
  exigenteNivelActual() === 1,
);

// En mujeres (Valeria) los insultos son más fuertes: el nivel 3 de
// Valeria tiene la frase sexual y la de la aguada; el de Marco no.
const valeriaNivel3 = EXIGENTE_FRASES.descanso.valeria[3];
check(
  "guiaExigente: Valeria nivel 3 tiene la frase de la puerca asquerosa",
  valeriaNivel3.some((l) => l.includes("puerca asquerosa")),
);
check(
  "guiaExigente: Valeria nivel 3 tiene la de la maldita aguada",
  valeriaNivel3.some((l) => l.includes("Maldita aguada")),
);

// La presentación exigente es grosera desde el saludo.
for (const guia of GUIAS) {
  resetExigenteNivel();
  const pres = exigentePresentacion(guia);
  check(
    `guiaExigente: la presentación exigente (${guia}) nombra al guía exigente`,
    pres.text.includes(guia === "marco" ? "Marco exigente" : "Valeria exigente"),
  );
}
resetExigenteNivel();
for (let i = 0; i < 6; i++) exigentePresentacion("marco");
check(
  "guiaExigente: la presentación nivel 3 de Marco es la dictada",
  exigentePresentacion("marco").text.includes(
    "Calienta y haz ejercicio, puto obeso de mierda",
  ),
);
resetExigenteNivel();

// Las frases fijas del modo normal también tienen su texto y su llave.
check(
  "guiaExigente: el texto fijo del descanso normal no está vacío",
  NORMAL_DESCANSO_TEXT.length > 0,
);
check(
  "guiaExigente: el texto fijo del comienzo normal no está vacío",
  NORMAL_COMENZAMOS_TEXT.length > 0,
);

// Sin clips grabados todavía, los mapas devuelven null (la app lee
// en línea sin romperse).
check(
  "guiaFrasesClips: sin clip, devuelve null",
  guiaFraseClip("descanso|marco|1|0") === null,
);
check(
  "exerciseTtsClipsExigente: sin clip, devuelve null",
  exerciseTtsClipExigente("abdominales-bicicleta", "marco") === null,
);

// Los manifiestos de grabación coinciden con las frases: el
// exigente antepone una frase de técnica del guía que toca, y el de
// frases trae todas las frases (ni una más, ni una menos).
const normalManifest = JSON.parse(
  readScript("fixed-tts-texts.json"),
) as { exercises: { id: string; guia: GuiaId; file: string; text: string }[] };
const exigenteManifest = JSON.parse(
  readScript("fixed-tts-texts-exigente.json"),
) as { exercises: { id: string; guia: GuiaId; file: string; text: string }[] };
check(
  "manifiesto exigente: tiene las mismas entradas que el normal",
  exigenteManifest.exercises.length === normalManifest.exercises.length &&
    exigenteManifest.exercises.every(
      (e, i) =>
        e.id === normalManifest.exercises[i]?.id &&
        e.guia === normalManifest.exercises[i]?.guia,
    ),
  `${exigenteManifest.exercises.length} vs ${normalManifest.exercises.length}`,
);
check(
  "manifiesto exigente: cada texto antepone una frase de técnica de su guía",
  exigenteManifest.exercises.every((e) =>
    [1, 2, 3].some((nivel) =>
      (EXIGENTE_FRASES.tecnica[e.guia][nivel] as string[]).some((w) =>
        e.text.startsWith(`${w} `),
      ),
    ),
  ),
);
check(
  "manifiesto exigente: el archivo es el normal con -exigente",
  exigenteManifest.exercises.every(
    (e, i) =>
      e.file ===
      normalManifest.exercises[i]?.file.replace(/\.mp3$/, "-exigente.mp3"),
  ),
);
const frasesManifest = JSON.parse(
  readScript("fixed-frases-texts.json"),
) as { frases: { key: string; guia: GuiaId; file: string; text: string }[] };
const expectedFrases = new Set<string>();
for (const [momento, listas] of Object.entries(EXIGENTE_FRASES)) {
  for (const guia of GUIAS) {
    for (const nivel of [1, 2, 3]) {
      (listas[guia][nivel] as string[]).forEach((text, index) => {
        expectedFrases.add(`${momento}|${guia}|${nivel}|${index}|${text}`);
      });
    }
  }
}
const gotFrases = new Set(
  frasesManifest.frases
    .filter((f) => !f.key.startsWith("calentamiento-item"))
    .filter((f) => !f.key.includes("-normal|"))
    .map((f) => `${f.key}|${f.text}`),
);
check(
  "manifiesto de frases: trae todas las frases exigentes, ni una más ni una menos",
  expectedFrases.size === gotFrases.size &&
    [...expectedFrases].every((k) => gotFrases.has(k)),
  `esperadas ${expectedFrases.size}, en el manifiesto ${gotFrases.size}`,
);
check(
  "manifiesto de frases: cada llave coincide con su archivo",
  frasesManifest.frases.every((f) => {
    const [momento, guia, nivel, index] = f.key.split("|");
    const expected =
      momento === "calentamiento-item"
        ? `frase-calentamiento-item-${guia}-${index}.mp3`
        : momento.endsWith("-normal")
          ? `frase-${momento}-${guia}.mp3`
          : `frase-${momento}-${guia}-${nivel}-${index}.mp3`;
    return f.file === expected;
  }),
);
check(
  "manifiesto de frases: las frases fijas normales están (una por guía)",
  ["marco", "valeria"].every((guia) =>
    frasesManifest.frases.some(
      (f) =>
        f.key === `descanso-normal|${guia}|0|0` &&
        f.text === NORMAL_DESCANSO_TEXT,
    ),
  ) &&
    ["marco", "valeria"].every((guia) =>
      frasesManifest.frases.some(
        (f) =>
          f.key === `comenzamos-normal|${guia}|0|0` &&
          f.text === NORMAL_COMENZAMOS_TEXT,
      ),
    ),
);

// Enganche en la app.
const app = readSrc("App.tsx");
check(
  "App.tsx: la tarjeta del guía tiene el modo Exigente",
  app.includes("Exigente") && app.includes("setGuiaExigente"),
);
check(
  "App.tsx: el guía se presenta como exigente cuando el modo está prendido",
  app.includes('exigente ? " exigente" : ""'),
);
check(
  "App.tsx: la presentación exigente se escucha con su botón",
  app.includes("PresentacionButton") && app.includes("exigentePresentacion"),
);
check(
  "App.tsx: con el modo exigente, el ejercicio usa su clip exigente si existe",
  app.includes("exerciseTtsClipExigente"),
);
check(
  "App.tsx: el botón del guía aplica el tono exigente al tocar",
  app.includes("isGuiaExigente()") &&
    app.includes("exigenteTecnica(guia).text"),
);
const timer = readSrc("ExerciseTimer.tsx");
check(
  "ExerciseTimer: al terminar el descanso usa la frase exigente",
  timer.includes("exigenteDescanso(guia)"),
);
check(
  "ExerciseTimer: al empezar la serie usa la frase exigente",
  timer.includes("exigenteComenzamos(guia)"),
);
check(
  "ExerciseTimer: habla por partes con clip o en línea",
  timer.includes("speakGuiaParts") && timer.includes("guiaFraseClip"),
);
check(
  "ExerciseTimer: recibe el clip de la técnica",
  timer.includes("techniqueClip"),
);
const warmup = readSrc("WarmupView.tsx");
check(
  "WarmupView: al hablar usa la frase exigente del calentamiento",
  warmup.includes("exigenteCalentamiento(guia)"),
);
check(
  "WarmupView: habla por partes con clip o en línea",
  warmup.includes("speakGuiaParts") && warmup.includes("guiaFraseClip"),
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exit(1);

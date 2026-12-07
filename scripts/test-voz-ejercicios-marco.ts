// Prueba de la voz de los ejercicios de Marco y Valeria (cliente).
// Uso: npx tsx scripts/test-voz-ejercicios-marco.ts
// Pruebas puras, sin base de datos y sin llamar al servidor: el
// texto que se escucha vive en client/src/exerciseSpeech.ts y el
// catálogo y las guías se leen como texto (sus imports de mp3/mp4/
// gif solo los resuelve el plugin de medios de vite, no tsx).
// Verifica que los 103 ejercicios tienen vía de voz para Marco:
// 19 con clip grabado (suenan sin internet) y 84 leídos con la voz
// natural de Gemini (Fenrir), y que los 40 ejercicios de Mujeres
// tienen vía de voz para Valeria: 11 con clip grabado y 29 leídos con
// Gemini (Kore). En ambos casos, el texto hablado de cada ejercicio
// sin clip no está vacío y contiene sus pasos y su error común, el
// botón de Gemini solo aparece sin clip grabado, un solo audio suena
// a la vez (los clips cortan la lectura y la lectura corta los
// clips) y no hay ningún uso de la voz del teléfono
// (speechSynthesis), jamás.
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import {
  buildExerciseSpeechText,
  exerciseSpeechText,
} from "../client/src/exerciseSpeech.ts";
import { cleanSpeechText } from "../client/src/nutriologoVoice.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalog = readFileSync(path.join(root, "client/src/catalog.ts"), "utf8");
const guia = readFileSync(path.join(root, "client/src/guia.ts"), "utf8");
const app = readFileSync(path.join(root, "client/src/App.tsx"), "utf8");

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

/* ------------------------- Catálogo y guías ------------------------- */

// Recorta el bloque de cada ejercicio del catálogo general por su id.
function exerciseBlock(id: string): string | null {
  const start = catalog.indexOf(`    id: "${id}",`);
  if (start < 0) return null;
  const end = catalog.indexOf("\n  },", start);
  return catalog.slice(start, end < 0 ? undefined : end);
}

// Las cadenas entre comillas de un bloque (sin las comillas).
function quotedStrings(text: string): string[] {
  const out: string[] = [];
  const re = /"((?:[^"\\]|\\.)*)"/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) out.push(m[1]);
  return out;
}

function exerciseSpeechSource(id: string): {
  name: string;
  steps: string[];
  commonError: string;
} {
  const block = exerciseBlock(id)!;
  const stepsMatch = block.match(/steps: \[([\s\S]*?)\n    \],/);
  const steps = stepsMatch ? quotedStrings(stepsMatch[1]) : [];
  const errorMatch = block.match(/commonError: "((?:[^"\\]|\\.)*)"/);
  const nameMatch = block.match(/name: "((?:[^"\\]|\\.)*)"/);
  return {
    name: nameMatch?.[1] ?? id,
    steps,
    commonError: errorMatch?.[1] ?? "",
  };
}

// Los ids de los ejercicios de una guía (su mapa `ejercicios`).
function guiaExerciseIds(guiaName: "GUIA_MARCO" | "GUIA_VALERIA"): string[] {
  const start = guia.indexOf(`export const ${guiaName}`);
  const slice = guia.slice(start);
  const map = slice.match(/ejercicios: \{([^}]*)\}/);
  if (!map) return [];
  return [...map[1].matchAll(/"([a-z0-9-]+)":/g)].map((m) => m[1]);
}

const ids = [...catalog.matchAll(/^    id: "([^"]+)",$/gm)].map((m) => m[1]);
check("103 ejercicios en el catálogo", ids.length === 103, `son ${ids.length}`);
check("sin ids duplicados", new Set(ids).size === ids.length);

const marcoClips = guiaExerciseIds("GUIA_MARCO");
const valeriaClips = guiaExerciseIds("GUIA_VALERIA");
check(
  "Marco sigue con sus 19 clips grabados, sin tocar",
  marcoClips.length === 19,
  `son ${marcoClips.length}: ${marcoClips.join(", ")}`,
);
check(
  "Valeria sigue con sus 12 clips grabados, sin tocar",
  valeriaClips.length === 12,
  `son ${valeriaClips.length}`,
);

const sinClip = ids.filter((id) => !marcoClips.includes(id));
const esperados26 = [
  "sentadilla-frontal-pesa-rusa",
  "lagartijas-diamante",
  "lagartijas-abiertas",
  "fondos-sillas",
  "elevaciones-laterales",
  "plancha-lateral",
  "sentadilla-bulgara",
  "peso-muerto-una-pierna",
  "jump-rebote",
  "jump-jacks",
  "jump-sentadilla",
  "jump-sprint",
  "jump-rodillas",
  "jump-tijeras",
  "pilates-cien",
  "pilates-rollup",
  "pilates-crisscross",
  "pilates-plancha",
  "pilates-puente",
  "pilates-plancha-lateral",
  "spinning-sentado",
  "spinning-depie",
  "spinning-sprint",
  "spinning-recuperacion",
  "spinning-intervalos",
  "spinning-cadencia",
  "press-banca-barra",
  "press-banca-inclinado-barra",
  "aperturas-inclinadas-mancuernas",
  "aperturas-maquina-pec-deck",
  "flexiones-declinadas",
  "flexiones-pica",
  "dominada-supina-chin-up",
  "jalon-pecho-polea",
  "remo-sentado-polea",
  "remo-renegado-mancuernas",
  "press-hombros-barra",
  "press-arnold-mancuernas",
  "elevaciones-laterales-polea",
  "curl-biceps-barra",
  "curl-martillo-mancuernas",
  "extension-triceps-mancuerna",
  "jalon-triceps-polea-cuerda",
  "extension-triceps-tumbado-barra",
  "patada-triceps-mancuerna",
  "fondos-paralelas",
  "apertura-inversa-mancuernas",
  "peso-muerto-rumano-barra",
  "sentadilla-frontal-barra",
  "zancadas-barra",
  "zancada-inversa",
  "zancada-lateral",
  "zancada-reverencia",
  "sentadilla-sumo-mancuerna",
  "sentadilla-mancuernas",
  "step-up-cajon",
  "prensa-piernas-maquina",
  "extension-piernas-maquina",
  "curl-femoral-maquina",
  "elevacion-pantorrillas-sentado-maquina",
  "puente-gluteo-una-pierna",
  "patada-gluteo-polea",
  "caminata-lateral-banda",
  "patada-burro",
  "sentadilla-pared",
  "abdominales-bicicleta",
  "crunch-inverso",
  "abdominales-en-v",
  "giros-rusos",
  "elevacion-piernas-colgado",
  "elevacion-rodillas-colgado-banda",
  "elevacion-rodillas-colgado-giro",
  "plancha-toque-hombro",
  "dead-bug",
  "bird-dog",
  "burpee",
  "salto-tijera",
  "rodillas-altas",
  "sentadilla-salto",
  "zancada-salto",
  "escaladores",
  "columpio-kettlebell",
  "caminata-granjero",
  "thruster-mancuernas",
];
check(
  "84 ejercicios de Marco sin clip grabado (103 − 19)",
  sinClip.length === 84,
  `son ${sinClip.length}`,
);
check(
  "los 84 sin clip son los esperados",
  esperados26.length === sinClip.length &&
    esperados26.every((id) => sinClip.includes(id)),
  `faltan: ${esperados26.filter((id) => !sinClip.includes(id)).join(", ")}; sobran: ${sinClip.filter((id) => !esperados26.includes(id)).join(", ")}`,
);
check(
  "19 con clip + 84 con Gemini cubren los 103 ejercicios de Marco",
  new Set([...marcoClips, ...sinClip]).size === 103,
);

/* ------------------------- Texto que se escucha ------------------------- */

for (const id of esperados26) {
  const src = exerciseSpeechSource(id);
  const crudo = buildExerciseSpeechText(src);
  const hablado = exerciseSpeechText(src);
  check(
    `${id}: el texto hablado no está vacío`,
    hablado.length > 0,
    `crudo=${JSON.stringify(crudo.slice(0, 60))}`,
  );
  check(
    `${id}: el texto hablado empieza por el nombre del ejercicio`,
    hablado.startsWith(cleanSpeechText(src.name)),
  );
  const pasosOk =
    src.steps.length > 0 &&
    src.steps.every((step) => hablado.includes(cleanSpeechText(step)));
  check(
    `${id}: el texto hablado contiene todos sus pasos (${src.steps.length})`,
    pasosOk,
  );
  check(
    `${id}: el texto hablado contiene su error común`,
    src.commonError.length > 0 &&
      hablado.includes(cleanSpeechText(`Error común: ${src.commonError}`)),
  );
}

// El texto hablado es el mismo que se lee en pantalla: nombre, pasos
// y error común, sin añadir ni quitar nada.
check(
  "el texto crudo es nombre + pasos + error común, en ese orden",
  (() => {
    const src = exerciseSpeechSource("lagartijas-diamante");
    const lines = buildExerciseSpeechText(src).split("\n");
    return (
      lines[0] === src.name &&
      lines.slice(1, -1).join("\n") === src.steps.join("\n") &&
      lines[lines.length - 1] === `Error común: ${src.commonError}`
    );
  })(),
);

/* ------------------------- Mujeres / Valeria ------------------------- */

// Los ejercicios de la sección Mujeres son las claves de WOMEN_VIDEOS
// (40, no 13: el encargo decía 13, pero el catálogo trae 40 —
// superman, zancadas, abdominales y flexiones también están, más la
// sentadilla frontal con pesa rusa de 2026-12-06). Sus
// pasos y su error común son los del catálogo general: womenExercise
// solo cambia el video, el GIF y el crédito.
const womenSection = catalog.slice(catalog.indexOf("export const WOMEN_VIDEOS"));
const womenIds = [
  ...womenSection.matchAll(/^  "?([a-z0-9-]+)"?: \{/gm),
].map((m) => m[1]);
check("40 ejercicios en Mujeres", womenIds.length === 40, `son ${womenIds.length}`);
check(
  "todos los ejercicios de Mujeres están en el catálogo general",
  womenIds.every((id) => ids.includes(id)),
);

const mujeresSinClip = womenIds.filter((id) => !valeriaClips.includes(id));
const esperados7 = [
  "sentadilla-frontal-pesa-rusa",
  "puente-gluteo",
  "elevaciones-laterales",
  "hip-thrust",
  "plancha-lateral",
  "sentadilla-bulgara",
  "peso-muerto-una-pierna",
  "aperturas-inclinadas-mancuernas",
  "flexiones-declinadas",
  "jalon-pecho-polea",
  "apertura-inversa-mancuernas",
  "zancada-inversa",
  "zancada-lateral",
  "zancada-reverencia",
  "sentadilla-sumo-mancuerna",
  "sentadilla-mancuernas",
  "step-up-cajon",
  "puente-gluteo-una-pierna",
  "patada-gluteo-polea",
  "caminata-lateral-banda",
  "patada-burro",
  "abdominales-bicicleta",
  "abdominales-en-v",
  "bird-dog",
  "crunch-inverso",
  "dead-bug",
  "escaladores",
  "giros-rusos",
  "plancha-toque-hombro",
];
check(
  "11 ejercicios de Mujeres con clip grabado de Valeria (40 − 29)",
  womenIds.length - mujeresSinClip.length === 11,
  `son ${womenIds.length - mujeresSinClip.length}`,
);
check(
  "29 ejercicios de Mujeres sin clip de Valeria",
  mujeresSinClip.length === 29,
  `son ${mujeresSinClip.length}: ${mujeresSinClip.join(", ")}`,
);
check(
  "los 29 sin clip de Valeria son los esperados",
  esperados7.length === mujeresSinClip.length &&
    esperados7.every((id) => mujeresSinClip.includes(id)),
  `faltan: ${esperados7.filter((id) => !mujeresSinClip.includes(id)).join(", ")}; sobran: ${mujeresSinClip.filter((id) => !esperados7.includes(id)).join(", ")}`,
);
check(
  "11 con clip + 29 con Gemini cubren los 40 ejercicios de Mujeres",
  new Set([
    ...womenIds.filter((id) => valeriaClips.includes(id)),
    ...mujeresSinClip,
  ]).size === 40,
);

for (const id of esperados7) {
  const src = exerciseSpeechSource(id);
  const hablado = exerciseSpeechText(src);
  check(
    `Mujeres ${id}: el texto hablado no está vacío`,
    hablado.length > 0,
  );
  check(
    `Mujeres ${id}: el texto hablado empieza por el nombre del ejercicio`,
    hablado.startsWith(cleanSpeechText(src.name)),
  );
  check(
    `Mujeres ${id}: el texto hablado contiene todos sus pasos (${src.steps.length})`,
    src.steps.length > 0 &&
      src.steps.every((step) => hablado.includes(cleanSpeechText(step))),
  );
  check(
    `Mujeres ${id}: el texto hablado contiene su error común`,
    src.commonError.length > 0 &&
      hablado.includes(cleanSpeechText(`Error común: ${src.commonError}`)),
  );
}
check(
  "MujeresView pasa el token de sesión a sus ejercicios",
  app.includes('<ExerciseRow key={e.id} exercise={e} guia="valeria" token={token} />'),
);

/* ------------------------- Cableado en App.tsx ------------------------- */

check(
  "existe el botón Gemini para ejercicios sin clip",
  app.includes("function GeminiGuideAudioButton"),
);
check(
  "el botón Gemini se muestra cuando el guía no tiene clip grabado (Marco o Valeria)",
  /const geminiText = !guideClip/.test(app) &&
    app.includes("<GeminiGuideAudioButton"),
);
check(
  "el botón Gemini también se muestra para Valeria sin clip",
  app.includes("guia={guia}") &&
    /<GeminiGuideAudioButton[\s\S]*?guia=\{guia\}/.test(app),
);
check(
  "el botón Gemini usa la misma etiqueta que el de los clips grabados",
  app.includes(
    'label={`${uiText(lang, "escucharGuia")}: ${guide.nombre}`}',
  ),
);
check(
  "el botón Gemini avisa que necesita internet junto al botón",
  app.includes("Necesita internet"),
);
check(
  "al fallar la voz se avisa 'Sin internet no hay voz'",
  app.includes("Sin internet no hay voz"),
);
check(
  "el botón Gemini lee con la voz del guía que corresponda (Marco=Fenrir, Valeria=Kore)",
  app.includes('speakGeminiText(text, guia, token') &&
    app.includes('guia: "marco" | "valeria"'),
);
check(
  "al dar play a un clip grabado se corta la lectura Gemini",
  /function playExclusive[\s\S]*?stopGeminiVoice\(\)/.test(app),
);
check(
  "al empezar una lectura Gemini se corta el clip grabado",
  app.includes("stopExclusiveAudio();") &&
    /function stopExclusiveAudio[\s\S]*?activeAudio\.pause\(\)/.test(app),
);
check(
  "el segundo toque del botón Gemini para la lectura",
  /if \(speaking\) \{\s*\/\/ Segundo toque: parar la lectura/.test(app),
);
check(
  "ExerciseDetail recibe el token de sesión",
  /function ExerciseDetail\(\{[\s\S]*?token,/.test(app) &&
    app.includes("token?: string;"),
);
check(
  "ExerciseRow pasa el token a ExerciseDetail",
  /<ExerciseDetail[\s\S]*?token=\{token\}/.test(app),
);
for (const view of [
  "CasaView",
  "DisciplineView",
  "MetasView",
  "HoyView",
  "RutinaView",
  "EjerciciosView",
]) {
  check(
    `${view} recibe el token de sesión`,
    new RegExp(`${view}[\\s\\S]{0,1500}token\\?: string`).test(app) ||
      new RegExp(`<${view}[\\s\\S]{0,1500}token=\\{session\\.token\\}`).test(app),
  );
}
check(
  "el token llega desde la sesión a las vistas de ejercicios",
  (app.match(/token=\{session\.token\}/g) ?? []).length >= 6,
  `apariciones: ${(app.match(/token=\{session\.token\}/g) ?? []).length}`,
);

/* ------------------------- Sin voz del teléfono ------------------------- */

// Uso real de la API de voz del teléfono (las menciones en comentarios
// que recuerdan que se quitó no cuentan).
const usosTelefono = [
  "speechSynthesis.speak",
  "speechSynthesis.cancel",
  "speechSynthesis.getVoices",
  "window.speechSynthesis",
  "new SpeechSynthesisUtterance",
];
const clientSrc = path.join(root, "client/src");
const archivos = readdirSync(clientSrc).filter((f) => /\.(ts|tsx)$/.test(f));
let usoEncontrado = "";
for (const f of archivos) {
  const texto = readFileSync(path.join(clientSrc, f), "utf8");
  for (const uso of usosTelefono) {
    if (texto.includes(uso)) usoEncontrado = `${f}: ${uso}`;
  }
}
check(
  "ningún archivo del cliente usa la voz del teléfono",
  usoEncontrado === "",
  usoEncontrado,
);
check(
  "geminiVoice.ts no importa ni menciona la voz del teléfono como uso",
  !readFileSync(path.join(clientSrc, "geminiVoice.ts"), "utf8").includes(
    "speechSynthesis.",
  ),
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exit(1);

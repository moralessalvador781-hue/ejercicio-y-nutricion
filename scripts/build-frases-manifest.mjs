// Arma el manifiesto de las FRASES del guía (Marco y Valeria):
// los avisos groseros del modo exigente, la presentación exigente,
// los estiramientos del calentamiento y las frases fijas del modo
// normal. Todo lo que el guía dice y se repite, grabado para sonar
// también sin internet.
//
// Uso: npx tsx scripts/build-frases-manifest.mjs
// Lee las frases de client/src/guiaExigente.ts (EXIGENTE_FRASES,
// una sola fuente de verdad) y los estiramientos de
// client/src/warmup.ts (ALL_WARMUP_STRETCHES), y escribe
// scripts/fixed-frases-texts.json. Lo genera
// scripts/gen-fixed-tts-direct.mjs con --manifest y --kind frase.
//
// Cada entrada: {key, guia, file, text}. La llave es
// "<momento>|<guia>|<nivel>|<índice>" (los estiramientos usan el id
// como índice). El archivo es "frase-<momento>-<guia>-<nivel>-
// <índice>.mp3" (los estiramientos: "frase-calentamiento-item-
// <guia>-<id>.mp3"). Si una entrada pasara de 2000 caracteres
// (límite del TTS), el script falla en voz alta.
import { writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  EXIGENTE_FRASES,
  NORMAL_COMENZAMOS_TEXT,
  NORMAL_DESCANSO_TEXT,
} from "../client/src/guiaExigente.ts";
import { ALL_WARMUP_STRETCHES } from "../client/src/warmup.ts";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outPath = join(repoRoot, "scripts", "fixed-frases-texts.json");

const TTS_MAX_CHARS = 2000;
const GUIAS = ["marco", "valeria"];
const MOMENTOS = [
  "descanso",
  "comenzamos",
  "calentamiento",
  "tecnica",
  "presentacion",
];

const frases = [];
const add = (key, guia, file, text) => {
  if (text.length > TTS_MAX_CHARS) {
    throw new Error(
      `Frase demasiado larga (${text.length} caracteres, máx. ${TTS_MAX_CHARS}): ${key}`,
    );
  }
  frases.push({ key, guia, file, text });
};

// Avisos exigentes: todos los niveles y todas las frases.
for (const momento of MOMENTOS) {
  for (const guia of GUIAS) {
    for (const nivel of [1, 2, 3]) {
      EXIGENTE_FRASES[momento][guia][nivel].forEach((text, index) => {
        add(
          `${momento}|${guia}|${nivel}|${index}`,
          guia,
          `frase-${momento}-${guia}-${nivel}-${index}.mp3`,
          text,
        );
      });
    }
  }
}

// Frases fijas del modo normal (una por guía: la voz cambia).
for (const guia of GUIAS) {
  add(
    `descanso-normal|${guia}|0|0`,
    guia,
    `frase-descanso-normal-${guia}.mp3`,
    NORMAL_DESCANSO_TEXT,
  );
  add(
    `comenzamos-normal|${guia}|0|0`,
    guia,
    `frase-comenzamos-normal-${guia}.mp3`,
    NORMAL_COMENZAMOS_TEXT,
  );
}

// Estiramientos del calentamiento: nombre + pasos (lo mismo que se
// lee en pantalla). Una por guía y por estiramiento.
for (const guia of GUIAS) {
  for (const stretch of ALL_WARMUP_STRETCHES) {
    const text = [stretch.name, ...stretch.steps].join("\n");
    add(
      `calentamiento-item|${guia}|0|${stretch.id}`,
      guia,
      `frase-calentamiento-item-${guia}-${stretch.id}.mp3`,
      text,
    );
  }
}

writeFileSync(
  outPath,
  `${JSON.stringify(
    {
      version: 1,
      note: "Manifiesto de frases del guía, generado por scripts/build-frases-manifest.mjs desde client/src/guiaExigente.ts y client/src/warmup.ts. Lo genera scripts/gen-fixed-tts-direct.mjs con --manifest y --kind frase.",
      frases,
    },
    null,
    2,
  )}\n`,
);
console.log(`Manifiesto de frases: ${frases.length} entradas -> ${outPath}`);

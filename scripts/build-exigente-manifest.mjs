// Arma el manifiesto de las voces fijas EXIGENTES (Marco exigente /
// Valeria exigente): la técnica de cada ejercicio leída en vivo con
// el tono grosero y sarcástico, grabada para sonar también sin
// internet.
//
// Uso: npx tsx scripts/build-exigente-manifest.mjs
// Lee scripts/fixed-tts-texts.json (los textos normales) y escribe
// scripts/fixed-tts-texts-exigente.json con las mismas entradas,
// pero con el texto = una frase de técnica exigente + el texto
// normal, y el archivo = <id>-<guia>-exigente.mp3.
//
// La frase exigente rota por índice (determinista): cada ejercicio
// tiene siempre la misma frase, y los 3 niveles y las frases de
// cada nivel se reparten por todo el catálogo, con la forma que le
// toca a su guía (Marco o Valeria). Las frases viven en
// client/src/guiaExigente.ts (EXIGENTE_FRASES.tecnica), una sola
// fuente de verdad. Si una entrada pasara de 2000 caracteres
// (límite del TTS), el script falla en voz alta en vez de escribir
// un manifiesto roto.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { EXIGENTE_FRASES } from "../client/src/guiaExigente.ts";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const normalPath = join(repoRoot, "scripts", "fixed-tts-texts.json");
const outPath = join(repoRoot, "scripts", "fixed-tts-texts-exigente.json");

const TTS_MAX_CHARS = 2000;

const normal = JSON.parse(readFileSync(normalPath, "utf8"));
const exercises = normal.exercises.map((e, i) => {
  const nivel = (i % 3) + 1;
  const lines = EXIGENTE_FRASES.tecnica[e.guia][nivel];
  const wrapper = lines[i % lines.length];
  const text = `${wrapper} ${e.text}`;
  if (text.length > TTS_MAX_CHARS) {
    throw new Error(
      `Texto exigente demasiado largo (${text.length} caracteres, máx. ${TTS_MAX_CHARS}): ${e.id}|${e.guia}`,
    );
  }
  return {
    id: e.id,
    guia: e.guia,
    file: e.file.replace(/\.mp3$/, "-exigente.mp3"),
    text,
  };
});

writeFileSync(
  outPath,
  `${JSON.stringify(
    {
      version: normal.version ?? 1,
      note: "Manifiesto exigente, generado por scripts/build-exigente-manifest.mjs desde fixed-tts-texts.json: misma técnica, con una frase grosera y sarcástica al inicio (rota por nivel y por guía). Lo genera scripts/gen-fixed-tts-direct.mjs con --manifest y --kind exigente.",
      exercises,
    },
    null,
    2,
  )}\n`,
);
console.log(`Manifiesto exigente: ${exercises.length} entradas -> ${outPath}`);

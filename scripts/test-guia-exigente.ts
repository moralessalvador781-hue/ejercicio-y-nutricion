// Prueba del modo exigente del guía (Marco exigente / Valeria exigente).
// Uso: npx tsx scripts/test-guia-exigente.ts
// Importa guiaExigente.ts directo (no trae imports de medios de vite,
// así que tsx lo resuelve). Verifica que las frases groseras y burlonas
// existen para cada momento (descanso, cuenta regresiva, calentamiento
// y técnica) y que el modo está enganchado en la tarjeta del guía, en
// el temporizador y en el calentamiento.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import {
  exigenteCalentamiento,
  exigenteComenzamos,
  exigenteDescanso,
  exigenteTecnica,
} from "../client/src/guiaExigente.js";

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

// Las frases existen y son groseras y burlonas, sobre el esfuerzo.
for (const [fn, label] of [
  [exigenteDescanso, "descanso"],
  [exigenteComenzamos, "cuenta regresiva"],
  [exigenteCalentamiento, "calentamiento"],
  [exigenteTecnica, "técnica"],
] as const) {
  const line = fn();
  check(
    `guiaExigente: frase de ${label} no vacía`,
    typeof line === "string" && line.trim().length > 0,
  );
}
check(
  "guiaExigente: el descanso burla al flojo",
  /flojo|tortuga|llorar|spa/i.test(
    readSrc("guiaExigente.ts").match(
      /const DESCANSO_LINES = \[([\s\S]*?)\];/,
    )?.[1] ?? "",
  ),
);
check(
  "guiaExigente: el tono es sarcástico y con sátira",
  /¡Qué sorpresa!|¡Bravo!|pobrecito|Todo un atleta/i.test(
    readSrc("guiaExigente.ts"),
  ),
);
check(
  "guiaExigente: al comenzar empuja sin excusas",
  /comenzamos|vamos/i.test(exigenteComenzamos()),
);
// Variedad: dos llamadas seguidas no siempre repiten la misma frase
// (hay varias frases por momento).
const seen = new Set<string>();
for (let i = 0; i < 20; i++) seen.add(exigenteDescanso());
check(
  "guiaExigente: hay varias frases de descanso, no una sola",
  seen.size > 1,
  `solo salió 1 frase en 20 intentos`,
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
const timer = readSrc("ExerciseTimer.tsx");
check(
  "ExerciseTimer: al terminar el descanso usa la frase exigente",
  timer.includes("exigenteDescanso()"),
);
check(
  "ExerciseTimer: al empezar la serie usa la frase exigente",
  timer.includes("exigenteComenzamos()"),
);
const warmup = readSrc("WarmupView.tsx");
check(
  "WarmupView: al hablar usa la frase exigente del calentamiento",
  warmup.includes("exigenteCalentamiento()"),
);
check(
  "App.tsx: con el modo exigente, el ejercicio siempre se lee en vivo",
  app.includes("!exigente && !guideClip") &&
    app.includes("exigente ? ("),
);
check(
  "App.tsx: el botón del guía aplica el tono exigente al tocar",
  app.includes("isGuiaExigente()") &&
    app.includes("exigenteTecnica()} ${text}"),
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exit(1);

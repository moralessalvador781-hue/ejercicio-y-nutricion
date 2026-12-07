// Prueba del calentamiento de 5 minutos.
// Uso: npx tsx scripts/test-warmup.ts
// Importa warmup.ts directo (no trae imports de medios de vite, así
// que tsx lo resuelve). Verifica que la suma da 5 min exactos para
// cualquier combinación de grupos, que cada grupo de la rutina tiene
// sus estiramientos, y que ningún estiramiento se queda sin técnica
// ni duración. Las comprobaciones de la vista y del enganche en App.tsx
// son estructurales por texto, como en test-videos-ejercicios.ts.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import {
  ALL_WARMUP_STRETCHES,
  GENERAL_OPENER,
  WARMUP_GENERAL_SECONDS,
  WARMUP_TOTAL_SECONDS,
  buildWarmup,
  stretchesOfGroup,
  uniqueGroups,
  warmupItemLabel,
  type MuscleGroup,
} from "../client/src/warmup.js";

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

const ALL_GROUPS: MuscleGroup[] = [
  "Piernas",
  "Glúteos",
  "Pecho",
  "Espalda",
  "Hombros",
  "Brazos",
  "Abdomen",
];

// El catálogo: 2 estiramientos por grupo + el general de inicio + 4
// rellenos generales, todos con técnica y duración.
check("7 grupos musculares", ALL_GROUPS.length === 7);
for (const g of ALL_GROUPS) {
  const list = stretchesOfGroup(g);
  check(`${g}: tiene 2 estiramientos`, list.length === 2, `son ${list.length}`);
}
check(
  "19 estiramientos en total (1 general + 14 de grupos + 4 rellenos)",
  ALL_WARMUP_STRETCHES.length === 19,
  `son ${ALL_WARMUP_STRETCHES.length}`,
);
const ids = ALL_WARMUP_STRETCHES.map((s) => s.id);
check("sin ids duplicados", new Set(ids).size === ids.length);
for (const s of ALL_WARMUP_STRETCHES) {
  check(
    `${s.id}: tiene técnica escrita`,
    s.steps.length >= 3 && s.steps.every((st) => st.trim().length > 0),
  );
  check(`${s.id}: dice a qué sirve`, s.serves.trim().length > 0);
  check(`${s.id}: nombre en palabras sencillas`, s.name.trim().length > 0);
}
check(
  "el general de inicio dura 1 min",
  WARMUP_GENERAL_SECONDS === 60,
);
check("el total son 5 min exactos (300 s)", WARMUP_TOTAL_SECONDS === 300);

// La suma da 5 min para cualquier combinación de grupos de la rutina.
const combos: MuscleGroup[][] = [
  [],
  ["Piernas"],
  ["Pecho", "Espalda"],
  ["Piernas", "Glúteos", "Abdomen"],
  ["Piernas", "Pecho", "Espalda", "Hombros"],
  ["Piernas", "Glúteos", "Pecho", "Espalda", "Hombros"],
  ["Piernas", "Glúteos", "Pecho", "Espalda", "Hombros", "Brazos"],
  ALL_GROUPS,
  // Grupos repetidos (una rutina puede traer varios ejercicios del
  // mismo grupo): no se duplican los estiramientos.
  ["Piernas", "Piernas", "Pecho", "Pecho", "Pecho"],
];
for (const combo of combos) {
  const plan = buildWarmup(combo);
  const sum = plan.items.reduce((acc, it) => acc + it.seconds, 0);
  const label = combo.length === 0 ? "(sin grupos)" : combo.join("+");
  check(
    `suma 300 s con ${label}`,
    plan.totalSeconds === 300 && sum === 300,
    `suma ${sum}`,
  );
  check(
    `cada pieza dura más de 0 s con ${label}`,
    plan.items.every((it) => it.seconds > 0),
  );
  check(
    `cada pieza tiene técnica con ${label}`,
    plan.items.every((it) => it.stretch.steps.length > 0),
  );
  check(
    `abre con la marcha en el sitio con ${label}`,
    plan.items[0]!.stretch.id === GENERAL_OPENER.id &&
      plan.items[0]!.seconds === 60,
  );
  // Cada grupo de la rutina tiene sus estiramientos.
  for (const g of uniqueGroups(combo)) {
    check(
      `cubre el grupo ${g} con ${label}`,
      plan.items.some((it) => it.stretch.group === g),
    );
  }
  // Sin estiramientos repetidos en el mismo plan.
  const planIds = plan.items.map((it) => it.stretch.id);
  check(
    `sin estiramientos repetidos con ${label}`,
    new Set(planIds).size === planIds.length,
  );
  // "Por lado" reparte en mitades enteras (30 s, 25 s, 20 s, 15 s…).
  check(
    `etiquetas "por lado" enteras con ${label}`,
    plan.items.every((it) => {
      if (it.stretch.sides !== 2) return true;
      const labelText = warmupItemLabel(it);
      return /^\d+ s por lado$/.test(labelText);
    }),
  );
}

// La vista: aviso honesto, botón de saltar y temporizador reutilizado.
const srcDir = path.dirname(fileURLToPath(import.meta.url));
const warmupView = readFileSync(
  path.resolve(srcDir, "../client/src/WarmupView.tsx"),
  "utf8",
);
check(
  "WarmupView: botón Saltar calentamiento",
  warmupView.includes("Saltar calentamiento"),
);
check(
  "WarmupView: aviso honesto sin promesas médicas",
  warmupView.includes("El calentamiento prepara tus músculos para la rutina"),
);
check(
  "WarmupView: no promete evitar lesiones ni curar",
  !/evita(r|rá)? lesiones|previene lesiones|cura/i.test(
    // Sin comentarios: el comentario del encabezado explica justo que
    // NO se promete eso.
    warmupView.replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, ""),
  ),
);
check(
  "WarmupView: reutiliza ExerciseTimer",
  warmupView.includes("ExerciseTimer"),
);
check(
  "WarmupView: un solo recuadro, un estiramiento a la vez",
  warmupView.includes("de {plan.items.length}") &&
    warmupView.includes("const [index, setIndex]"),
);
check(
  "WarmupView: al terminar el temporizador cambia solo al siguiente",
  warmupView.includes("onComplete={handleComplete}"),
);
check(
  "WarmupView: el guía lee las indicaciones en automático",
  warmupView.includes("speakGeminiText(warmupSpeechText"),
);
check(
  "WarmupView: botón para empezar el calentamiento",
  warmupView.includes("Iniciar calentamiento"),
);
check(
  "WarmupView: al terminar todo avisa que el calentamiento está listo",
  warmupView.includes("¡Calentamiento listo!"),
);
check(
  "WarmupView: muestra a qué sirve cada estiramiento",
  warmupView.includes("stretch.serves"),
);

// El enganche en App.tsx: antes de los ejercicios en MI RUTINA, en
// EN CASA, en la BIBLIOTECA (Ejercicios) y en MUJERES; el temporizador
// vive en su propio módulo y App lo importa.
const app = readFileSync(
  path.resolve(srcDir, "../client/src/App.tsx"),
  "utf8",
);
check("App.tsx: importa WarmupView", app.includes('from "./WarmupView"'));
check(
  "App.tsx: importa ExerciseTimer de su módulo",
  app.includes('from "./ExerciseTimer"'),
);
check(
  "App.tsx: RoutineDayBlock muestra el calentamiento antes de los ejercicios",
  /<WarmupView\s+groups=\{day\.exercises\.map\(\(re\) => re\.exercise\.group\)\}\s+token=\{token\}\s+guia=\{[^}]+\}/.test(
    app,
  ),
);
check(
  "App.tsx: CasaView muestra el calentamiento",
  app.includes("<WarmupView groups={home.map((e) => e.group)} token={token} />"),
);
check(
  "App.tsx: EjerciciosView (Hombres) muestra el calentamiento",
  /<WarmupView\s+groups=\{EXERCISES\.filter\(\(e\) => !e\.discipline\)\.map\(\(e\) => e\.group\)\}\s+token=\{token\}/.test(
    app,
  ),
);
check(
  "App.tsx: MujeresView muestra el calentamiento",
  /<WarmupView\s+groups=\{women\.map\(\(e\) => e\.group\)\}\s+token=\{token\}\s+guia="valeria"/.test(
    app,
  ),
);
const exerciseTimer = readFileSync(
  path.resolve(srcDir, "../client/src/ExerciseTimer.tsx"),
  "utf8",
);
check(
  "ExerciseTimer.tsx: exporta ExerciseTimer",
  exerciseTimer.includes("export function ExerciseTimer("),
);
check(
  "ExerciseTimer.tsx: avisa al terminar (onComplete)",
  exerciseTimer.includes("onComplete"),
);
check(
  "ExerciseTimer.tsx: arranca solo al aparecer (autoStart)",
  exerciseTimer.includes("autoStart"),
);
check(
  "ExerciseTimer.tsx: descanso de máximo 3 minutos entre series",
  exerciseTimer.includes("MAX_REST_SECONDS = 180"),
);
check(
  "ExerciseTimer.tsx: al terminar el descanso el guía avisa",
  exerciseTimer.includes("Terminó el descanso, siguiente ejercicio."),
);
check(
  "ExerciseTimer.tsx: el guía lee la técnica antes de la siguiente serie",
  exerciseTimer.includes("techniqueText"),
);
check(
  "ExerciseTimer.tsx: cuenta regresiva de 5 segundos antes de la siguiente serie",
  exerciseTimer.includes("COUNTDOWN_SECONDS = 5") &&
    exerciseTimer.includes("Cuenta regresiva"),
);
check(
  "ExerciseTimer.tsx: campana tipo box al empezar la siguiente serie",
  exerciseTimer.includes("ringBell") &&
    exerciseTimer.includes("Campana tipo box"),
);
check(
  "ExerciseTimer.tsx: al empezar la serie el guía dice que comenzamos",
  exerciseTimer.includes("¿Listo? Comenzamos."),
);
check(
  "App.tsx: ya no define ExerciseTimer en línea",
  !/function ExerciseTimer\(/.test(app),
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exit(1);

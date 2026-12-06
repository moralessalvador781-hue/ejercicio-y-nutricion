// Prueba del nivel Principiante / Moderado / Experto.
// Uso: npx tsx scripts/test-nivel.ts
// Sin base de datos. Tres partes:
//   A. La tabla de niveles (client/src/levels.ts) y el guardado local
//      (client/src/offline.ts): el nivel se guarda y se lee, y sin
//      nivel guardado el defecto es Moderado.
//   B. La rutina real (client/src/catalog.ts): cada nivel cambia
//      series/repeticiones/descanso y el temporizador sigue a la
//      prescripción. El catálogo no se puede importar directo con tsx
//      (sus imports de mp4/gif solo los resuelve el plugin de medios
//      de vite), así que se empaqueta con esbuild en /tmp y se corre
//      el paquete.
//   C. Chequeo por texto: el selector vive en MI RUTINA, el nivel se
//      ve en Progreso y el aviso de elegirlo está en la evaluación;
//      el nivel ya existe en profiles, así que no hace falta migración.
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "esbuild";
import {
  LEVELS,
  LEVEL_DESCRIPTIONS,
  LEVEL_LABELS,
  levelPrescription,
  normalizeLevel,
  isValidLevel,
} from "../client/src/levels.ts";
import {
  applySaveProfile,
  normalizeStoredProfile,
  profileToSaveArgs,
  type LocalProfile,
  type LocalState,
  type SaveProfileArgs,
} from "../client/src/offline.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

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

/* ---------------- A. Niveles: nombres, frases y defecto ---------------- */

check("hay tres niveles", LEVELS.length === 3);
check(
  "los nombres que ve la persona son Principiante / Moderado / Experto",
  LEVEL_LABELS.principiante === "Principiante" &&
    LEVEL_LABELS.intermedio === "Moderado" &&
    LEVEL_LABELS.avanzado === "Experto",
);
check(
  "Principiante se explica en sencillo",
  LEVEL_DESCRIPTIONS.principiante ===
    "Estoy empezando o llevo tiempo sin entrenar",
);
check(
  "Moderado y Experto también tienen su frase",
  LEVEL_DESCRIPTIONS.intermedio.length > 0 &&
    LEVEL_DESCRIPTIONS.avanzado.length > 0,
);
check("sin nivel guardado el defecto es Moderado", normalizeLevel(undefined) === "intermedio");
check("null también cae en Moderado", normalizeLevel(null) === "intermedio");
check("un valor inventado cae en Moderado", normalizeLevel("experto") === "intermedio");
check(
  "los tres valores guardados pasan tal cual",
  normalizeLevel("principiante") === "principiante" &&
    normalizeLevel("intermedio") === "intermedio" &&
    normalizeLevel("avanzado") === "avanzado",
);
check(
  "«Moderado» no es un valor guardado, solo el nombre que se ve",
  !isValidLevel("moderado") && isValidLevel("intermedio"),
);

/* ------------- A2. La tabla: Moderado es lo estándar de hoy ------------- */
// Lo estándar de hoy (intermedio) son estas cadenas exactas, que ya
// producía prescription() antes del cambio: si alguna cambia, el
// estándar cambió y hay que avisar.
const ESTANDAR: Record<string, string> = {
  mantenerse: "3 series × 10–12 repeticiones · 60–90 s de descanso",
  bajar_grasa: "3 series × 12–15 repeticiones · 45 s de descanso",
  fuerza_slot0: "4 series × 6–8 repeticiones · 60–90 s de descanso",
  fuerza_slot1: "4 series × 8–12 repeticiones · 60–90 s de descanso",
};
function fmt(pr: { series: number; reps: string; rest: string }): string {
  return `${pr.series} series × ${pr.reps} · ${pr.rest}`;
}
check(
  "Moderado, mantenerse: lo estándar de hoy",
  fmt(levelPrescription("mantenerse", "intermedio", 1)) === ESTANDAR.mantenerse,
);
check(
  "Moderado, bajar grasa: lo estándar de hoy",
  fmt(levelPrescription("bajar_grasa", "intermedio", 1)) === ESTANDAR.bajar_grasa,
);
check(
  "Moderado, fuerza primer ejercicio: lo estándar de hoy",
  fmt(levelPrescription("ganar_musculo", "intermedio", 0)) === ESTANDAR.fuerza_slot0,
);
check(
  "Moderado, fuerza resto: lo estándar de hoy",
  fmt(levelPrescription("ganar_musculo", "intermedio", 1)) === ESTANDAR.fuerza_slot1,
);
check(
  "Principiante, mantenerse: 2 series, 8–10 reps, 90 s",
  fmt(levelPrescription("mantenerse", "principiante", 1)) ===
    "2 series × 8–10 repeticiones · 90 s de descanso",
);
check(
  "Principiante, bajar grasa: 2 series, 10–12 reps, 60 s",
  fmt(levelPrescription("bajar_grasa", "principiante", 1)) ===
    "2 series × 10–12 repeticiones · 60 s de descanso",
);
check(
  "Principiante, fuerza: 2 series (hoy eran 3)",
  fmt(levelPrescription("ganar_musculo", "principiante", 1)) ===
    "2 series × 8–10 repeticiones · 90 s de descanso",
);
check(
  "Experto, mantenerse: 4 series, 12–15 reps, 45–60 s",
  fmt(levelPrescription("mantenerse", "avanzado", 1)) ===
    "4 series × 12–15 repeticiones · 45–60 s de descanso",
);
check(
  "Experto, bajar grasa: 4 series, 15–20 reps, 30 s",
  fmt(levelPrescription("bajar_grasa", "avanzado", 1)) ===
    "4 series × 15–20 repeticiones · 30 s de descanso",
);
check(
  "Experto, fuerza: 5 series (hoy eran 4)",
  fmt(levelPrescription("ganar_musculo", "avanzado", 1)) ===
    "5 series × 10–12 repeticiones · 45–60 s de descanso",
);

/* ----------------- A3. El nivel se guarda y se lee (local) ---------------- */

const EMPTY: LocalState = {
  profile: null,
  evaluations: [],
  workoutLogs: [],
  dietAdjustments: [],
  badges: [],
  waterLogs: [],
  seq: 1,
};
const ARGS: SaveProfileArgs = {
  name: "Prueba",
  sex: "masculino",
  age: 35,
  weightKg: 82,
  heightCm: 175,
  waistCm: 90,
  neckCm: 38,
  hipCm: null,
  goal: "mantenerse",
  level: "avanzado",
  place: "gym",
  homeEquipment: null,
  daysPerWeek: 3,
  allergies: null,
  conditions: null,
  medications: null,
  dislikes: null,
  budget: "normal",
  mealsPerDay: 5,
  today: "2026-12-06",
};
const saved = applySaveProfile(EMPTY, ARGS);
check("el nivel Experto se guarda en local", saved.profile?.level === "avanzado");
check("al guardar, ya no falta elegir nivel", saved.levelMissing === false);
check(
  "la primera evaluación agrega una entrada al historial",
  saved.evaluations.length === 1,
);
const resaved = applySaveProfile(saved, { ...ARGS, level: "principiante" });
check("cambiar solo el nivel lo actualiza", resaved.profile?.level === "principiante");
check(
  "cambiar solo el nivel no agrega otra evaluación",
  resaved.evaluations.length === 1,
  `dio ${resaved.evaluations.length}`,
);
check(
  "cambiar el nivel no borra los demás datos",
  resaved.profile?.name === "Prueba" &&
    resaved.profile?.goal === "mantenerse" &&
    resaved.profile?.daysPerWeek === 3,
);
const roundTrip = profileToSaveArgs(resaved.profile as LocalProfile, "2026-12-06");
check(
  "profileToSaveArgs devuelve los datos listos para guardar",
  roundTrip.level === "principiante" && roundTrip.name === "Prueba",
);
check(
  "profileToSaveArgs normaliza un nivel inválido a Moderado",
  profileToSaveArgs(
    { ...(resaved.profile as LocalProfile), level: undefined as never },
    "2026-12-06",
  ).level === "intermedio",
);
const sinNivel = normalizeStoredProfile({
  ...(resaved.profile as LocalProfile),
  level: undefined as never,
});
check(
  "un perfil viejo sin nivel queda en Moderado y marcado para elegirlo",
  sinNivel.profile?.level === "intermedio" && sinNivel.levelMissing === true,
);
const conNivel = normalizeStoredProfile(resaved.profile);
check(
  "un perfil con nivel no se marca como pendiente",
  conNivel.levelMissing === false && conNivel.profile?.level === "principiante",
);
check(
  "sin perfil no hay nada pendiente",
  normalizeStoredProfile(null).levelMissing === false,
);

/* ------------- B. La rutina real: prescripción y temporizador ------------- */

const dir = mkdtempSync(path.join(tmpdir(), "test-nivel-"));
const entryPath = path.join(dir, "entry.ts");
writeFileSync(
  entryPath,
  `import {
     buildRoutine,
     EXERCISE_BY_ID,
     prescription,
     timerSpecFor,
     type RoutineProfile,
   } from ${JSON.stringify(path.join(root, "client/src/catalog.ts"))};
   const checks: { name: string; ok: boolean; extra?: string }[] = [];
   function check(name: string, ok: boolean, extra = "") {
     checks.push({ name, ok, extra });
   }
   function prof(level: RoutineProfile["level"], goal: RoutineProfile["goal"]): RoutineProfile {
     return { goal, level, place: "gym", homeEquipment: null, daysPerWeek: 3 };
   }
   const ex = (id: string) => EXERCISE_BY_ID.get(id)!;
   const sentadilla = ex("sentadilla-corporal");
   const barra = ex("sentadilla-barra");
   const plancha = ex("plancha");
   const planchaLateral = ex("plancha-lateral");
   const diamante = ex("lagartijas-diamante");
   // Camino general: mantenerse.
   check("rutina Principiante, mantenerse", prescription(prof("principiante", "mantenerse"), sentadilla, 1) === "2 series × 8–10 repeticiones · 90 s de descanso", prescription(prof("principiante", "mantenerse"), sentadilla, 1));
   check("rutina Moderado, mantenerse (estándar)", prescription(prof("intermedio", "mantenerse"), sentadilla, 1) === "3 series × 10–12 repeticiones · 60–90 s de descanso", prescription(prof("intermedio", "mantenerse"), sentadilla, 1));
   check("rutina Experto, mantenerse", prescription(prof("avanzado", "mantenerse"), sentadilla, 1) === "4 series × 12–15 repeticiones · 45–60 s de descanso", prescription(prof("avanzado", "mantenerse"), sentadilla, 1));
   // Bajar grasa.
   check("rutina Principiante, bajar grasa", prescription(prof("principiante", "bajar_grasa"), sentadilla, 1) === "2 series × 10–12 repeticiones · 60 s de descanso");
   check("rutina Moderado, bajar grasa (estándar)", prescription(prof("intermedio", "bajar_grasa"), sentadilla, 1) === "3 series × 12–15 repeticiones · 45 s de descanso");
   check("rutina Experto, bajar grasa", prescription(prof("avanzado", "bajar_grasa"), sentadilla, 1) === "4 series × 15–20 repeticiones · 30 s de descanso");
   // Fuerza, primer ejercicio y resto.
   check("rutina Principiante, fuerza slot 0", prescription(prof("principiante", "ganar_musculo"), barra, 0) === "2 series × 6–8 repeticiones · 90 s de descanso");
   check("rutina Moderado, fuerza slot 0 (estándar)", prescription(prof("intermedio", "ganar_musculo"), barra, 0) === "4 series × 6–8 repeticiones · 60–90 s de descanso");
   check("rutina Experto, fuerza slot 0", prescription(prof("avanzado", "ganar_musculo"), barra, 0) === "5 series × 8–10 repeticiones · 45–60 s de descanso");
   // Plancha y lagartijas (casos especiales).
   check("plancha Principiante: 2 series de 30 s", prescription(prof("principiante", "mantenerse"), plancha, 1) === "2 series de 30 segundos");
   check("plancha Moderado: 3 series de 45 s (estándar)", prescription(prof("intermedio", "mantenerse"), plancha, 1) === "3 series de 45 segundos");
   check("plancha Experto: 4 series de 60 s", prescription(prof("avanzado", "mantenerse"), plancha, 1) === "4 series de 60 segundos");
   check("plancha lateral Moderado por lado (estándar)", prescription(prof("intermedio", "mantenerse"), planchaLateral, 1) === "3 series de 45 segundos por lado");
   check("lagartijas diamante Principiante", prescription(prof("principiante", "mantenerse"), diamante, 1) === "2 series × 8–10 repeticiones · 90 s de descanso");
   check("lagartijas diamante Moderado (estándar)", prescription(prof("intermedio", "mantenerse"), diamante, 1) === "3 series × 10–15 repeticiones · 60 s de descanso");
   check("lagartijas diamante Experto", prescription(prof("avanzado", "mantenerse"), diamante, 1) === "4 series × 12–15 repeticiones · 45 s de descanso");
   // Sin nivel guardado, la prescripción usa Moderado.
   check("sin nivel, la prescripción usa Moderado", prescription(prof(undefined as never, "mantenerse"), sentadilla, 1) === "3 series × 10–12 repeticiones · 60–90 s de descanso");
   // El temporizador sigue a la prescripción.
   const tP = timerSpecFor(sentadilla, prescription(prof("principiante", "mantenerse"), sentadilla, 1));
   const tI = timerSpecFor(sentadilla, prescription(prof("intermedio", "mantenerse"), sentadilla, 1));
   const tA = timerSpecFor(sentadilla, prescription(prof("avanzado", "mantenerse"), sentadilla, 1));
   check("temporizador Principiante: 2 series, 90 s de descanso", tP.sets === 2 && tP.restSeconds === 90, JSON.stringify(tP));
   check("temporizador Moderado: 3 series, 90 s de descanso", tI.sets === 3 && tI.restSeconds === 90, JSON.stringify(tI));
   check("temporizador Experto: 4 series, 60 s de descanso", tA.sets === 4 && tA.restSeconds === 60, JSON.stringify(tA));
   const tPlancha = timerSpecFor(plancha, prescription(prof("avanzado", "mantenerse"), plancha, 1));
   check("temporizador plancha Experto: 4 series de 60 s", tPlancha.sets === 4 && tPlancha.workSeconds === 60, JSON.stringify(tPlancha));
   // La rutina completa cambia con el nivel.
   const rP = buildRoutine(prof("principiante", "mantenerse"));
   const rI = buildRoutine(prof("intermedio", "mantenerse"));
   const rA = buildRoutine(prof("avanzado", "mantenerse"));
   check("la rutina armada cambia con el nivel", rP[0].exercises[0].prescription !== rA[0].exercises[0].prescription);
   check("la rutina Moderado trae la prescripción estándar", rI[0].exercises[0].prescription === "3 series × 10–12 repeticiones · 60–90 s de descanso", rI[0].exercises[0].prescription);
   check("la rutina Principiante trae 2 series", rP[0].exercises[0].prescription.startsWith("2 series"));
   check("la rutina Experto trae 4 series", rA[0].exercises[0].prescription.startsWith("4 series"));
   export { checks };
`,
);
const bundlePath = path.join(dir, "bundle.mjs");
await build({
  entryPoints: [entryPath],
  bundle: true,
  platform: "node",
  format: "esm",
  outfile: bundlePath,
  // Los videos y GIFs no están en esta VM (se sirven desde el
  // almacenamiento): se sustituyen por un módulo vacío sin resolver
  // la ruta en disco.
  plugins: [
    {
      name: "media-stub",
      setup(b) {
        b.onResolve(
          { filter: /\.(mp4|gif|jpg|jpeg|png|webp)$/ },
          () => ({ path: "media-stub", namespace: "media-stub" }),
        );
        b.onLoad(
          { filter: /.*/, namespace: "media-stub" },
          () => ({ contents: "export default '';", loader: "js" }),
        );
      },
    },
  ],
  logLevel: "silent",
});
const bundled = (await import(pathToFileURL(bundlePath).href)) as {
  checks: { name: string; ok: boolean; extra?: string }[];
};
for (const c of bundled.checks) check(`catálogo: ${c.name}`, c.ok, c.extra);

/* ------------------- C. Cableado en la app y servidor ------------------- */

const app = readFileSync(path.join(root, "client/src/App.tsx"), "utf8");
check(
  "MI RUTINA tiene selector de nivel que guarda al cambiar",
  app.includes("onChangeLevel={handleChangeLevel}") &&
    app.includes('aria-label="Tu nivel"'),
);
check(
  "Progreso muestra el nivel actual con opción de cambiarlo",
  app.includes("Tu nivel: <strong>{LEVEL_LABELS[level]}</strong>"),
);
check(
  "la evaluación pide elegir el nivel cuando falta",
  app.includes('aria-label="Elige tu nivel"') &&
    app.includes("needsLevel={needsLevel}"),
);
check(
  "el formulario de evaluación ofrece los tres niveles con su frase",
  app.includes("LEVEL_OPTIONS.map((o) => (") &&
    app.includes("{o.label} — {o.desc}"),
);
check(
  "sin nivel guardado, el formulario arranca en Moderado",
  app.includes("useState<Profile[\"level\"]>(normalizeLevel(profile?.level))"),
);
const catalog = readFileSync(path.join(root, "client/src/catalog.ts"), "utf8");
check(
  "prescription() usa la tabla de niveles",
  catalog.includes("levelPrescription(p.goal, level, slot)"),
);
const schema = readFileSync(path.join(root, "db/schema.ts"), "utf8");
check(
  "el nivel ya existe en profiles (sin migración nueva)",
  schema.includes('level: text("level").notNull()') &&
    !existsSync(path.join(root, "db/migrations/0017_nivel.sql")),
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exit(1);
